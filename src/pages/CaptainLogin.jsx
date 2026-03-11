import { useState , useContext} from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router';
import { Link } from 'react-router';
import {CaptainDataContext} from '../context/CaptainContext.jsx'

const CaptainLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const { captain, setCaptain } = useContext(CaptainDataContext);

  const submitHandler = async (e) => {
    e.preventDefault();

    const loginData = {
      email: email,
      password: password
    };

    try {
      console.log("Attempting login with:", loginData);
      const response = await axios.post(
        `${import.meta.env.VITE_SIGNIN_DRIVER_URL}`,
        { email, password },
        { 
          withCredentials: true 
        }
      );
      if (response.status === 200) {
        setCaptain(response.data.user) // Store captain data in context
        console.log("Login Successful:", response.data.user);
        navigate('/captain-home'); // Redirect to captain home page
      }
    } catch (err) {
      setError("Invalid username or password");
      console.error("Login Error:", err);
    }
  };

  return (
    <div className='p-7 h-screen flex flex-col justify-between'>
          <img className='w-16 mb-10'
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYQy-OIkA6In0fTvVwZADPmFFibjmszu2A0g&s"
            alt=""
          />
      <div>
        
        <form onSubmit={submitHandler}>
          <h3 className='text-lg font-medium mb-2'>What's your email?</h3>
          <input
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className='bg-[#eeeeee] mb-7 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
            type="text"
            placeholder="example@mail.com"
          />

          <h3 className='text-lg font-medium mb-2'>Enter Password</h3>
          <input
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className='bg-[#eeeeee] mb-7 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
            type="password"
            placeholder="password"
          />
          {error && <p className='text-red-500 mb-4'>{error}</p>}
          <h1></h1>
          <button className='bg-[#111] text-white font-semibold mb-3 rounded px-4 py-2 w-full text-lg'>
            Login
          </button>
        </form>
        <p className='text-center mt-2'>Want to be a Captain? <Link to='/captain-signup' className='text-blue-600'>Apply here</Link></p>
        <Link
          to='/login'
          className='bg-[#d5622d] flex items-center justify-center text-white font-semibold mb-5 rounded-lg px-4 py-2 w-full text-lg placeholder:text-base'
        >Sign in as User</Link>
      </div>
    </div>
  );
};

export default CaptainLogin;