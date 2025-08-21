const express = require('express');
const router = express.Router();
const {createExpense, getAllExpense, deleteExpenseID,updateExpenseByAmount,updateExpenseByNote } = require('../controllers/expense');

router.post('/', createExpense);
router.get('/', getAllExpense);
router.delete('/:ID', deleteExpenseID);
router.put('/:ID/amount', updateExpenseByAmount);
router.put('/:ID/note', updateExpenseByNote);

module.exports = router;