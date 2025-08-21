const express = require('express');
const router = express.Router();
const {createCategotry} = require('../controllers/categoryController');

router.post('/', createCategory);

module.exports = router;