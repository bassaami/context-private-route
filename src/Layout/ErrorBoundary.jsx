import React from 'react';
import ErrMsg from './ErrMsg';

const ErrorBoundary = () => {
    return (
        <div className='mx-40'>
            <ErrMsg></ErrMsg>
            <p className="text-5xl  ">04404 not available</p>
            <div class="relative w-24 h-12 border-4 border-indigo-500 rounded-full animate-spin after:content-[''] after:absolute after:inset-0 after:border-4 after:border-t-white after:rounded-full after:animate-pulse"></div>
        </div>
    );
};

export default ErrorBoundary;