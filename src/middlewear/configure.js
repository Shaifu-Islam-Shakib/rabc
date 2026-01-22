import cors from 'cors';
import morgan from 'morgan';
import express from 'express';
const applyMiddlewear = (app) => {
  app.use(cors({
    origin: process.env.ORIGIN
  }));
  app.use(morgan('dev'));
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

};
export { applyMiddlewear };