'use client'
import { useParams } from 'next/navigation'
import React, { useEffect } from 'react'
import WorkSpaceHeader from '../_components/WorkSpaceHeader';
import PDFViewer from '../_components/PDFViewer';
import { api } from '@/convex/_generated/api'   
import { useQuery } from 'convex/react'
import TextEditor from '../_components/TextEditor';

const Workspace = () => {
    const {fileId}=useParams();
    const fileInfo=useQuery(api.fileStorage.GetFileRecord,{
        fileId:fileId   
    })
    useEffect(() => {
      console.log(fileInfo);
    }, [fileInfo])
  return (
    <div>
        <WorkSpaceHeader fileName={fileInfo?.fileName}/>
        <div className='flex gap-5'>
            <div className='flex-1'>
                <TextEditor fileId={fileId}/>
            </div>
            <div className='flex-1'>
                <PDFViewer fileUrl={fileInfo?.fileUrl}/>
            </div>
        </div>
    </div>
  )
}

export default Workspace