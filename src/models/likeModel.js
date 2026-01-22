import {Schema,model} from 'mongoose';
const likeSchema = new Schema({
  
  user:{
    type: Schema.Types.ObjectId,
    ref:'User'
  },
  post:{
    type: Schema.Types.ObjectId,
    ref:'Post'
  }
});
const Like = model('Like',likeSchema);
export {Like};