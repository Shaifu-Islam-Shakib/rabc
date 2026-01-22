import {Schema,model} from 'mongoose';
const permissionSchema = new Schema({
   permission_name :{
     type:String,
     required:true
   },
   is_default:{
     type:Number,
     default:0 // 0=> not default,1=> default
   }
});
const Permission = model('Permission',permissionSchema);
export {Permission};