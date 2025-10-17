const User = require('../models/user');

const jwt = require('jsonwebtoken');
// require('dotenv').config();


 function auth(req,res,next){
    
    let token = req.cookies.token;
    if(!token){
        res.status(404).redirect('/login');
    }else{
        console.log(process.env.SECRET_KEY);
        jwt.verify(token,process.env.SECRET_KEY,async(err,payload)=>{
            if(err){
                res.status(404).json({message:'validation error go login again'});
            }else{
                
                let userdata = await User.findOne({username:payload.username});
                if(!userdata){
                    res.status(404).json({message:'user does not exist plz signup'});
                }else{
                    req.user = userdata;
                    next();
                }
            }
        })
    }

}

module.exports=auth;