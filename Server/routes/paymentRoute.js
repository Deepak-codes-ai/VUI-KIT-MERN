import express from 'express'
import isAuth from '../middleware/isAuth.js'
import { CreateOrder, verifyPayment } from '../controller/paymentController.js'

const paymentRouter = express.Router()

paymentRouter.post("/create", isAuth, CreateOrder)
paymentRouter.post("/verify", isAuth, verifyPayment)

export default paymentRouter