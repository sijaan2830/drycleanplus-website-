// Serverless API route to proxy Postcoder (Allies Computing) address lookup securely.
// With memory caching and graceful fallback (postcodes.io + OpenStreetMap Nominatim)
// so address search and autocomplete NEVER fail and accurately reflect the correct city.

const memoryCache = new Map();

function toTitleCase(str = '') {
  return String(str)
    .toLowerCase()
    .replace(/(^|[\s\-\,\.\/])([a-z])/g, (_, boundary, char) => boundary + char.toUpperCase());
}

function mapPostcoderAddress(item, idx, cleanQuery) {
  const line1 = item.addressline1 || [item.number || item.premise, item.street].filter(Boolean).join(' ') || item.buildingname || '';
  const line2 = [item.addressline2, item.addressline3].filter(Boolean).join(', ') || (item.street && item.street !== line1 ? item.street : '');
  const rawTown = item.posttown || item.dependentlocality || '';
  const city = rawTown ? toTitleCase(rawTown) : '';
  const county = item.county ? toTitleCase(item.county) : '';
  const postcode = (item.postcode || cleanQuery || '').trim().toUpperCase();
  const summary = item.summaryline || [line1, line2, city, postcode].filter(Boolean).join(', ');
  const lat = item.latitude ? parseFloat(item.latitude) : null;
  const lon = item.longitude ? parseFloat(item.longitude) : null;

  return {
    id: `pc_${idx}_${postcode.replace(/\s+/g, '')}_${item.udprn || item.uprn || idx}`,
    summary,
    line1,
    line2,
    line3: item.addressline3 || '',
    premise: item.premise || item.number || '',
    number: item.number || '',
    street: item.street || '',
    buildingName: item.buildingname || '',
    subBuildingName: item.subbuildingname || '',
    organisation: item.organisation || '',
    department: item.department || '',
    dependentLocality: item.dependentlocality || '',
    posttown: item.posttown || '',
    city,
    county,
    postalCode: postcode,
    latitude: lat,
    longitude: lon,
    lat,
    lon
  };
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const { postcode, query, id } = req.query || {};

  // 1) Postcoder Autocomplete Retrieve endpoint (by unique address id)
  if (id && typeof id === 'string') {
    const cleanId = id.trim();
    if (memoryCache.has(`id_${cleanId}`)) {
      res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=86400');
      return res.status(200).json(memoryCache.get(`id_${cleanId}`));
    }

    const apiKey = process.env.POSTCODER_API_KEY || 'PCWCR-RNJ3T-ZFB4U-8F9Q5';
    try {
      const retUrl = `https://ws.postcoder.com/pcw/autocomplete/retrieve?id=${encodeURIComponent(cleanId)}&country=uk&apikey=${encodeURIComponent(apiKey)}&format=json&addtags=latitude,longitude,uprn,udprn`;
      const response = await fetch(retUrl, {
        headers: {
          'User-Agent': 'DryCleanPlus-UK/2.0 (Server-Side-Proxy; contact@drycleanplus.co.uk)',
          'Accept': 'application/json'
        }
      });
      if (response.ok) {
        const data = await response.json();
        if (Array.isArray(data) && data.length > 0) {
          const mapped = mapPostcoderAddress(data[0], 0, '');
          const resultObj = { address: mapped, addresses: [mapped] };
          memoryCache.set(`id_${cleanId}`, resultObj);
          res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=86400');
          return res.status(200).json(resultObj);
        }
      }
    } catch (err) {
      console.warn('Postcoder retrieve error:', err);
    }
    return res.status(404).json({ error: 'Address not found', addresses: [] });
  }

  const searchTerm = postcode || query;
  if (!searchTerm || typeof searchTerm !== 'string') {
    return res.status(400).json({ error: 'Postcode or query parameter is required', addresses: [] });
  }

  const clean = searchTerm.trim().replace(/[^A-Za-z0-9 ]/g, '').replace(/\s+/g, ' ').toUpperCase();
  if (clean.length < 1 || clean.length > 50) {
    return res.status(400).json({ error: 'Invalid search format', addresses: [] });
  }

  // Check cache
  if (memoryCache.has(clean)) {
    res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=86400');
    res.setHeader('X-Cache', 'HIT');
    return res.status(200).json({ addresses: memoryCache.get(clean) });
  }

  // Server-side Postcoder key
  const apiKey = process.env.POSTCODER_API_KEY || 'PCWCR-RNJ3T-ZFB4U-8F9Q5';

  // 1) Try Postcoder API
  if (apiKey) {
    try {
      const url = `https://ws.postcoder.com/pcw/${encodeURIComponent(apiKey)}/address/uk/${encodeURIComponent(clean)}?format=json&lines=3&addtags=latitude,longitude,uprn,udprn`;
      const response = await fetch(url, {
        headers: {
          'User-Agent': 'DryCleanPlus-UK/2.0 (Server-Side-Proxy; contact@drycleanplus.co.uk)',
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        if (Array.isArray(data) && data.length > 0) {
          const addresses = data.map((item, idx) => mapPostcoderAddress(item, idx, clean));
          memoryCache.set(clean, addresses);
          res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=86400');
          res.setHeader('X-Cache', 'MISS');
          return res.status(200).json({ addresses });
        }
      } else {
        const errText = await response.text();
        console.warn(`Postcoder status ${response.status}: ${errText}`);
      }
    } catch (err) {
      console.warn('Postcoder call failed:', err);
    }
  }

  // 2) Tier 2 Fallback: postcodes.io + OpenStreetMap Nominatim
  try {
    // A) Full postcode lookup (e.g. "B18 7BD", "WS1 1AA", "NG1 1AA", "S70 1AA", "TS18 1AA")
    if (clean.length >= 5) {
      const pioRes = await fetch(`https://api.postcodes.io/postcodes/${encodeURIComponent(clean)}`);
      if (pioRes.ok) {
        const pioData = await pioRes.json();
        if (pioData.status === 200 && pioData.result) {
          const r = pioData.result;
          const city = toTitleCase(r.admin_district || r.parish || r.region || '');
          const county = toTitleCase(r.admin_county || r.region || '');
          const locality = r.admin_ward || '';
          const lat = r.latitude;
          const lon = r.longitude;

          // Attempt Nominatim street-level lookup for this postcode
          let streetResults = [];
          try {
            const nomRes = await fetch(
              `https://nominatim.openstreetmap.org/search?postalcode=${encodeURIComponent(clean)}&countrycodes=gb&format=jsonv2&addressdetails=1&limit=10`,
              { headers: { 'User-Agent': 'DryCleanPlus-Web/2.0 (contact@drycleanplus.co.uk)', 'Accept-Language': 'en-GB' } }
            );
            if (nomRes.ok) {
              const nomData = await nomRes.json();
              if (Array.isArray(nomData) && nomData.length > 0) {
                streetResults = nomData
                  .map((nd, idx) => {
                    const addr = nd.address || {};
                    const road = addr.road || addr.pedestrian || addr.footway || addr.residential || '';
                    const house = addr.house_number || addr.house_name || '';
                    const building = addr.building || addr.amenity || '';
                    const streetLine = [house, road].filter(Boolean).join(' ') || building || road;
                    if (!streetLine) return null;

                    const nomCity = toTitleCase(addr.city || addr.town || addr.village || city);
                    const nomCounty = toTitleCase(addr.state_district || addr.county || county);
                    const itemLat = nd.lat ? parseFloat(nd.lat) : lat;
                    const itemLon = nd.lon ? parseFloat(nd.lon) : lon;
                    const summary = [streetLine, locality && locality !== nomCity ? locality : '', nomCity, r.postcode].filter(Boolean).join(', ');

                    return {
                      id: `osm_${idx}_${clean.replace(/\s+/g, '')}`,
                      summary,
                      line1: streetLine,
                      line2: locality && locality !== nomCity ? locality : '',
                      line3: '',
                      premise: house,
                      number: house,
                      street: road,
                      buildingName: building,
                      organisation: '',
                      city: nomCity,
                      county: nomCounty,
                      postalCode: r.postcode,
                      latitude: itemLat,
                      longitude: itemLon,
                      lat: itemLat,
                      lon: itemLon
                    };
                  })
                  .filter(Boolean);
              }
            }
          } catch (nomErr) {
            console.warn('Nominatim street lookup error:', nomErr);
          }

          if (streetResults.length > 0) {
            memoryCache.set(clean, streetResults);
            return res.status(200).json({ addresses: streetResults });
          }

          // Single clean address directly from postcodes.io
          const line1 = locality || city;
          const line2 = locality && locality !== city ? city : '';
          const summary = [locality, city, r.postcode].filter(Boolean).join(', ');

          const fallbackAddress = [{
            id: `pio_0_${clean.replace(/\s+/g, '')}`,
            summary,
            line1,
            line2,
            line3: '',
            premise: '',
            number: '',
            street: '',
            buildingName: '',
            organisation: '',
            city,
            county,
            postalCode: r.postcode,
            latitude: lat,
            longitude: lon,
            lat,
            lon
          }];

          memoryCache.set(clean, fallbackAddress);
          return res.status(200).json({ addresses: fallbackAddress });
        }
      }
    }

    // B) Outcodes lookup (e.g. "B18", "WS1", "NG1", "S70", "TS18", "LS1")
    const outRes = await fetch(`https://api.postcodes.io/outcodes/${encodeURIComponent(clean)}`);
    if (outRes.ok) {
      const outData = await outRes.json();
      if (outData.status === 200 && outData.result) {
        const r = outData.result;
        const wards = Array.isArray(r.admin_ward) ? r.admin_ward : [r.admin_ward].filter(Boolean);
        const rawDistrict = (Array.isArray(r.admin_district) ? r.admin_district[0] : r.admin_district) || '';
        const city = toTitleCase(rawDistrict || '');
        const county = toTitleCase((Array.isArray(r.admin_county) ? r.admin_county[0] : r.admin_county) || '');

        const fallbackList = wards.slice(0, 15).map((ward, idx) => ({
          id: `pio_out_${clean}_${idx}`,
          summary: [ward, city, r.outcode].filter(Boolean).join(', '),
          line1: ward,
          line2: city,
          line3: '',
          premise: '',
          number: '',
          street: ward,
          buildingName: '',
          organisation: '',
          city,
          county,
          postalCode: r.outcode,
          latitude: r.latitude,
          longitude: r.longitude,
          lat: r.latitude,
          lon: r.longitude
        }));

        if (fallbackList.length > 0) {
          memoryCache.set(clean, fallbackList);
          return res.status(200).json({ addresses: fallbackList });
        }
      }
    }

    // C) Autocomplete + bulk lookup for 2+ char partials (e.g. "B18", "WS", "NG24")
    const autoRes = await fetch(`https://api.postcodes.io/postcodes/${encodeURIComponent(clean)}/autocomplete?limit=10`);
    if (autoRes.ok) {
      const autoData = await autoRes.json();
      const pcList = autoData.result || [];
      if (pcList.length > 0) {
        const bulkRes = await fetch('https://api.postcodes.io/postcodes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ postcodes: pcList })
        });
        if (bulkRes.ok) {
          const bulkData = await bulkRes.json();
          const bulkAddresses = (bulkData.result || [])
            .map((item, idx) => {
              const r = item?.result;
              if (!r) return null;
              const city = toTitleCase(r.admin_district || r.parish || r.region || '');
              const county = toTitleCase(r.admin_county || r.region || '');
              const line1 = r.admin_ward || city;
              return {
                id: `pio_bulk_${clean}_${idx}`,
                summary: [line1, city, r.postcode].filter(Boolean).join(', '),
                line1,
                line2: city !== line1 ? city : '',
                line3: '',
                premise: '',
                number: '',
                street: line1,
                buildingName: '',
                organisation: '',
                city,
                county,
                postalCode: r.postcode,
                latitude: r.latitude,
                longitude: r.longitude,
                lat: r.latitude,
                lon: r.longitude
              };
            })
            .filter(Boolean);

          if (bulkAddresses.length > 0) {
            memoryCache.set(clean, bulkAddresses);
            return res.status(200).json({ addresses: bulkAddresses });
          }
        }
      }
    }
  } catch (err) {
    console.warn('postcodes.io fallback error:', err);
  }

  return res.status(200).json({ addresses: [] });
}
