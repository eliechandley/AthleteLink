import React, {useRef, useEffect} from "react";
import "./Map.css";

const Map = (props) => {
    const {center, zoom} = props
    const mapRef = useRef()

    useEffect(() =>{
        const map = new window.google.maps.Map(mapRef.current, {
            center: center,
            zoom: zoom
    })
    new window.google.maps.Marker({
        position: center,
        map: map
    });
    },[zoom, center]);

    return(
        <div ref={mapRef} className="map_box">

        </div>
    )
}

export default Map