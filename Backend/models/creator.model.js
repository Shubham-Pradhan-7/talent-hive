const mongoose = require("mongoose")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")

const creatorSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        minLength:[3,"name is required and must be at least of 3 charecters"]
    },
    email:{
        type:String,
        required:true,
        minLength:[5,"email is required and must be at least of 5 charecters"]
    }
    ,
    password:{
        type:String,
        required:true,
        minLength:[6,"password is required and must be at least of 6 charecters"]
    },
})

creatorSchema.methods.genarateAuthToken = function (){
    const token = jwt.sign({_id:this._id},process.env.JWT_SECRET);
    return token;
}

creatorSchema.methods.hashPassword = async function (password) {
    const salt = await bcrypt.genSalt(10);
    return await bcrypt.hash(password,salt);
}

creatorSchema.methods.compareHashPassword = async function (password) {
    return await bcrypt.compare(password,this.password);
}

const creatorModel = mongoose.Model('creator',creatorSchema);
module.exports = creatorModel;