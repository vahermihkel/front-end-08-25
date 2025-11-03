import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet'

function Kaart() {
  return (
    <div>
      <MapContainer className="map" center={[59.435, 24.749]} zoom={11} scrollWheelZoom={false}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[59.435, 24.749]}>
          <Popup>
            Viru keskus. <br /> Avatud kell 9-22.
          </Popup>
        </Marker>
        <Marker position={[59.422, 24.792]}>
          <Popup>
            Ülemiste keskus. <br /> Avatud kell 9-22.
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  )
}

export default Kaart