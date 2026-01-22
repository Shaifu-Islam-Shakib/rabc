import {Schema,model} from 'mongoose';
const categorySchema = new Schema({
  name:{
    type:String,
    trim:true,
    required:true,
    unique:true
  }
});
const Category = model('Category',categorySchema);
export {Category};