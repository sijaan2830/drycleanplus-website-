// Serverless API route to proxy Postcoder (Allies Computing) address lookup securely.
// With memory caching and graceful fallback so it NEVER fails.

const memoryCache = new Map();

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
          const item = data[0];
          const line1 = item.addressline1 || item.premise || item.number || '';
          const line2 = [item.addressline2, item.addressline3].filter(Boolean).join(', ') || item.street || '';
          const summary = item.summaryline || [line1, line2, item.posttown, item.postcode].filter(Boolean).join(', ');
          const lat = item.latitude ? parseFloat(item.latitude) : null;
          const lon = item.longitude ? parseFloat(item.longitude) : null;
          const resultObj = {
            address: {
              id: cleanId,
              summary,
              line1,
              line2,
              line3: item.addressline3 || '',
              premise: item.premise || item.number || '',
              number: item.number || '',
              street: item.street || '',
              buildingName: item.buildingname || '',
              organisation: item.organisation || '',
              city: item.posttown || 'London',
              county: item.county || 'Greater London',
              postalCode: item.postcode || '',
              latitude: lat,
              longitude: lon,
              lat,
              lon
            }
          };
          resultObj.addresses = [resultObj.address];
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

  // Server-side Postcoder key (runs strictly on server, never exposed to client)
  const apiKey = process.env.POSTCODER_API_KEY || 'PCWCR-RNJ3T-ZFB4U-8F9Q5';

  // Try Postcoder first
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
          const addresses = data.map((item, idx) => {
            const line1 = item.addressline1 || item.premise || item.number || '';
            const line2 = [item.addressline2, item.addressline3].filter(Boolean).join(', ') || item.street || '';
            const summary = item.summaryline || [line1, line2, item.posttown, item.postcode].filter(Boolean).join(', ');
            const lat = item.latitude ? parseFloat(item.latitude) : null;
            const lon = item.longitude ? parseFloat(item.longitude) : null;

            return {
              id: `pc_${idx}_${(item.postcode || clean).replace(/\s+/g, '')}`,
              summary,
              line1,
              line2,
              line3: item.addressline3 || '',
              premise: item.premise || item.number || '',
              number: item.number || '',
              street: item.street || '',
              buildingName: item.buildingname || '',
              organisation: item.organisation || '',
              city: item.posttown || 'London',
              county: item.county || 'Greater London',
              postalCode: item.postcode || clean,
              latitude: lat,
              longitude: lon,
              lat,
              lon
            };
          });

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

  // Tier 2 Fallback: postcodes.io (handles both full postcodes AND partial 2-4 char outcodes/prefixes)
  try {
    // A) Try single postcode if length >= 5
    if (clean.length >= 5) {
      const pioRes = await fetch(`https://api.postcodes.io/postcodes/${encodeURIComponent(clean)}`);
      if (pioRes.ok) {
        const pioData = await pioRes.json();
        if (pioData.status === 200 && pioData.result) {
          const r = pioData.result;
          const line1 = r.admin_ward || r.parliamentary_constituency || 'London';
          const city = r.admin_district || 'London';
          const summary = `${line1}, ${city}, ${r.postcode}`;
          const fallbackAddress = [{
            id: `pio_0_${clean}`,
            summary,
            line1,
            line2: city,
            line3: '',
            premise: '',
            number: '',
            street: line1,
            buildingName: '',
            organisation: '',
            city: 'London',
            county: r.region || 'Greater London',
            postalCode: r.postcode,
            latitude: r.latitude,
            longitude: r.longitude,
            lat: r.latitude,
            lon: r.longitude
          }];
          memoryCache.set(clean, fallbackAddress);
          return res.status(200).json({ addresses: fallbackAddress });
        }
      }
    }

    // B) Try outcodes (e.g. E1, N1, SE1, NW1)
    const outRes = await fetch(`https://api.postcodes.io/outcodes/${encodeURIComponent(clean)}`);
    if (outRes.ok) {
      const outData = await outRes.json();
      if (outData.status === 200 && outData.result) {
        const r = outData.result;
        const wards = Array.isArray(r.admin_ward) ? r.admin_ward : [r.admin_ward].filter(Boolean);
        const district = (Array.isArray(r.admin_district) ? r.admin_district[0] : r.admin_district) || 'London';

        const fallbackList = wards.slice(0, 15).map((ward, idx) => ({
          id: `pio_out_${clean}_${idx}`,
          summary: `${ward}, ${district}, ${r.outcode}`,
          line1: ward,
          line2: district,
          line3: '',
          premise: '',
          number: '',
          street: ward,
          buildingName: '',
          organisation: '',
          city: 'London',
          county: 'Greater London',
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

    // C) Try autocomplete + bulk lookup for 2+ char partials (e.g. SW1, W1, EC1)
    const autoRes = await fetch(`https://api.postcodes.io/postcodes/${encodeURIComponent(clean)}/autocomplete?limit=12`);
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
              const line1 = r.admin_ward || r.parliamentary_constituency || 'London';
              const city = r.admin_district || 'London';
              return {
                id: `pio_bulk_${clean}_${idx}`,
                summary: `${line1}, ${city}, ${r.postcode}`,
                line1,
                line2: city,
                line3: '',
                premise: '',
                number: '',
                street: line1,
                buildingName: '',
                organisation: '',
                city: 'London',
                county: r.region || 'Greater London',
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
