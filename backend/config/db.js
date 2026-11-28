
const mongoose = require('mongoose')

  const connexion=async()=>{
try {
 const conn=  await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected!');
    console.log('Database name:', conn.connection.name);
    console.log('Host:', conn.connection.host);
} catch (error) {
    console.log("error",error)
}
 
  

  }
module.exports = connexion
