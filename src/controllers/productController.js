const Product =require("../models/Product");
const path = require("path");

const addProduct=async (req,res)=>{
    try{
        const {name,price,description,category} =req.body;
        // multer puts the file in req.file
        const image = req.file ? req.file.filename : undefined;
        const newProduct=await Product.create({
            name,
            price,
            description,
            category,
            image,
            createdBy:req.user.id,
        });
      res.status(201).json({message:"Product added",product:newProduct});
    }catch(err){
      res.status(400).json({error:err.message})
    }
}
const editProduct=async (req,res)=>{
    try{
       const {id} = req.params;
       const {name,price,description,category} = req.body;
       let update = { name, price, description, category };
       // If updating image
       if (req.file) {
          update.image = req.file.filename;
       }
       const product = await Product.findOneAndUpdate({ _id:id }, update, { new:true });
       if(!product){
        return res.status(404).json({error:"Product not found"});
       }
       res.status(200).json({message:"Product updated",product});
    }catch(err){
       res.status(400).json({error:err.message}) ;   
    }
}

const getAllProducts=async (req,res)=>{
     try{
        // Will use basic find, aggregation later
        const products=await Product.find().populate("createdBy");
        res.status(200).json({products});
     }catch(err){
        res.status(400).json({error:err.message})
     }
}

const getProduct=async (req,res)=>{
    try {
        const pipeline = [
            // Match all or by query if needed
            { $sort: { _id: -1 }},
            { $lookup: {
                from: 'users',
                localField: 'createdBy',
                foreignField: '_id',
                as: 'creator'
            }},
            { $unwind: '$creator' },
            {
                $project: {
                    name: 1,
                    price: 1,
                    description: 1,
                    category: 1,
                    image: 1,
                    creator: { name: 1, email: 1, _id: 1 }
                }
            }
        ];
        const products = await Product.aggregate(pipeline);
        res.status(200).json({ products });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

module.exports={addProduct,editProduct,getProduct,getAllProducts}
