import React, { use } from 'react';
import { Navigate } from 'react-router';
import { AuthContext } from './AuthContext';

const Redirect = ({children}) => {
    const { user } = use(AuthContext)

    if (user) {
        return <Navigate to={'/'}></Navigate>

    }

    return children;




};

export default Redirect;