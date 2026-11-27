
const mongoose = require('mongoose')

import mongoose from 'mongoose'
  const connexion=async()=>{

  await mongoose.connect(process.env.MONGO_URI).then(()=>{console.log("mongoose connect")}).catch((error)=>{
    console.log("error",error)
  
})
  }
module.exports = connexion
