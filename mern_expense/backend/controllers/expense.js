const expense = require('../model/expense');


//creat expenses
const createExpense = async (req, res) => {
  const {ID,note,amount,date,category} = req.body;
  try {
    const newExpense = new expense({note,amount,date,category});
    await newExpense.save();
    res.status(201).json(newExpense);
  } catch (error) {
    res.status(500).json({ message: "Error creating expense", error });
  }
}

//get all expenses 
const getAllExpense = async (req, res) => {
  try {
    const expenses = await expense.find();
    res.status(200).json(expenses);
  } catch (error) {
    res.status(500).json({ message: "Error fetching expenses", error });
  }
}

//delete expense by id
const deleteExpenseID = async(req,res) =>{
const { ID } = req.params;
try {
  const deletedExpense = await expense.findByIdAndDelete(ID);
  if (!deletedExpense) {
    return res.status(404).json({ message: "Expense not found" });
  }
  res.status(200).json({ message: "Expense deleted successfully" });
} catch (error) {
  res.status(500).json({ message: "Error deleting expense", error });
}
}


//update expense by note
const updateExpenseByNote = async(req,res) =>{
    const { ID } = req.params;
    const { note } = req.body;
    try {
        const updatedExpense = await expense.findByIdAndUpdate(ID, { note }, { new: true });
        if (!updatedExpense) {
            return res.status(404).json({ message: "Expense not found" });
        }
        res.status(200).json(updatedExpense);
    } catch (error) {
        res.status(500).json({ message: "Error updating expense", error });
    }
}

//update expense by amount
const updateExpenseByAmount = async(req,res) =>{
    const { ID } = req.params;
    const { amount } = req.body;
    try {
        const updatedExpense = await expense.findByIdAndUpdate(ID, { amount }, { new: true });
        if (!updatedExpense) {
            return res.status(404).json({ message: "Expense not found" });
        }
        res.status(200).json(updatedExpense);
    } catch (error) {
        res.status(500).json({ message: "Error updating expense", error });
    }
}
module.exports = {
    createExpense,
    getAllExpense,
    deleteExpenseID,
    updateExpenseByNote,
    updateExpenseByAmount
};