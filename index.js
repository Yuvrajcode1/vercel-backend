
import express from "express";
import {MongoClient, ObjectId} from "mongodb";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

// mongodb+srv://yuvrajsingh:<db_password>@cluster0.jiige8f.mongodb.net/?appName=Cluster0
// const uri = "mongodb://localhost:27017"
// const uri = "mongodb+srv://yuvrajsingh:yuvraj123@cluster0.jiige8f.mongodb.net/?appName=Cluster0"
const uri = process.env.MONGO_URI;
const dbName = "college";
const client = new MongoClient(uri);

const app=express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}))

app.get("/",(req,res)=>{
  res.send("You are on Home page")
})


app.get("/ui", async (req, res) => {
  try {
    await client.connect();

    const db = client.db("college");
    const result = await db.collection("student").find().toArray();

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: err.message
    });
  }
});

// app.get("/ui",async(req,res)=>{
//   await client.connect();
//   const db=client.db(dbName);
//   const collection=db.collection("student");
//   const result=await collection.find().toArray();
//   res.send(result)
// })

app.post("/addData",async(req,res)=>{
  await client.connect();
  const db=client.db(dbName);
  const collection=db.collection("student")
  const result=await collection.insertOne(req.body);
  if(result){
    res.send("data added sucessfuly")
  }
  else{
    res.send("data not added")
  }
})

app.delete("/delete/:id",async(req,res)=>{
  const id=req.params.id;
  await client.connect();
  const db=client.db(dbName);
  const collection=db.collection("student");
  const result=await collection.deleteOne({_id:new ObjectId(id)});
  if(result){
    res.send("data deleted successfully")
  }
  else{
    res.send("data not deleted")
  }
})

// update through id
app.get("/ui/:id",async(req,res)=>{
  await client.connect();
  const db=client.db(dbName);
  const collection=db.collection("student");
  const result=await collection.findOne({_id:new ObjectId(req.params.id)})
  res.send(result)
})
//  end

app.put("/update",async(req,res)=>{
await client.connect();
  const db=client.db(dbName);
  const collection=db.collection("student");
  const {_id,...fields}=req.body;
  const update={$set:fields};
  const result=await collection.updateOne({_id:new ObjectId(_id)},update);
  if(result){
    res.send("data updated successfully")
  }
  else{
    res.send("data not updated")
  }
})

const PORT = process.env.PORT || 5100;

if (process.env.VERCEL !== "1") {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

export default app;

  