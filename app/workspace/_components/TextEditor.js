import { Placeholder } from '@tiptap/extension-placeholder';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import React, { useEffect } from 'react';
import EditorExtension from './EditorExtension';
import TextAlign from '@tiptap/extension-text-align';
import Underline from '@tiptap/extension-underline';
import Highlight from '@tiptap/extension-highlight';
import {useQuery} from 'convex/react'
import { api } from '@/convex/_generated/api';

const TextEditor = ({fileId}) => {
  const notes=useQuery(api.notes.GetNotes,{
    fileId:fileId
  })
  const editor = useEditor({
    extensions: [StarterKit,
        Underline,
        Highlight,
        TextAlign.configure({
        types: ["heading", "paragraph"], 
        }),
        Placeholder.configure({
        placeholder:'type any questions...'
    })],
    editorProps:{
        attributes:{
            class:'focus:outline-none h-screen p-5'
        }
    },
    immediatelyRender: false,
  })
  useEffect(() => {
    editor&&editor.commands.setContent(notes)
  }, [notes&&editor])
  
  if(!editor){
    return <p>Loading...</p>
  }
  return (
    <div>
         <EditorExtension editor={editor}/>
        <div className='overflow-auto h-[88vh]'>
            <EditorContent editor={editor} />
        </div>
    </div>
  )
}

export default TextEditor