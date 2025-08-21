const category = require('../model/category');

//create category 
const createCategory = async (req, res) => {
    const { name, id, message } = req.body;
    try {
        const newCategory = new category({ name, id, message });
        await newCategory.save();
        res.status(201).json({ message: 'Category created successfully', category: newCategory });
    } catch (error) {
        res.status(500).json({ message: 'Error creating category', error });
    }
}

module.exports = {createCategory};
