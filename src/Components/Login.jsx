import React, { use } from 'react';
import { AuthContext } from '../Contexts/AuthContext';
import { Link } from 'react-router';

const Login = () => {
    const {userLogin} = use(AuthContext);

    const handleLogin = e =>{
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;

        userLogin(email, password)
        .then(result =>{
            console.log('logged in');
            return (result.user);
            
        })
        .catch(error =>{
            console.log('error', error.message);
            return (error.message);
        })
    }
    return (

        <div className="card bg-base-100 w-full max-w-sm mx-auto mt-10 shrink-0 shadow-2xl">
            <h1 className="text-center text-5xl font-bold">Login now!</h1>
            <div className="card-body">
                <form onSubmit={handleLogin} className="fieldset">
                    <label className="label">Email</label>
                    <input type="email" name='email' className="input" placeholder="Email" />
                    <label className="label">Password</label>
                    <input type="password" name='password' className="input" placeholder="Password" />
                    <div><a className="link link-hover">Forgot password?</a></div>
                    <button className="btn btn-neutral mt-4">Login</button>
                </form>
                <p>Are you a new user? Please <Link className='text-blue-500 text-xl underline' to='/register'> Register </Link> now</p>
            </div>
        </div>

    );
};

export default Login;