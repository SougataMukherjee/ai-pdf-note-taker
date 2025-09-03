import {NextResponse} from 'next/server'
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

// const pdfUrl="https://oceanic-dolphin-278.convex.cloud/api/storage/b75ec9dc-6aad-4dc7-8984-9b3aacb19ddf"
export async function GET(req){
    const reqUrl=req.url;
    const {searchParams}=new URL(reqUrl)
    const pdfUrl=searchParams.get('pdfUrl')
    console.log('pdfUrl: ', pdfUrl);
    const response=await fetch(pdfUrl);
    const data=await response.blob();
    const loader=new PDFLoader(data);
    const docs=await loader.load();
    let pdfTextContent='';
    docs.forEach(doc=>{
        pdfTextContent=pdfTextContent+doc.pageContent
    })

    const splitter = new RecursiveCharacterTextSplitter({
        chunkSize: 100,
        chunkOverlap: 20,
    });
    const output = await splitter.createDocuments([pdfTextContent])
    let splitterList=[];
    output.forEach(doc=>{
        splitterList.push(doc.pageContent)
    })
    return NextResponse.json({result:splitterList})
}