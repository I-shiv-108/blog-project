const mongoose = require('mongoose');


const blogSchema = new mongoose.Schema({
    username:{
      type:String,
      require:true
    },
    content:{
        type:String,
        require: true
    },
    category:{
        type:String,
        require:true
    },
    title:{
        type:String,
        require:true
    }
})

const Blog = mongoose.model('Blog',blogSchema);

module.exports=Blog;