import React from 'react';
import { Link, useRouteError } from 'react-router';

const Error = () => {
    useRouteError();
    return (
        <div>
            <div className='max-w-[420px] flex flex-col justify-center items-center bg-amber-50 border border-red-400 rounded-2xl space-y-6 px-6 py-8 mx-auto my-20'>
                <h1 className='text-center text-2xl font-bold'>404 page</h1>
                <h1 className='text-center text-5xl font-bold'>Not Found Your Page</h1>
                <Link to='/'><button className='btn text-xl font-bold px-6 py-2 rounded-full mt-6'>Go To Home</button></Link>
            </div>
        </div>
    );
};

export default Error;