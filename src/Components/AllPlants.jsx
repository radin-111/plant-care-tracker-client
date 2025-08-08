import React from 'react';
import Card from './Card';

const AllPlants = ({ data }) => {
    

    return (
        <div className='py-10'>
            <h1 className='text-center text-2xl font-bold'>All Plants</h1>
            <div className='lg:max-w-7/12 max-w-11/12 my-10 mx-auto grid lg:grid-cols-3 grid-cols-1 sm:grid-cols-2 gap-6'>


                {
                    data.map(d => <Card key={d._id} data={d}></Card>)
                }
            </div>
        </div>
    );
};

export default AllPlants;