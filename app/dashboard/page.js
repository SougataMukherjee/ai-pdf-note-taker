'use client'
import { useUser } from '@clerk/nextjs'
import React from 'react';
import {useQuery} from 'convex/react';
import {api} from '@/convex/_generated/api'
import Image from 'next/image';
import Link from 'next/link';

const Dashboard = () => {
  const {user}=useUser();
  const fileList=useQuery(api.fileStorage.GetUsersFiles,{
    userEmail:user?.primaryEmailAddress?.emailAddress
  })
  console.log(fileList)
  return (
    <div>
      <h2 className='font-bold text-3xl'>work space</h2>
      <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 mt-10'>
        {fileList?.length>0?fileList?.map((file,index)=>(
          <Link href={'/workspace/'+file.fileId}>
          <div key={index} className='flex flex-col shadow-md rounded-md items-center justify-center border cursor-pointer hover:scale-100'>
            <Image src={'/pdf.png'} alt='file' height={50} width={50}/>
            <h2 className='mt-3 font-medium text-lg'>{file?.fileName}</h2>
          </div>
          </Link>
        )):[1,2,3,4,5,6].map((item,index)=>(
          <div key={index} className='bg-slate-200 rounded-md h-[150px] animate-pulse'></div>
        ))}
      </div>
    </div>
  )
}

export default Dashboard