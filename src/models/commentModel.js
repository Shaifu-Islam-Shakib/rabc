import {Schema,model} from 'mongoose';
const commentSchema = new Schema({
  comment:{
    type:String,
    trim:true,
    required:true
  },
  user:{
    type: Schema.Types.ObjectId,
    ref:'User'
  },
  post:{
    type: Schema.Types.ObjectId,
    ref:'Post'
  }
});
const Comments = model('Comment',commentSchema);
export {Comments};