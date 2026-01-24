import React from 'react'
import Navbar from '../shared/Navbar.jsx'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import axios from 'axios';
import { USER_API_END_POINT } from '@/utils/constant';
import { toast } from 'sonner';
import { setLoading, setUser } from '@/redux/authSlice';
import { Button } from '../ui/button';
import { Loader2 } from 'lucide-react';

const Login = () => {

  const [input, setInput] = useState({
    email: "",
    password: "",
    role: "",
  });
  // const {setLoading}=useSelector(store=>store.auth);
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value })
  }

  const SubmitHandler = async (e) => {
  e.preventDefault();
  console.log(input);
  try {
    dispatch(setLoading(true));
     const res= await axios.post(`${USER_API_END_POINT}/login`,input,{
      headers:{  // how interprete backend
        "Content-Type":"application/json"//specify what type of data we are sending
      },
      withCredentials:true,//it allows us to send cookies along with the request
     });
     if(res.data.success){
      dispatch(setUser(res.data.user));
      navigate("/");
      toast(res.data.message);
     }
  } catch (error) {
    console.log(error)
    toast.error(error.res.data.message);
  }
  finally{
    dispatch(setLoading(false))
  }
  

  // reset the form
  setInput({
    email: "",
    password: "",
    role: "",
  });
};


  return (
    <div>
      <Navbar />
      <div className='flex iterms-center justify-center max-w-7xl mx-auto'>
        <form
          onSubmit={SubmitHandler}
          className='w-1/2 border border-grey-400 rounded-md p-4 my-10' action="">

          <h1 className='font-bold text-xl mg-5'>Log in</h1>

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

          <div className='flex items-center justify-between'>
            <button className='flex items-center justify-center text-white bg-black rounded-sm hover:bg-gray-800 w-full h-10'>Login</button>
          </div>
          <span>
            {/* Already have an account? <link className='' to="/Login">Login</link> */}
          </span>
        </form>

      </div>
    </div>
  )
}

export default Login