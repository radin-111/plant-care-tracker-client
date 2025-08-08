import React, { use, useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import { AuthContext } from '../Context/AuthContext';
import { MdDelete, MdModeEdit } from 'react-icons/md';
import Swal from 'sweetalert2';

const MyPlants = () => {
    const data = useLoaderData()


    const { user } = use(AuthContext)
    const myPlants = data.filter(d => d.user_email === user.email)
    const [plants, setPlants] = useState(myPlants)
    const handleDelete = (id) => {

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {

                fetch(`https://server-plant-care-tracker.vercel.app/plants/${id}`, {
                    method: "DELETE"
                })
                    .then(res => res.json())
                    .then(d => {
                        if (d.deletedCount) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your plants has been deleted.",
                                icon: "success"
                            });


                            const remaining = plants.filter(d => d._id !== id)
                            setPlants(remaining)


                        }
                    })

            }
        });



    }

    return (
        <div className='max-w-11/12 mx-auto lg:max-w-8/12 my-10  space-y-2'>
            {
                plants.length === 0 ? <Add></Add> : plants.map(d => <Single handleDelete={handleDelete} key={d._id} data={d}></Single>)
            }

        </div>
    );
};

function Single({ data, handleDelete }) {
    
    const { image, name, _id } = data
    return (
        <div className='flex justify-between items-center bg-gray-100 p-4 shadow rounded-2xl'>

            <div><img src={image} className='w-[80px] h-[80px] object-cover rounded-2xl' alt="" /></div>
            <div>{name}</div>
            <div className='flex gap-2'>
                <Link className="btn btn-primary btn-outline" to={`/update/${_id}`}><MdModeEdit size={25} /></Link>
                <button onClick={() => handleDelete(_id)} className="btn btn-error btn-outline"><MdDelete size={25} /></button>
            </div>
        </div>
    );

}

function Add() {
    return (
        <div className='text-center'>
            <h1 className="text-2xl font-bold">No plants added</h1><br />
            <Link to='/addplants' className='btn btn-primary'>Add Plants</Link>
        </div>
    );
}

export default MyPlants;