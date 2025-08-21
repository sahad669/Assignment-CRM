import caseModel from '../models/caseModel.js'


export const getAllCase = async (req, res) => {
    try {

        const allCases = await caseModel.find()
        res.json(allCases)
    }catch(error){
        res.status(500).json({error:error.message})
    }
   
}

export const addCases = async (req,res)=>{
    try{
        const {customer,assignedTo} = req.body
        const newCase = await caseModel.create({customer,assignedTo})
        res.json({mesage:"case created",newCase})

    }catch(error){
        res.status(500).json({error:error.message})
    }
}

export const updateCase = async (req,res)=>{
   try{
     const id = req.params.id
     const data = req.body
     const updatedCase = await caseModel.findByIdAndUpdate(id,data,{new:true})
     res.status(200).json({message:"case updated successfully",updatedCase})
   }catch(error){
    res.status(500).json({error:error.message})
   }

}