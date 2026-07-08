
import { MongoClient, ObjectId } from "mongodb";

const url="mongodb://localhost:27017";
const dbname="college";
const client= new MongoClient(url);

async function dbconnection(){
   await client.connect();
   const db=client.db(dbname);
   const collection= db.collection("student");
   const result1= await collection.find().toArray();
//    console.log(result1)
}
dbconnection();

import express from "express";
const app=express();
app.set('view engine',"ejs")
app.use(express.urlencoded({extended:true}))


// get api
app.get("/ui",async(req,res)=>{
  await client.connect();
  const db=client.db(dbname);
  const collection=db.collection("student");
  const result =await collection.find().toArray();
  // console.log(result)
  res.render('Home',{data:result})
})

// post api
app.post("/add",async(req,res)=>{
    // console.log(req.body)
  await client.connect();
  const db=client.db(dbname);
  const collection=db.collection("student");
  const result =await collection.insertOne(req.body);
  res.redirect("/ui")
})


// delete api 
app.get("/ui/delete/:id",async(req,res)=>{
  const id=req.params.id;
  console.log(id)
  await client.connect();
  const db=client.db(dbname);
  const collection=db.collection("student");
  const result =await collection.deleteOne({_id:new ObjectId(id)});
  res.redirect("/ui")
  if(result){
  }
  res.send("not deleted")
})

// populate data api
app.get("/ui/update/:id",async(req,res)=>{
  const id=req.params.id;
  await client.connect();
 const db=client.db(dbname);
 const collection=db.collection("student");
 const result=await collection.findOne({_id: new ObjectId(id)})
 console.log(result)
  res.render("update",{data:result})
})

// delete api
app.post("/ui/update/:id",async(req,res)=>{
  const id=req.params.id;
  await client.connect();
  const db=client.db(dbname);
  const collection=db.collection("student");
  const result =await collection.updateOne({_id:new ObjectId(id)},{
    $set:{
      name:req.body.name,
      age:req.body.age,
    },
  });
  if(result){
    res.redirect("/ui")
    // res.send("update")
  }
})

 app.listen(3100)