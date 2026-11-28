import express from 'express'
import isAuth from '../middleware/isAuth.js';
import { getAllUser, getCurentUser } from '../controller/userCOntroller.js';

const userRouter = express.Router();

userRouter.get('/curr-user', isAuth, getCurentUser)

userRouter.get('/all-users', isAuth, getAllUser)

export default userRouter