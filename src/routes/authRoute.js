import express from 'express';
import{ controller as authController} from '../api/v1/auth/index.js';
import * as middlewear from '../middlewear/index.js';

const router = express.Router();
router
.post('/signin',authController.signin)
.post('/login',authController.login);
export {router};