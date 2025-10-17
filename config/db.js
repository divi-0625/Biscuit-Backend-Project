const mon = require("mongoose")
require('dotenv').config();

const connectDB = async()=>{

try{
await mon.connect(process.env.MONGO_URL,
{ useNewUrlParser: true, 
   useUnifiedTopology: true, 
})
console.log("DBconnected")
}
catch(e)
{
console.log(e)
}

};

module.exports=connectDB;

