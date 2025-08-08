import React, { use } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import { AuthContext } from '../Context/AuthContext';
import { format } from 'date-fns';

// import { da } from 'date-fns/locale';

const Nav = () => {
    const navigate = useNavigate()

    const { user, handleSignOut, emailV, setUserInfo, userInfo } = use(AuthContext)

    if (user) {
        if (emailV) {
            let myUser = emailV.find(d => user.email == d.email)
            setTimeout(() => {
                setUserInfo(myUser)

            }, 1500)

        }
    }
    const handleLogout = () => {
        handleSignOut()
            .then(() => {
                navigate('/')

            })
            .catch(() => {

            })


    }




    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow gap-4">
                            <NavLink to='/'>Home</NavLink>
                            <NavLink to='/allplants'>All Plants</NavLink>
                            <NavLink to='/addplants'>Add Plant</NavLink>
                            <NavLink to='/myplants'>My Plants</NavLink>



                        </ul>
                    </div>
                    <Link className="btn btn-ghost text-xl" to='/'>🌿</Link>

                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1 gap-8">
                        <NavLink to='/'>Home</NavLink>
                        <NavLink to='/allplants'>All Plants</NavLink>
                        <NavLink to='/addplants'>Add Plant</NavLink>
                        <NavLink to='/myplants'>My Plants</NavLink>



                    </ul>
                </div>
                <div className="navbar-end flex gap-2   ">
                    <h1 className='font-semibold text-xs max-sm:hidden'>
                        {
                            format(new Date, "EEEE,	MMMM dd,yyyy")
                        }    
                    </h1>
                    {
                        user && <h1 className='max-sm:hidden'>{user?.emailVerified ? user.displayName : userInfo.name}</h1>
                    }
                    


                    {
                        user && <img src={user?.emailVerified ? user.photoURL : userInfo.photo

                        } className='w-[40px] h-[40px] rounded-full object-cover' alt="" />
                    }

                    {
                        user ? <button className='btn' onClick={handleLogout}>Logout</button> : <Link to='login' className='btn'>Login</Link>
                    }
                </div>
            </div>
        </div>
    );
};

export default Nav;