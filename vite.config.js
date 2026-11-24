import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// Dev-server in-memory cache to prevent hitting rate limits during development
const devMemoryCache = new Map();

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiKey = env.POSTCODER_API_KEY || 'PCWCR-RNJ3T-ZFB4U-8F9Q5'

  return {
    plugins: [
      react(),
      {
        name: 'postcoder-dev-api',
        configureServer(server) {
          server.middlewares.use(async (req, res, next) => {
            if (req.url && req.url.startsWith('/api/postcode')) {
              try {
                const parsedUrl = new URL(req.url, 'http://localhost:3000')
                const id = parsedUrl.searchParams.get('id')
                if (id) {
                  const cleanId = id.trim()
                  if (devMemoryCache.has(`id_${cleanId}`)) {
                    res.statusCode = 200
                    res.setHeader('Content-Type', 'application/json')
                    res.end(JSON.stringify(devMemoryCache.get(`id_${cleanId}`)))
                    return
                  }
                  try {
                    const retUrl = `https://ws.postcoder.com/pcw/autocomplete/retrieve?id=${encodeURIComponent(cleanId)}&country=uk&apikey=${encodeURIComponent(apiKey)}&format=json&addtags=latitude,longitude,uprn,udprn`
                    const apiRes = await fetch(retUrl, {
                      headers: {
                        'User-Agent': 'DryCleanPlus-UK/2.0 (Local-Dev; contact@drycleanplus.co.uk)',
                        'Accept': 'application/json'
                      }
                    })
                    if (apiRes.ok) {
                      const data = await apiRes.json()
                      if (Array.isArray(data) && data.length > 0) {
                        const item = data[0]
                        const line1 = item.addressline1 || item.premise || item.number || ''
                        const line2 = [item.addressline2, item.addressline3].filter(Boolean).join(', ') || item.street || ''
                        const summary = item.summaryline || [line1, line2, item.posttown, item.postcode].filter(Boolean).join(', ')
                        const lat = item.latitude ? parseFloat(item.latitude) : null
                        const lon = item.longitude ? parseFloat(item.longitude) : null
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
                        }
                        resultObj.addresses = [resultObj.address]
                        devMemoryCache.set(`id_${cleanId}`, resultObj)
                        res.statusCode = 200
                        res.setHeader('Content-Type', 'application/json')
                        res.end(JSON.stringify(resultObj))
                        return
                      }
                    }
                  } catch (err) {
                    console.warn('Dev retrieve error:', err)
                  }
                  res.statusCode = 404
                  res.setHeader('Content-Type', 'application/json')
                  res.end(JSON.stringify({ error: 'Address not found', addresses: [] }))
                  return
                }

                const postcode = parsedUrl.searchParams.get('postcode') || parsedUrl.searchParams.get('query')
                if (!postcode) {
                  res.statusCode = 400
                  res.setHeader('Content-Type', 'application/json')
                  res.end(JSON.stringify({ error: 'Postcode or query is required', addresses: [] }))
                  return
                }

                const clean = postcode.trim().replace(/[^A-Za-z0-9 ]/g, '').replace(/\s+/g, ' ').toUpperCase()
                if (clean.length < 1 || clean.length > 50) {
                  res.statusCode = 400
                  res.setHeader('Content-Type', 'application/json')
                  res.end(JSON.stringify({ error: 'Invalid search format', addresses: [] }))
                  return
                }

                // Return immediately if cached
                if (devMemoryCache.has(clean)) {
                  res.statusCode = 200
                  res.setHeader('Content-Type', 'application/json')
                  res.setHeader('X-Cache', 'HIT')
                  res.end(JSON.stringify({ addresses: devMemoryCache.get(clean) }))
                  return
                }

                // 1) Try Postcoder
                if (apiKey) {
                  try {
                    const targetUrl = `https://ws.postcoder.com/pcw/${encodeURIComponent(apiKey)}/address/uk/${encodeURIComponent(clean)}?format=json&lines=3&addtags=latitude,longitude,uprn,udprn`
                    const apiRes = await fetch(targetUrl, {
                      headers: {
                        'User-Agent': 'DryCleanPlus-UK/2.0 (Local-Dev; contact@drycleanplus.co.uk)',
                        'Accept': 'application/json'
                      }
                    })

                    if (apiRes.ok) {
                      const data = await apiRes.json()
                      if (Array.isArray(data) && data.length > 0) {
                        const addresses = data.map((item, idx) => {
                          const line1 = item.addressline1 || item.premise || item.number || ''
                          const line2 = [item.addressline2, item.addressline3].filter(Boolean).join(', ') || item.street || ''
                          const summary = item.summaryline || [line1, line2, item.posttown, item.postcode].filter(Boolean).join(', ')
                          const lat = item.latitude ? parseFloat(item.latitude) : null
                          const lon = item.longitude ? parseFloat(item.longitude) : null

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
                          }
                        })

                        devMemoryCache.set(clean, addresses)
                        res.statusCode = 200
                        res.setHeader('Content-Type', 'application/json')
                        res.setHeader('X-Cache', 'MISS')
                        res.end(JSON.stringify({ addresses }))
                        return
                      }
                    } else {
                      const errText = await apiRes.text()
                      console.warn(`Postcoder dev API status ${apiRes.status}:`, errText)
                    }
                  } catch (e) {
                    console.warn('Postcoder dev fetch error:', e)
                  }
                }

                // 2) Fallback to postcodes.io (outcodes, bulk autocomplete, or single postcode)
                try {
                  if (clean.length >= 5) {
                    const pioRes = await fetch(`https://api.postcodes.io/postcodes/${encodeURIComponent(clean)}`)
                    if (pioRes.ok) {
                      const pioData = await pioRes.json()
                      if (pioData.status === 200 && pioData.result) {
                        const r = pioData.result
                        const line1 = r.admin_ward || r.parliamentary_constituency || 'London'
                        const city = r.admin_district || 'London'
                        const summary = `${line1}, ${city}, ${r.postcode}`
                        const fallback = [{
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
                        }]
                        devMemoryCache.set(clean, fallback)
                        res.statusCode = 200
                        res.setHeader('Content-Type', 'application/json')
                        res.end(JSON.stringify({ addresses: fallback }))
                        return
                      }
                    }
                  }

                  // Outcodes (E1, N1, SE1, NW1, etc.)
                  const outRes = await fetch(`https://api.postcodes.io/outcodes/${encodeURIComponent(clean)}`)
                  if (outRes.ok) {
                    const outData = await outRes.json()
                    if (outData.status === 200 && outData.result) {
                      const r = outData.result
                      const wards = Array.isArray(r.admin_ward) ? r.admin_ward : [r.admin_ward].filter(Boolean)
                      const district = (Array.isArray(r.admin_district) ? r.admin_district[0] : r.admin_district) || 'London'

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
                      }))

                      if (fallbackList.length > 0) {
                        devMemoryCache.set(clean, fallbackList)
                        res.statusCode = 200
                        res.setHeader('Content-Type', 'application/json')
                        res.end(JSON.stringify({ addresses: fallbackList }))
                        return
                      }
                    }
                  }

                  // Autocomplete + bulk lookup for partials (SW1, W1, EC1, etc.)
                  const autoRes = await fetch(`https://api.postcodes.io/postcodes/${encodeURIComponent(clean)}/autocomplete?limit=12`)
                  if (autoRes.ok) {
                    const autoData = await autoRes.json()
                    const pcList = autoData.result || []
                    if (pcList.length > 0) {
                      const bulkRes = await fetch('https://api.postcodes.io/postcodes', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ postcodes: pcList })
                      })
                      if (bulkRes.ok) {
                        const bulkData = await bulkRes.json()
                        const bulkAddresses = (bulkData.result || [])
                          .map((item, idx) => {
                            const r = item?.result
                            if (!r) return null
                            const line1 = r.admin_ward || r.parliamentary_constituency || 'London'
                            const city = r.admin_district || 'London'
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
                            }
                          })
                          .filter(Boolean)

                        if (bulkAddresses.length > 0) {
                          devMemoryCache.set(clean, bulkAddresses)
                          res.statusCode = 200
                          res.setHeader('Content-Type', 'application/json')
                          res.end(JSON.stringify({ addresses: bulkAddresses }))
                          return
                        }
                      }
                    }
                  }
                } catch (e) {
                  console.warn('postcodes.io dev fallback error:', e)
                }

                res.statusCode = 200
                res.setHeader('Content-Type', 'application/json')
                res.end(JSON.stringify({ addresses: [] }))
              } catch (err) {
                res.statusCode = 500
                res.setHeader('Content-Type', 'application/json')
                res.end(JSON.stringify({ error: err.message, addresses: [] }))
              }
              return
            }
            next()
          })
        }
      },
      {
        name: 'spa-fallback',
        closeBundle() {
          try {
            const distPath = path.resolve(__dirname, 'dist')
            const indexPath = path.join(distPath, 'index.html')
            const notFoundPath = path.join(distPath, '404.html')
            if (fs.existsSync(indexPath)) {
              fs.copyFileSync(indexPath, notFoundPath)

              // Pre-generate static HTML folders so Render serves 200 even without custom rewrites
              const routes = [
                'vip',
                'prepaid-packs',
                'promotions',
                'track',
                'new-order',
                'how-it-works',
                'services-directory',
                'pricing',
                'help',
                'support',
                'about'
              ]
              for (const r of routes) {
                const routeDir = path.join(distPath, r)
                if (!fs.existsSync(routeDir)) {
                  fs.mkdirSync(routeDir, { recursive: true })
                }
                fs.copyFileSync(indexPath, path.join(routeDir, 'index.html'))
              }
            }
          } catch (e) {
            console.error('Failed to copy 404.html / route fallbacks:', e)
          }
        }
      }
    ],
    server: {
      port: 3000,
      open: true
    }
  }
})
