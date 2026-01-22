import {Schema,model} from 'mongoose';
const userSchema = new Schema({
  name:{
    type:String,
    trim:true,
    required:true
  },
  email:{
    type:String,
    trim:true,
    required:true,
    unique:true
  },
  password:{
    type:String,
    trim:true,
    required:true
  },
  role:{
    type:Number,
    default:0 //0=> user,1=>admin,2=>sub-admin,3=>editor
  }
});
const User = model('User',userSchema);
export {User};