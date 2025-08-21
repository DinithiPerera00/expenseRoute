const mongoose = require('mongoose');

const expenseSchema = new mongoose.Schema({
    ID :{
        type:Number,
        require:true,
    },
    note: {
        type: String,
        required: true,
    },
    amount: {
        type: Number,
        required: true,
    },
    date: {
        type: Date,
    },

    category: {
        type:String,
        required: true,

    },

    createdAt:{
        type:Date,
    },

    updatedAt : {
        type:Date,
    }

});

const Expense = mongoose.model('Expense', expenseSchema);

