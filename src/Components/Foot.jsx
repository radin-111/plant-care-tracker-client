import React from 'react';
import { Link } from 'react-router';
import { SiFacebook } from "react-icons/si";
import { TbXboxXFilled } from "react-icons/tb";
import { FaYoutube } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
const Foot = () => {
    return (
        <div className='w-full flex flex-col  md:px-20 md:py-10 bg-black px-2 py-5'>
            <img src="https://cdn.qwenlm.ai/output/24058570-a08d-412a-b885-c2c9cef0d4a7/t2i/809195b2-ab5d-4732-a8f6-f4dcb6f172f7/e68dc7cc-fe56-46cd-b2c4-f2f1be79a704.png?key=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyZXNvdXJjZV91c2VyX2lkIjoiMjQwNTg1NzAtYTA4ZC00MTJhLWI4ODUtYzJjOWNlZjBkNGE3IiwicmVzb3VyY2VfaWQiOiJlNjhkYzdjYy1mZTU2LTQ2Y2QtYjJjNC1mMmYxYmU3OWE3MDQiLCJyZXNvdXJjZV9jaGF0X2lkIjpudWxsfQ.zmVEKfGQgJ596jdeh96Zlep1aNZr1CxExbKhK151ndc" className='w-[100px] rounded-2xl h-[100px] mx-auto' alt="" />
            <h1 className="text-2xl font-bold text-center text-white">Plant Care Tracker</h1><br />
            <h1 className='text-center text-white'>Join us</h1><br />
            <div className="flex items-center gap-8 mx-auto">
                <Link to="https://m.facebook.com/profile.php?id=61554372099239"><SiFacebook color='white' size={35} /></Link>
                <Link><TbXboxXFilled color='white' size={45} /></Link>
                <Link><FaYoutube color='white' size={45}  /></Link>
                <Link><FaLinkedinIn  color='white' size={45} /></Link>
            </div><br />
            <h1 className='text-white text-center'>&copy; All rights reserved</h1>
            
        </div>
    );
};

export default Foot;