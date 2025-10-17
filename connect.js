const mongoose = require('mongoose');

async function connectDb(){
    try{
    await mongoose.connect(`mongodb+srv://shivam_yadav:shivam%40123@db.gdmrq4h.mongodb.net/dbone`);
    console.log('db connected');
    }catch(err){
        console.log(`mongodb connection error:${err}`);
    }
}

module.exports=connectDb;