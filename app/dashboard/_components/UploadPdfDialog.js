'use client'
import React,{useState} from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { DialogClose } from '@radix-ui/react-dialog'
import { api } from '@/convex/_generated/api'
import { Loader2Icon } from 'lucide-react'
import { useAction, useMutation } from 'convex/react'
import uuid4 from 'uuid4'
import { useUser } from '@clerk/nextjs'
import axios from 'axios';
import {chunkText} from '@/util/chunkText'
import { toast } from 'sonner'
const UploadPdfDialog = ({children}) => {
    const generateUploadUrl=useMutation(api.fileStorage.generateUploadUrl);
    const addFileEntry=useMutation(api.fileStorage.AddFileEntryToDb);
    const getFileUrl=useMutation(api.fileStorage.getFileUrl);
    const embedDocument=useAction(api.myAction.ingest);
    const {user}=useUser();
    const [file,setFile]=useState();
    const [fileName,setFileName]=useState()
    const [loading,setLoading]=useState(false);
    const [open,setOpen]=useState(false);
    const OnFileSelect=(event)=>{
        setFile(event.target.files[0])
    }
    
    const onUpload=async()=>{
     try {
          setLoading(true);
          const postUrl = await generateUploadUrl();
          const result = await fetch(postUrl, {
            method: "POST",
            headers: { "Content-Type": file?.type || "application/pdf" },
            body: file,
          });
          const { storageId } = await result.json();
          const fileId=uuid4();
          const fileUrl=await getFileUrl({storageId:storageId})
          await addFileEntry({
              fileId,
              storageId,
              fileName: fileName || 'Untitled File',
              fileUrl:fileUrl,
              createdBy: user?.primaryEmailAddress?.emailAddress
          });
          const apiResponse=await axios.get('/api/pdf-loader?pdfUrl='+fileUrl)
          const extractedText = apiResponse.data.result;
          console.log('extractedText: ', extractedText);
          const textChunks = chunkText(extractedText);
          const embedResult=await embedDocument({
            splitText:textChunks,
            fileId:fileId
          });
          console.log('apiResponse: ', embedResult);
          toast('File is ready...')
          setFile(null);
          setFileName("");
          setOpen(false)
        } catch (error) {
          console.error("Upload failed:", error);
        } finally {
          setLoading(false);
        }
    }
  return (
    <Dialog open={open}>
    <DialogTrigger asChild>
      <Button onClick={()=>setOpen(true)} className='w-full'>+ Upload PDF file</Button>
    </DialogTrigger>
    <DialogContent>
        <DialogHeader>
        <DialogTitle>Upload Pdf file</DialogTitle>
        <DialogDescription asChild>
            <div className=''>
            <h2 className='mt-5'>Select a file to upload</h2>
                <div className=' p-3 mt-10'>
                    <input type="file" accept='application/pdf' onChange={(e)=>OnFileSelect(e)}/>
                </div>
                <div className='mt-2'>
                    <label>File name *</label>
                    <Input placeholder="File name" onChange={(e)=>setFileName(e.target.value)}/>
                </div>
                
            </div>
        </DialogDescription>
        </DialogHeader>
    <DialogFooter className="sm:justify-end">
        <DialogClose asChild>
            <Button type="button" variant={'secondary'}>Close</Button>
        </DialogClose>
      <Button type="button" disabled={loading}
      onClick={onUpload}>{loading?<Loader2Icon className='animate-spin'/>:'Upload'}</Button>
    </DialogFooter>
    </DialogContent>
    </Dialog>
  )
}

export default UploadPdfDialog