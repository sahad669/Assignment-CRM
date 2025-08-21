import express from 'express'
import {getAllCase,addCases,updateCase} from '../controllers/caseController.js'
import { checkAdmin,checkStaff,userloged } from '../middlewares/authMiddleware.js'
const caseRouter = express.Router()

caseRouter.get('/',getAllCase)
caseRouter.post('/addCase',addCases)
caseRouter.patch('/update/:id',userloged,checkStaff,updateCase)

export default caseRouter