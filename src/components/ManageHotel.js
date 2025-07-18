import { useState, useEffect } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ManageHotelView from './ManageHotelView'
import ManageHotelEdit from './ManageHotelEdit'
import ManageHotelDelete from './ManageHotelDelete'

export default function ManageHotel(props) {
    const [packages, setPackages] = useState([])
    const [pId, setPid] = useState([])
    const [showVal, setShowVal] = useState('list')

    function handleClose() {
        setShowVal('list');
    }

    useEffect(() => {
        axios.get(`http://localhost:8888/hotel/get`, {}).then(res => {
            setPackages(res.data)
        }).catch(er => {
            console.log(er)
        })
    }, [showVal])

    return (
        <div className="flex w-full content-start justify-start">
            {
                showVal === 'list' ?
                    <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400 font-bold">
                        <thead class="text-black uppercase bg-gray-50">
                            <tr class="font-extrabold">
                                <th scope="col" class="px-2 py-2  bg-purple-300">
                                    ID
                                </th>
                                <th scope="col" class="px-2 py-2  bg-purple-200">
                                    Title
                                </th>
                                <th scope="col" class="px-2 py-2  bg-purple-300">
                                    price
                                </th>
                                <th scope="col" class="px-2 py-2  bg-purple-300">
                                    Action
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {packages.map((item) =>
                                <tr class="bg-white border-b dark:bg-gray-900 dark:border-gray-700 uppercase">
                                    <td scope="row" class="px-1 py-3 font-medium text-gray-900 whitespace-nowrap dark:text-white">{item.id}</td>
                                    <td scope="row" class="px-1 py-3 font-medium text-gray-900 whitespace-nowrap dark:text-white">{item.name}</td>
                                    <td scope="row" class="px-1 py-3 font-medium text-gray-900 whitespace-nowrap dark:text-white">{item.price}</td>
                                    <td scope="row" class="px-1 py-3 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                        <button
                                            onClick={
                                                () => {
                                                    setPid(item.id);
                                                    setShowVal('detail');
                                                }
                                            }
                                            className='bg-blue-600 font-bold text-white p-2 rounded-md shadow-md m-2'>View</button>
                                        <button
                                            onClick={
                                                () => {
                                                    setPid(item.id);
                                                    setShowVal('edit');
                                                }
                                            }
                                            className='bg-purple-500 font-bold text-white p-2 rounded-md shadow-md m-2'>Edit</button>
                                        <button
                                            onClick={
                                                () => {
                                                    setPid(item.id);
                                                    setShowVal('delete');
                                                }
                                            }
                                            className='bg-red-600 font-bold text-white p-2 rounded-md shadow-md m-2'>Delete</button>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                    :
                    null
            }
            {
                showVal === 'detail' ?
                    <ManageHotelView pId={pId} handleClose={handleClose} />
                    :
                    null
            }
            {
                showVal === 'edit' ?
                    <ManageHotelEdit pId={pId} handleClose={handleClose} />
                    :
                    null
            }
            {
                showVal === 'delete' ?
                    <ManageHotelDelete pId={pId} handleClose={handleClose} />
                    :
                    null
            }
        </div>
    )
}
