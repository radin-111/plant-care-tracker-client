import React from 'react';
import Banner from '../Components/Banner';
import AllPlants from '../Components/AllPlants';
import { useLoaderData } from 'react-router';
import Foot from '../Components/Foot';
import Tips from '../Components/Tips';
import Features from '../Components/Features';
import App from '../App';



const Home = () => {
    const data = useLoaderData()
    
    return (
        <div className='bg-green-50 h-full'>
            <Banner></Banner>
            <App></App>
            
            <AllPlants data={data}></AllPlants>
            <Tips></Tips>
            <br /><br />
            <Features></Features>
            
            <Foot></Foot>
        </div>
    );
};

export default Home;