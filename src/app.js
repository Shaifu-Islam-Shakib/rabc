import express from "express";
import http from 'http';
//custom module
import {applyMiddlewear} from './middlewear/configure.js';
import {router as authRoute} from './routes/authRoute.js';
import {router as adminRoute } from './routes/adminRoute.js';
import {router as categoryRoute} from './routes/categoryRoute.js';
import * as middlewear from './middlewear/index.js';
import {getAllRoutes} from './api/v1/admin/controller/getAllRoutes.js';
const app = express();
applyMiddlewear(app);

app.use('/api/v1/auth',authRoute);
app.use('/api/v1/admin',adminRoute);
app.use('/api/v1/categories',categoryRoute);
app.get('/api/v1/admin/getAllRoute'//,middlewear.authentication, middlewear//.onlyAdminAccessible, );
  , getAllRoutes);

export default app;