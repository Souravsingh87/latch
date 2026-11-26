import mongoos from "mongoose"//that allows us to connect to the database

import {ENV} from "./env.js"
export const connectDB = async()=> {
    try{
       const conn = await mongoos.connect(ENV.DB_URL) 
       console.log("connected to the database sucessfully:",conn.connection.host)
    } catch(error){
console.error("❌error while connecting to the mongoDB:",error )
process.exit(1)// 0 means sucess
    }
};
    
