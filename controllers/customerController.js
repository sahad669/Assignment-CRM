import customerModel from "../models/customerModel.js"

export const getAllCustomers=async (req,res)=>{
  const customers = await customerModel.find()
  if(customers.length==0){
    return res.json({error:"No Customer Found"})
  }
  res.json(customers)

}


export const addCustomers = async (req,res)=>{
    const{name,contactInfo,status}= req.body
    if(!name || !contactInfo || !status){
      return res.json({error:"fill all this feilds"})
    }
    const newCustomer = await customerModel.create({name,contactInfo,status})
    res.status(201).json({message:"customer created successfully",newCustomer})
}

export const editCustomer = async (req, res) => {
  try {
    const id = req.params.id;
    const data = req.body;
    const updatedCustomer = await customerModel.findByIdAndUpdate(id, data, {
      new: true,
    });
    if (!updatedCustomer) {
      return res.status(404).json({ error: "Customer not found" });
    }
    res.json({
      message: "customer updated successfully",
      updatedCustomer,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteCustomer = async (req, res) => {
  try {
    const id = req.params.id;
    const deletedCustomer = await customerModel.findByIdAndDelete(id);
    if (!deletedCustomer) {
      return res.status(404).json({ error: "Customer not found" });
    }
    res.json({ message: "customer deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
