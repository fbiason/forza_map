import { MapContainer, TileLayer, useMap, useMapEvents } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import LocationMarker from './LocationMarker'
import { useEffect } from 'react'

// Fix for default marker icon not showing
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const RIO_GALLEGOS_COORDS = [-51.6226, -69.2181]

// Controller to handle map clicks
function MapEvents({ isAdding, onMapClick }) {
    useMapEvents({
        click(e) {
            if (isAdding && onMapClick) {
                onMapClick(e.latlng)
            }
        },
    })
    return null
}

// Helper to fly to selected location
function MapController({ selectedLocation }) {
    const map = useMap()

    useEffect(() => {
        if (selectedLocation) {
            map.flyTo(selectedLocation.position, 16, {
                duration: 1.5
            })
        }
    }, [selectedLocation, map])

    return null
}

export default function MapView({
    locations = [],
    selectedLocationId,
    onSelectLocation,
    isAddingLocation = false,
    onMapClick
}) {
    const selectedLocation = locations.find(l => l.id === selectedLocationId)

    return (
        <div className={`h-full w-full relative z-0 ${isAddingLocation ? 'cursor-crosshair' : ''}`}>
            <MapContainer
                center={RIO_GALLEGOS_COORDS}
                zoom={13}
                scrollWheelZoom={true}
                className="h-full w-full"
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {locations.map(location => (
                    <LocationMarker
                        key={location.id}
                        location={location}
                        isSelected={selectedLocationId === location.id}
                        onClick={onSelectLocation}
                    />
                ))}

                <MapController selectedLocation={selectedLocation} />
                <MapEvents isAdding={isAddingLocation} onMapClick={onMapClick} />
            </MapContainer>
        </div>
    )
}
