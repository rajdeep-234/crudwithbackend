const mongoose=require('mongoose')
const Schema=mongoose.Schema

const StudentSchema=new Schema({
    name:{
        type:String,
        required:true
    },
    city:{
        type:String,
        required:true
    },
    isDeleted:{
        type:Boolean,
        default:false
    },
    deletedAt:{
        type:Date,
        default:null
    }
},{
    timestamps:true
})
const StudentModel=mongoose.model('student',StudentSchema)
module.exports=StudentModel
