const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    id:{
        type:Number,
        required:true,
    },

    message:{
        type:String,
        required:true
    },
});
const category = mongoose.model('category', categorySchema);

