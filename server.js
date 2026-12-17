const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require("dotenv").config();
const app = express();
app.use(cors());
app.use(express.json()); 
const PORT = process.env.PORT || 5000;
app.get('/', (req, res) => {
  res.json([
 {
      orderID: "01234",
      orderLoc: "sankari",
      orderPosition: "confirmed",
      orderPay: "online",
      orderContact: "9087654231",
      orderImage:"https://fakestoreapi.com"
    },
    {
      orderID: "12345",
      orderLoc: "salem",
      orderPosition: "delivered",
      orderPay: "COD",
      orderContact: "934556788"
    },
    {
      orderID: "23456",
      orderLoc: "Rasipuram",
      orderPosition: "out of delivery",
      orderPay: "online",
      orderContact: "9085566345"
    },
    {
      orderID: "23459",
      orderLoc: "Mettur",
      orderPosition: "not ordered",
      orderPay: "COD",
      orderContact: "934567890"
    }
  ])
});
//const Item=mongoose.model("Item",userschema,Test)
app.post('/add',async(req,res)=>{
  console.log(req.body)
  const user = await Item.create(req.body)
})
app.get('add/:id',async(req,res)=>{
  const users=await ListItem.findOne({stud_id:req.params.id})
  res.send(users)
})
app.post('/addUser', (req, res) => {
  console.log(req.body);
  res.status(200).json({ message: "Data received", data: req.body });
});
mongoose.connect(process.env.MONGO_URI) 
  .then(() => console.log("MongoDB connected"))
app.listen(PORT, () => {
  console.log(`APP IS WORKING on http://localhost:${PORT}`); 
});


