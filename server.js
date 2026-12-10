
require("dotenv").config();
import app from "./app.js";
import connectDB from "./config/db.js";

const PORT=process.env.PORT || 3000;

const start= async()=>{
     await connectDB();

     app.listen(process.env.PORT,()=>{
        console.log(`servidor escuchado en http://localhost:${PORT}`)
     })
};
start();