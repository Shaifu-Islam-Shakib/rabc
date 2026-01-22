import {Schema,model} from 'mongoose';
const postSchema = new Schema({
  title:{
    type:String,
    trim:true,
    required:true
  },
  description:{
    type:String,
    trim:true,
    required:true,
    unique:true
  },
  user:{
    type: Schema.Types.ObjectId,
    ref:'User'
  },
  category:{
    type: Schema.Types.ObjectId ,
    ref:'Category'
  }
});
const Post = model('Post',postSchema);
export {Post};