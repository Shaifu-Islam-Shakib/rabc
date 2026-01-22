import { Schema, model } from 'mongoose';
const routerPermissionSchema = new Schema({

  endpoint: {
    type: String,
    required: true,
  },
  role: {
    type: Number,
    required: true,
  },
  permission: {
    type: Array,
    required: true
  }
});
const RouterPermission = model('RouterPermission', routerPermissionSchema);
export { RouterPermission };