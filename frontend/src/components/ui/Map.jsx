import { useEffect } from "react";
import { MapContainer, useMap, TileLayer, Popup, Marker } from "react-leaflet";
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
import L from 'leaflet';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;


const MakeMap = () => {
        const map = useMap();
        console.log('map center', map.getCenter());
        return null;
    }

const MapUpdater = ({ center }) => {
    const map = useMap();
    useEffect(() => {
        map.flyTo(center, map.getZoom(), { animate: true, duration: 0.5 });
    }, [center, map]);
    return null;
};  

    const Map = ({name, position, date}) => {
        return (
            <MapContainer center={position} zoom={13} style={{ height: '100%', width: '100%' }}>
                <TileLayer
                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />
                <MakeMap />
                <MapUpdater center={position} />
                <Marker position={position}>
                            <Popup>
                                {name} Position <br />
                                Updated: {date}
                            </Popup>
                        </Marker>
            </MapContainer>
        )
    }   

export default Map;