const mongoose=require('mongoose');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');
const userschema=new mongoose.Schema({
    fullname:{
        firstname:{
            type:String,
        required:true,
        minlength:[3,'first name must be at least 3 characters']
        },
        lastname:
        {   
            type:String,
            required:true,
            minlength:[3,'last name must be at least 3 characters']
        }   },

        email:{
          type:String,
          required:true,
          unique:true,
          minlength:[5,'emailc must be least 5 characters long']
        },
        password:{
            type:String,
            required:true,
            minlength:[8,'password must be at least 8 characters long']
            ,
            select:false
        },


        WebSocketid:{

        }
 

})

userschema.methods.generateToken=function(){
    return jwt.sign({id:this._id},process.env.JWT_SECRET,{expiresIn:'1h'});
}   


userschema.methods.comparePassword=async function(password){
    return bcrypt.compare(password,this.password);
}   

userschema.statics.hashPassword=async function(password){
    return await bcrypt.hash(password,10);
}

const userModel=mongoose.model('user',userschema);

module.exports=userModel;