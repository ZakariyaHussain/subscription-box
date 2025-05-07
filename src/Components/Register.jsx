import React, { use } from 'react';
import { AuthContext } from '../Contexts/AuthContext';
import { Link } from 'react-router';
import { auth } from '../Firebase.init';

const Register = () => {

    const { createUser } = use(AuthContext);
    
    const handleRegisterForm = e => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        //console.log(email, password);

        //create user
        createUser(email, password)
        .then(result =>{
            console.log(result.user);
        })
        .catch(error =>{
            console.log(error);
        })

    }

    return (
        <div className="card bg-base-100 w-full max-w-sm mx-auto mt-10 shrink-0 shadow-2xl">
            <h1 className="text-center text-5xl font-bold">Register now!</h1>
            <div className="card-body">
                <form onSubmit={handleRegisterForm} className="fieldset">
                    <label className="label">Name</label>
                    <input type="text" name='name' className="input" placeholder="Name" />
                    <label className="label">Email</label>
                    <input type="email" name='email' className="input" placeholder="Email" />
                    <label className="label">Password</label>
                    <input type="password" name='password' className="input" placeholder="Password" />
                    <div><a className="link link-hover">Forgot password?</a></div>
                    <button className="btn btn-neutral mt-4">Login</button>
                </form>
                <p>Have an account? Please <Link to='/login' className='text-xl text-blue-500 underline'> Login </Link> now</p>
            </div>
        </div>
    );
};

export default Register;