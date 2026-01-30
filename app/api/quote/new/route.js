import { connectDB } from "@/utils/database";
import Quote from "@/models/quote";
export const POST=async (req)=>{
    const {firstName,lastName,email,subject,timeline,project}=await req.json();
    try{
        await connectDB();
        const newQuote=new Quote({
            firstName,
            lastName,
            email,
            subject,
            timeline,
            project
        })
        await newQuote.save();
        return new Response(JSON.stringify({message:"Quote request submitted successfully"}),{status:201});
    }
    catch(error){
    return new Response("Failed to add a new quote",{status:500})
    }
}