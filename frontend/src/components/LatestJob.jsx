import React from 'react'
import LatestjobCards from './LatestjobCards'
import { useSelector } from 'react-redux'




const LatestJob = () => {
const{allJobs}=useSelector(store=>store.job);

    return (
        <div className='max-w-7sl mx-auto my-20'>
            <h1 className='text-4xl font-bold'> <span className='text-blue-700'>Latest & top</span> Job opening</h1>
       
            <div className='grid grid-cols-3 gap-4'>
                {
                   allJobs.length <= 0 ? <span>No Job Available</span> : allJobs?.slice(0,6).map((job) => <LatestjobCards key={job._id} job={job}/>)
                }
            </div>

        </div>
    )
}


export default LatestJob