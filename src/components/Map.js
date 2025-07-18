import React, {useState , useEffect} from "react";
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import './map.css'
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png')
});

function Map(props) {
  if(typeof props.position !=='undefined'){
    const positionVal=props?.position;

    const sp=positionVal?.split(",")
    const lon=typeof positionVal !=='undefined' ? parseFloat(sp[0]) : 0;
    const ltw=typeof positionVal !=='undefined' ? parseFloat(sp[1]) : 0;
    const position = [lon,ltw]

    return (
      <div className="grid w-full h-[400px]">
        <MapContainer center={position} zoom={10} scrollWheelZoom={false} className="grid w-full h-[300px]">
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; <a href=&quot;https://www.openstreetmap.org/copyright&quot;>OpenStreetMap</a> contributors" />
          <Marker position={position} 
            eventHandlers={{
              click: () => {
                console.log('marker clicked')
              },
            }}
          >
            <Popup>This is {props.name} , Your Travel Destination</Popup>
          </Marker>
        </MapContainer>    
      </div>
    );
  }else{
    return null
  }
}

export default Map;

