import express from 'express'
import {getAllUsers,addUser,loginUser} from '../controllers/userController.js'
import { userloged,checkAdmin } from '../middlewares/authMiddleware.js'


 const userRouter = express.Router()

userRouter.get('/',getAllUsers)
userRouter.post('/add',userloged,checkAdmin,addUser)
userRouter.post('/login',loginUser)

export default userRouter