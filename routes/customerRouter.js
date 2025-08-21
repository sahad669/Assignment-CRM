import express from 'express'
import { getAllCustomers,addCustomers,deleteCustomer,editCustomer } from '../controllers/customerController.js'
import { checkStaff, userloged } from '../middlewares/authMiddleware.js'

const customerRouter = express.Router()


customerRouter.get('/',getAllCustomers)
customerRouter.post('/addcstmr',userloged,checkStaff,addCustomers)
customerRouter.patch('/edit/:id',userloged,checkStaff,editCustomer)
customerRouter.delete('/delete/:id',userloged,checkStaff,deleteCustomer)


export default customerRouter