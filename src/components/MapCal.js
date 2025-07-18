import React from 'react'
import Map from './Map';

const MapCal = (props) => {
    const positionVal=props?.position;
    const sp=positionVal?.split(",")
    const lon=typeof positionVal !=='undefined' ? parseFloat(sp[0]) : 0;
    const ltw=typeof positionVal !=='undefined' ? parseFloat(sp[1]) : 0;
    const position = [lon,ltw]

  return (
    <Map position={position} />
  )
}

export default MapCal