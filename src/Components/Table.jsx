import React from 'react';
import { Helmet } from 'react-helmet';
import { Link, useLoaderData } from 'react-router';

const Table = () => {
    const data = useLoaderData()

    return (
        <div className='lg:max-w-8/12 max-w-11/12 mx-auto my-10 flex flex-col gap-6 rounded-2xl bg-gray-100  py-4 lg:px-8 px-4 '>

            <title>All Plants</title>


            <div className='sm:flex justify-between max-sm:hidden visible border-gray-300  lg:px-8 px-4 py-4 '>
                <div className="">Image</div>
                <div className="">Name</div>
                <div className="">Category</div>
                <div className="">Watering Frequency</div>
                <div className=""></div>

            </div>
            {
                data.map(d => <Plant key={d._id} data={d}></Plant>)
            }

        </div>
    );
};

function Plant({ data }) {

    const { category, name, watering_frequency, image, _id } = data
    return (
        <div className='flex justify-between py-2 flex-col gap-2 items-center sm:flex-row border-gray-300  border-t-1 lg:px-8 px-4  '>
            
            <div className=""><img src={image} className='w-[80px] h-[80px] m-0 rounded-2xl' alt="" /></div>
            <div className=""><span className='sm:hidden'>Name: </span>{name}</div>
            <div className=""><span className='sm:hidden'>Category:  </span>{category}</div>
            <div className=""><span className='sm:hidden'>Watering frequency: </span>{watering_frequency}</div>
            <Link to={`/details/${_id}`} className='btn btn-primary'>Details</Link>

        </div>
    )
}

export default Table;