import { useEffect, useRef } from 'react'
import 'leaflet/dist/leaflet.css'

const OFFICE_COORDS = [12.9206287, 80.130999]

function OfficeMap() {
  const containerRef = useRef(null)

  useEffect(() => {
    let active = true
    let mapInstance = null

    async function initMap() {
      const { default: L } = await import('leaflet')
      if (!active || !containerRef.current) return

      const map = L.map(containerRef.current, {
        center: OFFICE_COORDS,
        zoom: 17,
        scrollWheelZoom: false,
        zoomControl: true,
        dragging: !L.Browser.mobile,
        tap: false,
      })

      L.tileLayer('https://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
        maxZoom: 20,
        subdomains: ['mt0', 'mt1', 'mt2', 'mt3'],
        attribution: '&copy; Google Maps',
      }).addTo(map)

      const pinIcon = L.divIcon({
        className: 'ab-map-pin-wrapper',
        html: `
          <div class="ab-map-pin" role="button" aria-label="AB Construction Location Pin">
            <span class="ab-map-pin__pulse"></span>
            <svg width="38" height="48" viewBox="0 0 38 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M19 0C8.50659 0 0 8.50659 0 19C0 32.1667 19 48 19 48C19 48 38 32.1667 38 19C38 8.50659 29.4934 0 19 0Z" fill="#D92D20"/>
              <path d="M19 2C9.61116 2 2 9.61116 2 19C2 29.8 15.8 43.2 19 45.9C22.2 43.2 36 29.8 36 19C36 9.61116 28.3888 2 19 2Z" stroke="#FFFFFF" stroke-width="2"/>
              <circle cx="19" cy="19" r="7" fill="#F5B82E" stroke="#111111" stroke-width="2"/>
            </svg>
          </div>
        `,
        iconSize: [38, 48],
        iconAnchor: [19, 48],
        popupAnchor: [0, -44],
      })

      const marker = L.marker(OFFICE_COORDS, {
        icon: pinIcon,
        title: 'AB Construction',
      }).addTo(map)

      marker.bindPopup(
        `<div class="ab-map-popup">
          <strong>AB Construction</strong>
          <p>11, Kattabomman Street, Bethelpuram, East Tambaram, Tambaram, Tamil Nadu – 600059.</p>
        </div>`,
        { maxWidth: 280 },
      )

      mapInstance = map
    }

    initMap()

    return () => {
      active = false
      if (mapInstance) {
        mapInstance.remove()
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="location-map__canvas"
      aria-label="Interactive map showing AB Construction office at 12.9206287, 80.130999"
    />
  )
}

export default OfficeMap
