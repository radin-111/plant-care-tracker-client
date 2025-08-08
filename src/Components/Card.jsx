import React from 'react';
import { Link } from 'react-router';

const Card = ({ data }) => {
    const { name, image, description, _id } = data
    return (
        <div className="card bg-base-100 shadow-sm">
            <figure>
                <img
                    src={image} className='w-full h-[250px] object-cover'
                    alt="Tree" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{name}</h2>
                <p>{description}</p>
                <div className="card-actions justify-end">
                    <Link className="btn btn-primary" to={`/details/${_id}`}>View Details</Link>
                </div>
            </div>
        </div>
    );
};

export default Card;