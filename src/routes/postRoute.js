import express from 'express';
import {controller as postController} from '../api/v1/post/index.js';
import * as middlewear from '../middlewear/index.js';
const router = express.Router({mergeParams:true});
router.route('/')
.post(middlewear.authentication,postController.createPost)
.get(postController.getPost);
router.route('/:postId')
.get(postController.createPost);
export {router};