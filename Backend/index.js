import "dotenv/config";
import { app } from "./app.js";
import connectDB from "./src/db/db.js"

const PORT = process.env.PORT || 4000

connectDB()
.then(()=>{
    app.listen(PORT || 4000,()=>{
        console.log(`server is runing at port ${process.env.PORT}`)
    })
    app.on("error",(error)=>{
        console.log("Error", error)
        throw error
    })
})
.catch((err)=>{
    console.log("mongoDB connection feiled error!", err)
})