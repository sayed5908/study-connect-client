import React, { use, useState } from 'react';
import { AuthContext } from '../../Provider/AuthContext';
import { Link, useLocation, useNavigate } from 'react-router';
import { auth } from '../../firebase/firebase.init';
import axios from 'axios';

const Register = () => {

    const location = useLocation();
    const navigate = useNavigate();

    const { createUser, signInWithGoogle } = use(AuthContext);

    const [error, setError] = useState("");

    const handleGoogleSignIn = () =>{
        signInWithGoogle()
        .then(res =>{
            console.log('user signed in');

            navigate(`${location.state ? location.state : '/'}`)

            const user = res.user;

            const userInfo = {
                name: user.displayName,
                email: user.email,
                photo: user.photoURL,
            }

            axios.post('http://localhost:3000/users', userInfo)
            .then(res => console.log(res.data))
            .catch(error => console.log(error))
        })
        .catch(error =>{
            console.log(error);
        })
    }

    const handleRegister = e => {
        e.preventDefault();

        const form = e.target;
        const name = form.name.value;
        const email = form.email.value;
        const photo = form.photo.value;
        const password = form.password.value;
        console.log(name, email, photo, password);

        // Clear previous error
        setError("");

        // Password validation
        if (password.length < 6) {
            setError("Password must be at least 6 characters long.");
            return;
        }

        if (!/[A-Z]/.test(password)) {
            setError("Password must contain at least one uppercase letter.");
            return;
        }

        if (!/[a-z]/.test(password)) {
            setError("Password must contain at least one lowercase letter.");
            return;
        }

        if (!/[0-9]/.test(password)) {
            setError("Password must contain at least one number.");
            return;
        }

        if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
            setError("Password must contain at least one special character.");
            return;
        }

        const userInfo = {
            name, email, photo
        }

        //create user

        createUser(email, password)
            .then(result => {
                console.log(result);
                navigate(`${location.state ? location.state : '/'}`)

                //send data to database
                axios.post('http://localhost:3000/users', userInfo )
                .then(res => console.log(res.data))
                .catch(error => console.log(error))

            })
            .catch(error => {
                console.log(error);
            })
    }
    return (
        <div className="min-h-screen bg-base-200 flex items-center justify-center p-4">
            <div className="w-full max-w-6xl bg-base-100 rounded-3xl shadow-2xl overflow-hidden">

                <div className="grid lg:grid-cols-2">

                    {/* Left Side */}
                    <div className="hidden lg:flex flex-col justify-center bg-gradient-to-br from-blue-600 to-teal-500 text-white p-12">

                        <h1 className="text-5xl font-bold mb-6">
                            StudyConnect
                        </h1>

                        <h2 className="text-3xl font-semibold mb-4">
                            Learn Together. Grow Together.
                        </h2>

                        <p className="mb-10 text-lg opacity-90">
                            Create assignments, collaborate with friends,
                            submit work and evaluate each other's progress.
                        </p>

                        <div className="space-y-4">
                            <div className="bg-white/20 p-4 rounded-xl">
                                📚 Create Assignments
                            </div>

                            <div className="bg-white/20 p-4 rounded-xl">
                                ✍️ Submit Assignments
                            </div>

                            <div className="bg-white/20 p-4 rounded-xl">
                                ⭐ Peer Evaluation
                            </div>
                        </div>
                    </div>

                    {/* Right Side */}
                    <div className="p-8 md:p-14">

                        <h2 className="text-4xl font-bold mb-2">
                            Create Account
                        </h2>

                        <p className="text-gray-500 mb-8">
                            Start your learning journey today.
                        </p>

                        {/* from start from here */}

                        <form onSubmit={handleRegister} className="space-y-5">

                            <input
                                type="text"
                                name='name'
                                placeholder="Full Name"
                                className="input input-bordered w-full"
                            />

                            <input
                                type="email"
                                name='email'
                                placeholder="Email Address"
                                className="input input-bordered w-full"
                            />

                            <input
                                type="text"
                                name='photo'
                                placeholder="Photo URL"
                                className="input input-bordered w-full"
                            />

                            <input
                                type="password"
                                name='password'
                                placeholder="Password"
                                className="input input-bordered w-full"
                            />

                            {error && (
                                <p className="text-red-500 text-sm mt-2">
                                    {error}
                                </p>
                            )}


                            <button type='submit' className="btn bg-blue-600 hover:bg-blue-700 text-white w-full">
                                Create Account
                            </button>

                        </form>

                        <div className="divider">OR</div>

                        <button onClick={handleGoogleSignIn} className="btn bg-white text-black w-full border-[#e5e5e5]">
                            <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                            Continue with Google
                        </button>

                        <p className="text-center mt-6">
                            Already have an account?
                            <Link to={'/login'} className="text-blue-600 font-semibold ml-2 cursor-pointer">
                                Login
                            </Link>
                        </p>

                    </div>

                </div>

            </div>
        </div>
    );
};

export default Register;