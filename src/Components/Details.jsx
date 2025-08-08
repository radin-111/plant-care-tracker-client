import React from 'react';
import { Helmet } from 'react-helmet';
import { useLoaderData, useParams } from 'react-router';
import { AuthContext } from '../Context/AuthContext';

const Details = () => {
    
    const data = useLoaderData()
    const params = useParams()

    const SingleData = data.find(d => d._id == params.id)
    const { name, image, description, last_watered_date, soil, health_status, sunlight, watering_frequency, user_name, next_watering_date } = SingleData
    return (
        <div className='lg:max-w-8/12 mx-auto my-10 max-w-11/12'>

            <title>{name}</title>

            <div>
                <img src={image} className='w-full m-0 rounded-2xl  object-cover lg:h-[400px]' alt="" />
                <div className='p-4 my-4 space-y-4'>
                    <h1 className='text-xl opacity-50  font-medium'><span className='font-bold'>Added by : </span>{user_name}</h1>
                    <h1 className='text-2xl font-medium'><span className='font-bold'>Name : </span>{name}</h1>
                    <h1 className=' font-medium'><span className='font-bold text-2xl'>Details : </span>{description}</h1>
                    <h1 className='text-2xl font-medium'><span className='font-bold'>Last Watered : </span>{last_watered_date}</h1>
                    <h1 className='text-2xl font-medium'><span className='font-bold'>Next Watered Date : </span>{next_watering_date}</h1>
                    <h1 className='font-medium md:text-2xl '><span className='font-bold text-2xl '>Soil-type : </span>{soil}</h1>
                    <h1 className='text-2xl font-medium'><span className='font-bold'>Sunlight :  </span>{sunlight}</h1>
                    <h1 className='text-2xl font-medium'><span className='font-bold'>Health statu :  </span>{health_status}</h1>
                    <h1 className='text-2xl font-medium'><span className='font-bold'>Watering frequency :  </span>{watering_frequency}</h1>
                </div>
            </div>

        </div>
    );
};

export default Details;