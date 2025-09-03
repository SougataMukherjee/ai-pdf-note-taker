import {
  Bold,
  Italic,
  Highlighter,
  Underline,
  List,
  AlignLeft,
  AlignCenter,
  Sparkles,
  AlignRight,
} from "lucide-react";
import React from "react";
import { useAction, useMutation } from "convex/react";
import { useParams } from "next/navigation";
import { api } from "@/convex/_generated/api";
import { chatSession } from "@/config/AiModel";
import { toast } from "sonner"
import { useUser } from "@clerk/nextjs";

const EditorExtension = ({ editor }) => {
  const { fileId } = useParams();
  const SearchAI = useAction(api.myAction.search);
  const saveNotes=useMutation(api.notes.AddNotes);
  const {user}=useUser()
  const AiOnClick = async () => {
    if (!editor) return;
    toast("Ai is getting your answer...")
    const { from, to } = editor.state.selection;
    const selectedText = editor.state.doc.textBetween(from, to, " ");
    const result = await SearchAI({
      query: selectedText,
      fileId: fileId,
    });
    const UnformattedAns = JSON.parse(result);
    let ans = "";
    UnformattedAns &&
      UnformattedAns.forEach((item) => {
        ans = ans + item.pageContent;
      });
    const  PROMPT="For question:"+selectedText+"and with the given content as answer,"+
    " please give appropriate answer format in html format the answer content is "+ans
    const AiModelResult=await chatSession.sendMessage(PROMPT)
    const AllText=editor.getHTML();
    const finalAns=AiModelResult.response.text().replace('```','').replace('html','').replace('```','')

    editor.commands.setContent(AllText+'<p><strong>Answer: </strong>'+finalAns+' </p>')

    saveNotes({
        notes:editor.getHTML(),
        fileId:fileId,
        createdBy:user?.primaryEmailAddress?.emailAddress
    })
  };
  return (
    editor && (
      <div className="p-5 ">
        <div className="control-group">
          <div className="button-group flex gap-3">
            <button
              onClick={() => editor.chain().focus().toggleBold().run()}
              className={
                editor.isActive("bold") ? "text-blue-500" : "text-gray-300"
              }
            >
              <Bold />
            </button>
            <button
              onClick={() => editor.chain().focus().toggleItalic().run()}
              className={
                editor.isActive("italic") ? "text-blue-500" : "text-gray-300"
              }
            >
              <Italic />
            </button>
            <button
              onClick={() => editor.chain().focus().toggleHighlight().run()}
              className={
                editor.isActive("highlight") ? "text-blue-500" : "text-gray-300"
              }
            >
              <Highlighter />
            </button>
            <button
              onClick={() => editor.chain().focus().toggleUnderline().run()}
              className={
                editor.isActive("underline") ? "text-blue-500" : "text-gray-300"
              }
            >
              <Underline />
            </button>
            <button
              onClick={() => editor.chain().focus().toggleBulletList().run()}
              className={
                editor.isActive("bulletList")
                  ? "text-blue-500"
                  : "text-gray-300"
              }
            >
              <List />
            </button>
            <button
              onClick={() => editor.chain().focus().setTextAlign("left").run()}
              className={
                editor.isActive({ textAlign: "left" })
                  ? "text-blue-500"
                  : "text-gray-300"
              }
            >
              <AlignLeft />
            </button>
            <button
              onClick={() =>
                editor.chain().focus().setTextAlign("center").run()
              }
              className={
                editor.isActive({ textAlign: "center" })
                  ? "text-blue-500"
                  : "text-gray-300"
              }
            >
              <AlignCenter />
            </button>
            <button
              onClick={() => editor.chain().focus().setTextAlign("right").run()}
              className={
                editor.isActive({ textAlign: "right" })
                  ? "text-blue-500"
                  : "text-gray-300"
              }
            >
              <AlignRight />
            </button>
            <button onClick={() => AiOnClick()} className="">
              <Sparkles />
            </button>
          </div>
        </div>
      </div>
    )
  );
};

export default EditorExtension;
