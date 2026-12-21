const mongoose=require('mongoose')





const DbConnection=async()=>{
    try {
        const conn=await mongoose.connect(process.env.MONGO_URL)
        if (conn) {
            console.log("Database connected successfully")
        } else {
            console.log("failed to connect")
        }
    } catch (error) {
        console.log(error.message)
    }
}
module.exports=DbConnection