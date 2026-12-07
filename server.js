import { env } from "./config/env.js" ;
require("dotenv").config();

const app = require("./src/app");
const PORT= process.env.PORT || 3000;

const start= async()=>{
     await connectDB();

     app.listen(env.PORT,()=>{
        console.log(`servidor escuchado en http://localhost:${env.PORT}`)
     })
};
start();