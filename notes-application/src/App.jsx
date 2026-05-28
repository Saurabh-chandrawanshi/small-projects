import React from 'react'
import { SquareMenu } from 'lucide-react';
import { Moon } from 'lucide-react';
import { Send } from 'lucide-react';
import { EllipsisVertical } from 'lucide-react';
import { FolderOpenDot } from 'lucide-react';
import { Clock4 } from 'lucide-react';
const App = () => {
  return (
    <div className=''>
       <div className="parent ">
        <div className="content flex  justify-between w-full bg-gray-200 py-6 p-10 border-1 border-gray-500">
          <div className="navbar flex gap-2  ">
            <div className=" bg-blue-300 py-1 px-1 rounded-sm"><SquareMenu /></div>
            <h1 className='font-bold text-xl'>Notes</h1>
          </div>
          <div className=" bg-white px-2 py-1 rounded-sm border-1 border-gray-400"><Moon /></div>
        </div>
     
      {/* form handling  */}
<div className="main w-full flex gap-4">
  {/* first page */}
  <div className="bg-green-300  w-2/3">
  
     <form  className='' action="">
     <div className="  mt-10">
        <div className="bg-blue-300 h-screen m-8 p-6 flex flex-col gap-4 rounded-xl border-gray-400 border-1">
        <h1 className='font-bold text-blue-400 '>Create/Add Notes</h1>
        <div className="medium">
            <div className="">
              <h1 className='font-bold'>Notes Title</h1>
              <input type="text" className='border-1 w-full py-2 p-2 rounded-xl border-gray-400' placeholder='Enter your Title' />
            </div>
            <div className="textarea mt-3">
              <h1 className='font-bold'>Notes Details</h1>
              <div className=" border-1 border-gray-400 rounded-xl p-2">
                
                <div className="symbols  ">
                  <textarea name="" className='lg:h-[400px] h-full w-full border-none outline-none' id="" placeholder='White your notes here...'></textarea>
                </div>
              </div>
            </div>
        </div>
        <div className="flex "><button className='bg-blue-500 flex py-2 px-2 rounded-xl gap-2'>Submit Notes  <Send /></button></div>

        </div>
       
       
        
       </div>
     </form>
     </div>
      {/* second right side card */}
        <div className="bg-lime-300 w-1/2"> 
        <div className="h-screen m-8 p-6 flex flex-col gap-4 rounded-xl border-gray-400 border-1"> 
          <div className="">
           
            <h1 className='flex gap-2'> <span ><Clock4 /></span>Recent Added Notes </h1>
{/* first note */}
             <div className=" flex flex-col">
            <div className="mt-5 ">
              <div className="flex gap-4 border-1 rounded-xl p-2 items-center">
                <div className="tag bg-gray-400 px-6 py-6 rounded-sm"><FolderOpenDot /></div>
                <div className="right flex flex-row gap-50">
                <div className="top ">
                  <h1>project plan</h1>
                  <p>Lorem, ipsum dolor.</p>
                  </div>
                  <div className="bottum flex flex-col gap-4 ">
                    
                    <h3>2 mins ago</h3>
                     <EllipsisVertical />
                  </div>
                </div>
              </div>
            </div>
            {/* second notes */}
                  
                   <div className="mt-5 ">
              <div className="flex gap-4 border-1 rounded-xl p-2 items-center">
                <div className="tag bg-gray-400 px-6 py-6 rounded-sm"><FolderOpenDot /></div>
                <div className="right flex flex-row gap-50">
                <div className="top ">
                  <h1>project plan</h1>
                  <p>Lorem, ipsum dolor.</p>
                  </div>
                  <div className="bottum flex flex-col gap-4 ">
                    
                    <h3>2 mins ago</h3>
                     <EllipsisVertical />
                  </div>
                </div>
              </div>
            </div>

          </div>
          
          <div className="bg-gray-300 w-full h-fit py-3 p-5 border-1 rounded-xl text-blue-400 border-gray-400 ">
            <h1>hello</h1>
          </div>
        </div>
       </div>
        </div>
        </div>
        </div>
    </div>

  )
}

export default App
