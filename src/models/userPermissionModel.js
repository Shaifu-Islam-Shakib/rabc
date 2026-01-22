import {Schema,model} from 'mongoose';
const userPermissionSchema = new Schema({
   user:{
    type: Schema.Types.ObjectId,
    ref:'User'
  },
  permission:{
    type:[{
      resource:String,
      permission:[Number] //0=>create,1=>read,2=>edit,4=>delete
    }]
  }
});
const UserPermission = model('UserPermission',userPermissionSchema);
export {UserPermission};