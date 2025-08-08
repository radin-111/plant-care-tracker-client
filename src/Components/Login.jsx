import React, { use } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../Context/AuthContext';
import { toast, ToastContainer } from 'react-toastify';
import { Helmet } from 'react-helmet';
// import { useLoaderData } from 'react-router';

const Login = () => {

    const navigate = useNavigate()


    const { handleLogin, googleSignIn } = use(AuthContext);
    const LoginWithGoogle = () => {

        googleSignIn()
            .then(() => {
                
                navigate('/')

            })
            .catch(() => {

            })

    }
    const handleSubmit = (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;


        handleLogin(email, password)
            .then(() => {

                toast.success("Login Successful")
                
                setTimeout(() => {

                    navigate("/")
                }, 1500)
            })
            .catch(e => {
                toast.error(e.message)
            })

    }
    return (
        <div className="bg-green-50 min-h-screen flex items-center justify-center px-4">

            <title>Login</title>

            <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
                <h2 className="text-2xl font-bold text-green-700 text-center mb-6">🌿 Login</h2>

                <form className="space-y-4" onSubmit={handleSubmit}>

                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                        <input
                            type="email"

                            name="email"
                            required
                            className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
                        />
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                        <input
                            type="password"

                            name="password"
                            required
                            className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
                        />
                    </div>

                    <div>
                        <button
                            type="submit"
                            className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition"
                        >
                            Login
                        </button>
                    </div>
                </form>

                <p className="mt-4 text-sm text-center text-gray-600">
                    Don't have an account?{' '}
                    <Link to='/register' className="text-green-700 font-semibold hover:underline">Register</Link>
                </p>
                <br />
                <button onClick={LoginWithGoogle} className="btn bg-white w-full text-black border-[#e5e5e5]">
                    <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                    Login with Google
                </button>
            </div>
            <ToastContainer></ToastContainer>
        </div>
    );
};

export default Login;