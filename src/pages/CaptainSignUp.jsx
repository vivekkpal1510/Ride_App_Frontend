import React, { useState } from 'react'
import { Link } from 'react-router'
import { useNavigate } from 'react-router'
import axios from 'axios'

const CaptainSignup = () => {

  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [phone, setPhone] = useState('')
  const [aadhar, setAadhar] = useState('')
  const [lisense, setLisenese] = useState('')
  const [vehicleColor, setVehicleColor] = useState('')
  const [vehiclePlate, setVehiclePlate] = useState('')
  const [vehicleType, setVehicleType] = useState('')
  const [vehicleBrand, setVehicleBrand] = useState('')
  const [vehicleModel, setVehicleModel] = useState('')

  const submitHandler = async (e) => {
    e.preventDefault()

    const captainData = {
      name: `${firstName} ${lastName}`,
      phoneNumber: phone,
      aadhar: aadhar,
      email: email,
      password: password,
      lisenceNumber: lisense,
      colour: vehicleColor,
      plateNumber: vehiclePlate,
      carType: vehicleType,
      brand: vehicleBrand,
      model: vehicleModel
    }
    const response = await axios.post(
      `${import.meta.env.VITE_SIGNUP_DRIVER_URL}`,
      captainData
    )

    if (response.status === 201) {
      navigate('/captain-login') 
    }

    setEmail('')
    setFirstName('')
    setLastName('')
    setPassword('')
    setVehicleColor('')
    setVehiclePlate('')
    setVehicleType('')
    setAadhar('')
    setPhone('')
    setVehicleBrand('')
    setVehicleModel('')
    setLisenese('')
  }

  return (
    <div className='py-5 px-5 h-screen flex flex-col justify-between'>
      <div>

        <img
          className='w-20 mb-3'
          src="https://www.svgrepo.com/show/505031/uber-driver.svg"
          alt=""
        />

        <form onSubmit={(e) => submitHandler(e)}>

          <h3 className='text-lg w-full font-medium mb-2'>
            What's our Captain's name
          </h3>

          <div className='flex gap-4 mb-7'>
            <input
              required
              className='bg-[#eeeeee] w-1/2 rounded-lg px-4 py-2 border text-lg placeholder:text-base'
              type="text"
              placeholder='First name'
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />

            <input
              required
              className='bg-[#eeeeee] w-1/2 rounded-lg px-4 py-2 border text-lg placeholder:text-base'
              type="text"
              placeholder='Last name'
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>

          <h3 className='text-lg font-medium mb-2'>
            What's our Captain's email
          </h3>

          <input
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className='bg-[#eeeeee] mb-7 rounded-lg px-4 py-2 border w-full text-lg placeholder:text-base'
            type="email"
            placeholder='email@example.com'
          />

          <h3 className='text-lg font-medium mb-2'>Phone Number</h3>

          <input
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className='bg-[#eeeeee] mb-7 rounded-lg px-4 py-2 border w-full text-lg placeholder:text-base'
            type="tel"
            placeholder='Phone number'
          />

          <h3 className='text-lg font-medium mb-2'>Aadhar Number</h3>

          <input
            required
            value={aadhar}
            onChange={(e) => setAadhar(e.target.value)}
            className='bg-[#eeeeee] mb-7 rounded-lg px-4 py-2 border w-full text-lg placeholder:text-base'
            type="text"
            placeholder='Aadhar number'
          />

          <h3 className='text-lg font-medium mb-2'>Lisence Number</h3>
          <input
            required
            value={lisense}
            onChange={(e) => setLisenese(e.target.value)}
            className='bg-[#eeeeee] mb-7 rounded-lg px-4 py-2 border w-full text-lg placeholder:text-base'
            type="text"
            placeholder='Lisence number'
          />

          <h3 className='text-lg font-medium mb-2'>Enter Password</h3>

          <input
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className='bg-[#eeeeee] mb-7 rounded-lg px-4 py-2 border w-full text-lg placeholder:text-base'
            type="password"
            placeholder='password'
          />

          <h3 className='text-lg font-medium mb-2'>Vehicle Information</h3>

          <div className='flex gap-4 mb-7'>
            <input
              required
              className='bg-[#eeeeee] w-1/2 rounded-lg px-4 py-2 border text-lg placeholder:text-base'
              type="text"
              placeholder='Vehicle Color'
              value={vehicleColor}
              onChange={(e) => setVehicleColor(e.target.value)}
            />

            <input
              required
              className='bg-[#eeeeee] w-1/2 rounded-lg px-4 py-2 border text-lg placeholder:text-base'
              type="text"
              placeholder='Vehicle Plate'
              value={vehiclePlate}
              onChange={(e) => setVehiclePlate(e.target.value)}
            />
          </div>

          <div className='flex gap-4 mb-7'>

            <input
              required
              className='bg-[#eeeeee] w-1/2 rounded-lg px-4 py-2 border text-lg placeholder:text-base'
              type="text"
              placeholder='Vehicle Brand'
              value={vehicleBrand}
              onChange={(e) => setVehicleBrand(e.target.value)}
            />

            <input
              required
              className='bg-[#eeeeee] w-1/2 rounded-lg px-4 py-2 border text-lg placeholder:text-base'
              type="text"
              placeholder='Vehicle Model'
              value={vehicleModel}
              onChange={(e) => setVehicleModel(e.target.value)}
            />

          </div>

          <div className='flex gap-4 mb-7'>

            <select
              required
              className='bg-[#eeeeee] w-full rounded-lg px-4 py-2 border text-lg placeholder:text-base'
              value={vehicleType}
              onChange={(e) => setVehicleType(e.target.value)}
            >
              <option value="" disabled>Select Vehicle Type</option>
              <option value="COMPACT_SUV">COMPACT_SUV</option>
              <option value="HATCHBACK">HATCHBACK</option>
              <option value="SEDAN">SEDAN</option>
              <option value="XUV">XUV</option>
              <option value="XL">XL</option>
            </select>

          </div>

          <button
            className='bg-[#111] text-white font-semibold mb-3 rounded-lg px-4 py-2 w-full text-lg placeholder:text-base'
          >
            Submit Your Application
          </button>

        </form>

        <p className='text-center'>
          Already have a account?
          <Link to='/captain-login' className='text-blue-600'> Login here</Link>
        </p>

      </div>

      <div>
        <p className='text-[10px] mt-6 leading-tight'>
          This site is protected by reCAPTCHA and the
          <span className='underline'> Google Privacy Policy </span>
          and
          <span className='underline'> Terms of Service apply</span>.
        </p>
      </div>

    </div>
  )
}

export default CaptainSignup