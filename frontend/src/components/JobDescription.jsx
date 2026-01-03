import React from 'react'
import { Badge } from "@/components/ui/badge"
import { Button } from './ui/button'

const JobDescription = () => {

  const isApplied=false;
  return (
    <div className='max-w-7xl mx-auto my-10'>
      <div className='flex items-center justify-between'>
        <h1 className='font-bold text-xl'>Title</h1>
        <div className='flex items-center gap-4 mt-4'>
          <Badge className="text-blue-700 font-bold" Variant="ghost">12 Position</Badge>
          <Badge className="text-red-700 font-bold" variant="ghost">Part Time</Badge>
          <Badge className="text-purple-700 font-bold" variant="ghost">24LPA</Badge>
        </div>
        <Button 
        disabled={isApplied}
        className={`rounded-lg ${isApplied ? 'bg-gray-600 cursor-not-allowed' : 'bg-[#7209b7] hover:bg-[#5f32ad]'}`}>{isApplied ? 'Already applied' : 'Apply Now'}</Button>
      </div>
      <h1 className='border-b-2 border-b-gray-300 font-medium py-4'>job description</h1>
       <div className='my-4'>
                <h1 className='font-bold my-1'>Role: <span className='pl-4 font-normal text-gray-800'>frontend developer</span></h1>
                <h1 className='font-bold my-1'>Location: <span className='pl-4 font-normal text-gray-800'>hydrabad</span></h1>
                <h1 className='font-bold my-1'>Description: <span className='pl-4 font-normal text-gray-800'>Lorem ipsum dolor sit amet.</span></h1>
                <h1 className='font-bold my-1'>Experience: <span className='pl-4 font-normal text-gray-800'>5 yrs</span></h1>
                <h1 className='font-bold my-1'>Salary: <span className='pl-4 font-normal text-gray-800'>78LPA</span></h1>
                <h1 className='font-bold my-1'>Total Applicants: <span className='pl-4 font-normal text-gray-800'>4</span></h1>
                <h1 className='font-bold my-1'>Posted Date: <span className='pl-4 font-normal text-gray-800'>17-7-2025</span></h1>
            </div>
    </div>
  )
}

export default JobDescription


