import React from 'react';
import { Link } from "react-router-dom";

export default function ListHotel(props) {
    const id = props.id;
    const name = props.name;
    const price = props.price;
    const detail = props.detail;
    const image = '../uploads/' + props.image;
    const state = {
        id: id
    }


    return (
        <div class="hotl">
        <div className="pck">
            <div className="w-[330px] h-[230px]">
                <img alt="image" src={image} className="w-full h-full" />
            </div>
            <div className="pt-2 pl-2">
                <h1 className="font-bold capitalize">{name}</h1>
            </div>
            <div className="flex overflow-clip content-start h-[160px] p-2">
                <p className="text-justify">{detail}</p>
            </div>
            <div className="p-5 flex content-start justify-end">
                <p className="font-bold border-purple-500 border-2 rounded-md shadow-md p-5">${price}</p>
                <Link to={`/hotelDetail/${id}`} state={{ state }} className="bg-blue-400 rounded-md shadow-md p-5 ml-5 font-bold text-white">
                    Detail
                </Link>
            </div>
            </div> </div>
    )
}
