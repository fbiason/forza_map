import { Marker, Popup } from 'react-leaflet'
import { Building2, Calendar, MapPin } from 'lucide-react'

export default function LocationMarker({ location, isSelected, onClick }) {
    const eventHandlers = {
        click: () => onClick && onClick(location.id),
    }

    return (
        <Marker
            position={location.position}
            eventHandlers={eventHandlers}
            opacity={isSelected ? 1 : 0.8}
        >
            <Popup>
                <div className="min-w-[200px] text-gray-800">
                    <h3 className="font-bold text-lg mb-1">{location.name}</h3>
                    <div className="flex items-center text-sm text-gray-600 mb-1">
                        <MapPin size={14} className="mr-1" />
                        {location.address}
                    </div>
                    <div className="border-t border-gray-200 my-2 pt-2">
                        <div className="flex items-center text-sm mb-1">
                            <Building2 size={14} className="mr-1 text-blue-600" />
                            <span className="font-medium">{location.provider}</span>
                        </div>
                        <div className="flex items-center text-sm">
                            <Calendar size={14} className="mr-1 text-orange-600" />
                            <span>Vence: {location.contractEndDate}</span>
                        </div>
                    </div>
                    <p className="text-xs text-gray-500 italic mt-2">
                        {location.notes}
                    </p>
                </div>
            </Popup>
        </Marker>
    )
}
