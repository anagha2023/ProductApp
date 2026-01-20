var express = require('express');
var router = express.Router();
var pModel = require('../model/product');
const upload = require('../middleware/multer');

// api to add product details
router.post('/',upload.array("image",5),async(req,res)=>{
    try {
        console.log("h")
        console.log(req.body)
        const imagePaths = req.files.map(file=>file.filename)
        const{pname,price,stock,description}=req.body;
       const newProduct = new pModel({
        pname,
        price,
        stock,
        description,
        image:imagePaths
       })
       await newProduct.save()
       res.status(200).send({message:"Product added successfully",product:newProduct})
    } catch (error) {
        res.status(500).send({message:"Internal server error"})
    }
})
router.get('/',async(req,res)=>{
    try {
        const products = await pModel.find();
        res.status(200).json(products);
        console.log(products)
    } catch (error) {
        console.log(error)
    }
    }
)
// router.put('/:id',upload.single("image",async (req, res) => {
//     try {
//         const id = req.params
//         const {pname,price,stock,description} = req.body
//         const updatePro = {
// pname,
// price,
// stock,
// description
//         }
//   if(req.file)     
//     } catch (error) {
//         res.send(error)
//     }
// }));
// router.put('/:id',upload.single("image"),async(req,res)=>{
//     try {
//         const id = req.params.id
//         const {pname,price,stock,description} = req.body
//         const updatePro = {
//         pname,
//         price,
//         stock,
//         dscription
//         }
//         if(req.file){
//             // if new image is uploaded while udating the product give the path
//             updatePro.images = [req.file.filename];
//         }
//         const product = await pModel.findByIdAndUpdate(id,updatePro);
//         if(!product){
//             return res.status(404).send({message:"Product not found"})    
//         }
//         res.status(200).send({message:"Product updated successfully"})
//     } catch (error) {
//         res.status(500).send({message:"Internal server error"})
        
//     }
// })

router.put('/:id',upload.single("image"),async(req,res)=>{
    console.log("h");

    try {
        const {id} = req.params;

        const {pname,price,stock,description} = req.body
        const updateProduct = {
            pname,
            price,
            stock,
            description,
        
        }	
        if(req.file){
            updateProduct.image = [req.file.filename];
        }
         const product = await pModel.findByIdAndUpdate(id,updateProduct);
         if(!product){
           return  res.status(404).send({message:"product not found"})
         }
        res.status(200).send({message:"product updated successfully"})
    } catch (error) {
        console.log(error)
    }
    }
)

router.delete('/:id',async(req,res)=>{
    try {
        var id =req.params.id
        await pModel.findByIdAndDelete(id)
        res.status(200).send({message:"Product deleted successfully"})
    } catch (error) {
        res.status(500).send({message:"Internal server error"})
        
    }
})


module.exports= router
