const { timeStamp } = require("node:console");

const mongoose =require(mongoose);
const userScheme=new mongoose.Schema({
    name:String,
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    }
},{
    timestamps:true
})
module.exports=mongoose.model("user",userSchema);
