// import React from 'react'
// import AuthLayout from '../../components/layouts/AuthLayout'
// import { useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import Input from '../../components/Inputs/Input'
// import { validateEmail } from '../../utils/helper'

// const Login = () => {

//     const [email, setEmail] = useState('')
//     const [password, setPassword] = useState('')
//     const [error , setError] = useState(null);
    
//     const Navigate = useNavigate()


// // handle login form submission
// const handleLogin =  async (e) => {
//     e.preventDefault();
//     if (!validateEmail(email)) {
//         setError('Please enter a valid email address')
//         return;
//     }

//      if (!password) {
//         setError('Please enter the password')
//         return;
//     }

//     setError("");

// // logic Api call
// //  login api call 
//     // --- 💡 LOGIN API CALL LOGIC INSERTED HERE ---
//     try {
//         const response = await axiosinstance.post(API_PATHS.AUTH.LOGIN, {
//             // Note: The variable names (email, password) match the state variables
//             email,
//             password,
//         });

//         // Assuming the backend returns { token: '...', user: {...} }
//         const { token, user } = response.data; 

//         if (token) {
//             // Save token to local storage (Request Interceptor will use this)
//             localStorage.setItem("token", token);
//             updateUser(user)
            
//             // Optionally save user info too, if needed elsewhere
//             // localStorage.setItem("user", JSON.stringify(user));

//             // Navigate to the protected dashboard page
//             navigate("/dashboard");
//         }
//     } catch (error) {
//         // This catch block handles all errors (400, 404, network, etc.)
//         // Global 401/500/timeout handling is managed in the Response Interceptor

//         if (error.response && error.response.data && error.response.data.message) {
//             // Display specific error message from the server (e.g., "Invalid credentials")
//             setError(error.response.data.message);
//         } else {
//             // Display a generic error if no specific message is available
//             setError("Login failed. Please check your network or try again.");
//         }
//     }
//     // -----------------------------------------------------------------
//   };


//     // // handle login logic here
//     // Navigate('/dashboard')
// }

//   return (
//     <AuthLayout>

//     <div className='lg:w-[70%] h-3/4 md:h-full flex flex-col justify-center'>
//         <h3 className='text-xl font-semibold text-black'>Welcome Back</h3>
//         <p className='text-xs text-slate-700 mt-[5px] mb-6'>Please Enter your details</p>

//         <form onSubmit={handleLogin}>
//             <Input
//              value={email}
//              onChange={(e) => setEmail(e.target.value)}
//              label='Email Address'
//              type='email'
//              placeholder='abc@gmail.com' />

//               <Input
//              value={password}
//              onChange={(e) => setPassword(e.target.value)}
//              label='Password'
//              type='password'
//              placeholder='Min 4 characters' />


//              {error && <p className='text-red-500 text-xs pb-2.5 '>{error}</p>}

//              <button type='submit' className='btn-primary'>Login</button>

//              <p className='text-[13px] text-slate-800 mt-3'>Don't have an account?{""} <a href="/signUp" className='font-medium text-primary underline'>Sign Up</a>"</p>

//         </form>
//     </div>

//     </AuthLayout>
//   )


// export default Login







import React, { useState } from 'react';
import AuthLayout from '../../components/layouts/AuthLayout';
import { useNavigate } from 'react-router-dom';
import Input from '../../components/Inputs/Input';
import { validateEmail } from '../../utils/helper';
import axios from 'axios'; // 👈 make sure axios is imported

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // handle login form submission
  const handleLogin = async (e) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    if (!password) {
      setError('Please enter the password');
      return;
    }

    setError('');

    try {
      // 👇 Replace this URL with your actual backend endpoint
      const response = await axios.post('http://localhost:8000/api/v1/auth/login', {
        email,
        password,
      });

      const { token, user } = response.data;

      if (token) {
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
        navigate('/dashboard');
      }
    } catch (error) {
      if (error.response?.data?.message) {
        setError(error.response.data.message);
      } else {
        setError('Login failed. Please check your network or try again.');
      }
    }
  };

  return (
    <AuthLayout>
      <div className='lg:w-[70%] h-3/4 md:h-full flex flex-col justify-center'>
        <h3 className='text-xl font-semibold text-black'>Welcome Back</h3>
        <p className='text-xs text-slate-700 mt-[5px] mb-6'>
          Please enter your details
        </p>

        <form onSubmit={handleLogin}>
          <Input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            label='Email Address'
            type='email'
            placeholder='abc@gmail.com'
          />

          <Input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            label='Password'
            type='password'
            placeholder='Min 4 characters'
          />

          {error && (
            <p className='text-red-500 text-xs pb-2.5'>{error}</p>
          )}

          <button type='submit' className='btn-primary'>
            Login
          </button>

          <p className='text-[13px] text-slate-800 mt-3'>
            Don't have an account?{' '}
            <a
              href='/signUp'
              className='font-medium text-primary underline'
            >
              Sign Up
            </a>
          </p>
        </form>
      </div>
    </AuthLayout>
  );
};

export default Login;
