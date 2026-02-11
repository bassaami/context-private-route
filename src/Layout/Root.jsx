import React from 'react';
import { Outlet } from 'react-router';
import NavBar from './NavBar';

const Root = () => {
    return (
        <div className='bg-gray-400'>

            <NavBar></NavBar>
            <Outlet></Outlet>
        </div>
    );
};

export default Root;