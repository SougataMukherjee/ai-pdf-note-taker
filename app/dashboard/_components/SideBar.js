'use client';
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Layout,Shield } from 'lucide-react'
import Image from 'next/image'
import React from 'react'
import UploadPdfDialog from './UploadPdfDialog'
import { usePathname } from 'next/navigation'
import Link from 'next/link';

const SideBar = () => {
const path=usePathname()
  return (
    <div className='shadow-sm h-screen p-7'>
        <Image src={'/logo.svg'} alt="logo" width={120} height={120}/>
        <div className='mt-10'>
            <UploadPdfDialog>
            <Button className='w-full'>+ Upload PDF</Button>
            </UploadPdfDialog>
            <Link href={'/dashboard'}>
            <div className={`flex gap-2 items-center p-3 mt-5 hover:bg-slate-300 rounded-lg cursor-pointer ${path==='/dashboard'&&'bg-slate-300'}`}>
                <Layout/>
                <h2>Workspace</h2>
            </div>
            </Link>
            <Link href={'/dashboard/upgrade'}>
            <div className={`flex gap-2 items-center p-3 mt-1 hover:bg-slate-300 rounded-lg cursor-pointer ${path==='/dashboard/upgrade'&&'bg-slate-300'}`}>
                <Shield/>
                <h2>Upgrade</h2>
            </div>
            </Link>
        </div>
        <div className='absolute bottom-24 w-[80%]'>
            <Progress value={33}/>
            <p className='text-sm mt-1'>2 out of 5 pdf Uploaded</p>
            <p className='text-sm text-gray-400 mt-2'>Upgrade to upload more pdf</p>
        </div>
    </div>
  )
}

export default SideBar