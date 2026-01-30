import mongoose,{Schema,model,models} from 'mongoose';

const quoteSchema=new Schema({
    firstName:{
        type:String,
        required:true,
    },
    lastName:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
    },
    subject:{
        type:String,

    },
    timeline:{
        type:String,
    },
    project:{
        type:String
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
});
const Quote=models.Quote||model('Quote',quoteSchema);
export default Quote;