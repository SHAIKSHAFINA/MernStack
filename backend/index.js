const express=require("express");
const app=express();
const PORT=3000;

app.use(express.json());

const names=[];

//create

app.post("/names",(req,res)=>{
    const {name}=req.body;

    if(!name){
        return res.status(400).json({
            error:"Name is required",
        });
    }

    names.push(name);
    res.status(201).json({
        message:"Names Added",
        data:names,
    });
});

//read all

app.get("/names",(req,res)=>{
    res.status(200).json({
        message:"Success",
        data:names,
    });
});

// read one
//after ?-query
//url-paramterized

app.get("/names/:index",(req,res)=>{
    const index=Number(req.params.index);

    if(index<0 || index >=names.length ){
        return res.status(404).json({
            error:"Not Found",
        });
    }
    res.status(200).json({
        name:names[index],
    });
});

//update-PUT

app.put("/names/:index" , (req,res)=>{
    const index=Number(req.params.index);
    const {name}= req.body;

    if(index<0 || index >=names.length ){
        return res.status(404).json({
            error:"Not Found",
        });
    }

    names[index]=name;

    res.status(200).json({
        message:"Success" ,
        data:names,
    });
});

//delete

app.delete("/names/:index" ,(req,res)=>{
    const index=Number(req.params.index);

    if(index<0 || index >=names.length ){
        return res.status(404).json({
            error:"Not Found",
        });
    }

    names.splice(index,1);

    res.status(200).json({
        message:"Deleted Succesfully" ,
        data:names,
    });
});

app.listen(PORT);