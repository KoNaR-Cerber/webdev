import { useState, useEffect} from "react";
import { API_BASE_URL } from "../../utils/apiConfig";
import Map from "../ui/Map";

const GpsWidget = () => {
    const [gpsData, setGpsData] = useState({
        latitude: 0.0, 
        longitude: 0.0,
        altitude: 0.0, 
        date: "N/A", 
        satellites: 0,
        fix_quality: 0,
        is_valid: false
    });

    const [apiStatus, setApiStatus] = useState('Connecting...');

    useEffect(() => {
        const fetchGpsData = async () => {
            try {
                const response = await fetch(`${API_BASE_URL}/api/v1/gps/data`);
                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }

                const data = await response.json();

                if (data && data.is_valid) {
                    setGpsData({ 
                        latitude: data.latitude, 
                        longitude: data.longitude,
                        altitude: data.altitude,     
                        date: data.date, 
                        satellites: data.satellites, 
                        fix_quality: data.fix_quality, 
                        is_valid: data.is_valid 
                    });
                    setApiStatus('Connected');
                } else {
                    setApiStatus('Invalid GPS fix');
                }
            } catch (error) {
                console.error("Error getting GPS data from the API:", error);
                setApiStatus('Connection Error');
            }
        };
        
        fetchGpsData();

        const intervalId = setInterval(fetchGpsData, 2000);
        
        return () => clearInterval(intervalId);
    }, []);

    const position = [gpsData.latitude, gpsData.longitude];
    const date = gpsData.date;

    return (
        <div className="widget-container" style={{ alignItems: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column' }}>
            
            <Map position={position} name={"Robot"} date={date} />

            <div style={{ 
                marginTop: '16px', 
                fontSize: '12px', 
                color: apiStatus === 'Connected' ? 'var(--accent-blue)' : 'var(--accent-red)' 
            }}>
                API: {apiStatus}
            </div>
        </div>
    );
}

export default GpsWidget;