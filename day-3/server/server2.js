import {z} from "zod";
import express from "express";



const app=express();

const orderSchema=z.object({
    orderId:z.string().trim().min(3),
    quantity:z.int().positive().max(100),
    payment:z.enum(["card","cheque"])
});

app.use(express.json());

app.post("/",(req,res)=>{

    const data=req.body
    const value=orderSchema.safeParse(data);

    if(!value.success){
       return res.status(400).json({
  message: "Validation failed",
  errors: value.error.issues
});

    }

    return res.status(200).json({
        message:"data received successfully",
        data:value.data,
    })

})



app.listen(3000,()=>{
    console.log("server is running on port 5001");
})