import React from 'react'
import Navbar from '../shared/navbar'
import { useState } from 'react';
import { Label } from '@radix-ui/react-label';
import { Input } from "@/components/ui/input";
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { USER_API_END_POINT } from '@/utils/constant';
import { useSelector } from 'react-redux';


const Signup = () => {
  const [input, setInput] = useState({
    fullname: "",
    email: "",
    phoneNumber: "",
    password: "",
    role: "",
    file:"",
  });

  const navigate = useNavigate();

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value })
  }

  const changeFileHandler = (e) => {
    setInput({ ...input, file: e.target.files?.[0] });
  }

  const submitHandler = async (e) => {
    e.preventDefault();
    console.log(input)
    const formData = new FormData();    //formdata object
    formData.append("fullname", input.fullname);
    formData.append("email", input.email);
    formData.append("phoneNumber", input.phoneNumber);
    formData.append("password", input.password);
    formData.append("role", input.role);
    if (input.file) {
      formData.append("file", input.file);
    }

    try {
      const res = await axios.post(`${USER_API_END_POINT}/register`, formData, {
        headers: { 'Content-Type': "multipart/form-data" },
        withCredentials: true,
      });
      if (res.data.success) {
        navigate("/login");
        toast.success(res.data.message);

      }

    } catch (error) {
      console.log(error);

    }

  };
  




  return (
    <div>
      <Navbar />
      <div className='flex iterms-center justify-center max-w-7xl mx-auto'>
        <form onSubmit={submitHandler} className='w-1/2 border border-grey-400 rounded-md p-4 my-10' action="">
          <h1 className='font-bold text-xl mg-5'>sign up</h1>

          <div className='my-2'>
            <div htmlFor="">Full Name</div>
            <input type="text"
              value={input.fullname}
              name='fullname'
              onChange={changeEventHandler}
              className=" text-sm border rounded-md block h-8 w-100 p-2.5 " placeholder="John" required />
          </div>

          <div className='my-2'>
            <div htmlFor="">Email</div>
            <input type="text"
              value={input.email}
              name='email'
              onChange={changeEventHandler}
              placeholder='Enter your Email'
              className=" text-sm border rounded-md block h-8 w-100 p-2.5 "
            />
          </div>

          <div className='my-2'>
            <div htmlFor="">Phone Number </div>
            <input type="text"
              value={input.phoneNumber}
              name='phoneNumber'
              onChange={changeEventHandler}
              placeholder='Enter your number'
              className=" text-sm border rounded-md block h-8 w-100 p-2.5 "
            />
          </div>

          <div className='my-2'>
            <div htmlFor="">Password</div>
            <input type="text"
              value={input.password}
              name='password'
              onChange={changeEventHandler}
              placeholder='Enter your Password'
              className=" text-sm border rounded-md block h-8 w-100 p-2.5 "
            />
          </div>

          <div className='flex items-center justify-between'>
            <label htmlFor="">student</label>
            <input
              type="radio"
              name="role"
              value="student"
              checked={input.role === 'student'}
              onChange={changeEventHandler}
              className="cursor-pointer"
            />

            <label htmlFor="">recruiter</label>
            <input
              type="radio"
              name="role"
              value="recruiter"
              checked={input.role === 'recruiter'}
              onChange={changeEventHandler}
              className="cursor-pointer"
            />
          </div>
          <div className='flex items-center gap-2'>
            <Label>Profile</Label>
            <Input
              accept="image/*"
              type="file"
              onChange={changeFileHandler}
              className="cursor-pointer mx-10 my-3"
            />
          </div>

          <div className='flex items-center justify-between'>
            <button className='flex items-center justify-center text-white bg-black rounded-sm hover:bg-gray-800 w-full h-10'>Signup</button>
          </div>
          <span>
            {/* Already have an account? <link className='' to="/Login">Login</link> */}
          </span>
        </form>

      </div>
    </div>
  )
}

export default Signup


