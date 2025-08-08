import React, { use, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../Context/AuthContext';
import { toast, ToastContainer } from 'react-toastify';
import { Helmet } from 'react-helmet';

const Register = () => {
    const { handleRegister, googleSignIn } = use(AuthContext)
    const [error, setError] = useState("")
    const navigate = useNavigate()

    const registerWithGoogle = () => {
        googleSignIn()
            .then(() => {
                navigate("/")
            })
            .catch(() => {

            })
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const form = Object.fromEntries(formData.entries())
        const isValidPassword = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/.test(form.password);
        const { email, password, photo, name } = form;
        const userInfo = { email, photo, name }
        setError("")
        if (!isValidPassword) {
            setError("Must contain uppercase, lowercase letters, and be at least 6 characters long.")
        } else {
            handleRegister(email, password)
                .then(() => {
                    fetch("https://server-plant-care-tracker.vercel.app/users", {
                        method: "POST",
                        headers: {
                            "content-type": "application/json"
                        },
                        body: JSON.stringify(userInfo)
                    })


                    toast.success("Registration Successful")
                    setTimeout(() => {
                        navigate('/')
                    }, 1500)
                })
                .catch(e => {
                    toast.error(e.message)
                })
        }


    }
    return (
        <div className="bg-green-50 min-h-screen flex items-center justify-center px-4">

            <title>Register</title>

            <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
                <h2 className="text-2xl font-bold text-green-700 text-center mb-6">🌿 Register</h2>

                <form className="space-y-4" onSubmit={handleSubmit}>

                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            required
                            className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
                        />
                    </div>


                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            required
                            className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
                        />
                    </div>


                    <div>
                        <label htmlFor="photo" className="block text-sm font-medium text-gray-700">Photo URL</label>
                        <input
                            type="url"
                            id="photo"
                            name="photo"
                            className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
                        />
                    </div>


                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            required
                            className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
                        />
                        {
                            error && <small className="text-red-500 font-bold">{error}</small>
                        }
                    </div>


                    <div>
                        <button
                            type="submit"
                            className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition"
                        >
                            Register
                        </button>
                    </div>
                </form>

                <p className="mt-4 text-sm text-center text-gray-600">
                    Already have an account?
                    <Link to='/login' className="text-green-700 font-semibold hover:underline">Login</Link>
                </p><br />
                <button className="btn bg-white text-black w-full border-[#e5e5e5]" onClick={registerWithGoogle}>
                    <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                    Register with Google
                </button>
            </div>

            <ToastContainer></ToastContainer>
        </div>
    );
};

export default Register;