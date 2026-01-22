import express from 'express';
import { controller as categoryController } from '../api/v1/common/index.js';
import {router as postRoute} from './postRoute.js';
const router = express.Router();
router.use('/:categoryId/posts',postRoute);
router.route('/')
  .post(categoryController.addCategory)
  .get(categoryController.getCategory);
router.route('/:id')
  .patch(categoryController.updateCategory)
  .delete(categoryController.deleteCategory);

export { router };