import React, {useState , useEffect} from "react";
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import './map.css'
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import axios from 'axios';
import { Outlet, Link ,useNavigate ,useLocation  } from "react-router-dom";

L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png')
});

const MapNav = () => {
    // const [data,setData] = useState([])
    const [dataTwo,setDataTwo] = useState([])
    const postitions = []
    const navigate = useNavigate();
    useEffect(() => {
        axios.get("http://localhost:8888/packages/allPackages",{}).then(res=>{
            // console.log(res.data)
            setDataTwo(res.data)
        }).catch(er=>{
            console.log(er)
        })
    }, [])

    dataTwo?.map(({item})=>{
        return postitions.push(item)
    })
    

  return (
    <MapContainer center={[0,0]} zoom={2} scrollWheelZoom={false} className="grid w-full h-[300px]">
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; <a href=&quot;https://www.openstreetmap.org/copyright&quot;>OpenStreetMap</a> contributors" />

    {        
        dataTwo?.map((place)=>{
            let sp=place.position.split(",")
            let lon=parseFloat(sp[0]);
            let ltw=parseFloat(sp[1]);
            const pos = [lon,ltw]
            const state={ 
                id:place.id,
                contentType:'allPackages',
            }
            return(
                <Marker position={pos} 
                    eventHandlers={{
                        click: () => {
                            navigate(`/place/detail/${place.id}`, { state:{state:state}  });
                        },
                    }}
                >
                    <Popup>This is {place.name} , Your Travel Destination </Popup>
                </Marker>
            )
        })
        }
    </MapContainer> 
  )
}

export default MapNav