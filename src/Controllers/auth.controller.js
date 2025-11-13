
import User from "../Models/user.model.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const register = async (req, res) =>{
   const {user, password, role} = req.body;
   if(!user || !password || !role) {
     return res.json({
        msg:"user, password and role are required"
     })
   }

   const userExists = await User.findOne({user});
   if(userExists){
    return res.json({
        msg:"user already exists"
    })
   }

   const hashedPassword = await bcrypt.hash(password, 10);
   const newUser = await User.create({
    user,
    password:hashedPassword,
    role
   });

   return res.json({
    msg:"user created successfully",
    status:200,
    success:true,
    data:{
        user: newUser.user,
        role: newUser.role
    } 
   })

}


const login =async (req, res) =>{

    const {user, password } = req.body;
    if(!user || !password) {
      return res.json({
         msg:"user and password are required"
      })
    }

    const userExist = await User.findOne({user});
    if(!userExist){
     return res.json({
         msg:"user does not exist"
     })
    }

    const isMatch = await bcrypt.compare(password, userExist.password);
    if(!isMatch){
         return res.json({
            msg:"Incorrect Password",
            status:400,
            success: false,
         })
    }

    const token = jwt.sign({
          id: userExist._id,
          role: userExist.role,   
    }, process.env.JWT_SECRET, {expiresIn:"10min"});

    return res.json({
        msg:"Login successful",
        status:200,
        success:true,
        data:{
            user: userExist.user,
            role: userExist.role
        },
        token
    });
}

export default {register, login} ;