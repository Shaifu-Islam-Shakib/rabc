import { Schema, model } from 'mongoose';
const roleSchema = new Schema({

  name: {
    type: String,
    required:true,
    unique:true,
    enum:{
      values:['user','admin','editor','sub-admin'],
      message:'Only user,admin,editor,sub-admin is permitted'
    }
  },
  value: {
    type: Number
    
  }
});
const Role = model('Role', roleSchema);
export { Role };