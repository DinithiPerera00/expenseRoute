import React, { useState } from 'react';
import axios from 'axios';

const CategoryForm = () => {
  const [category, setCategory] = useState({ name: '', id: '', message: '' });

  const handleChange = (e) => {
    setCategory({ ...category, [e.target.name]: e.target.value });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/categories', category);
      alert('Category added!');
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" onChange={handleChange} />
      <input name="id" type="number" placeholder="ID" onChange={handleChange} />
      <input name="message" placeholder="Message" onChange={handleChange} />
      <button type="submit">Add Category</button>
    </form>
  );
}

export default CategoryForm;
