const express = require('express');

const mongoose = require('mongoose');

const app = express();



app.use(express.json());



// Connect MongoDB

mongoose.connect("mongodb+srv://rakeshselvakumar706_db_user:selva1836@cluster0.iikxfha.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")

  .then(() => console.log("MongoDB Connected"))

  .catch(err => console.log(err));



// Create User schema + model

const userSchema = new mongoose.Schema({

  name: String,

  email: String,

  password: String,
  age: Number,
  mobileNumber: String,
  role: String

});



const User = mongoose.model('User', userSchema);



// Create new user

app.post('/users', async (req, res) => {

  const { name, email, password ,age,mobileNumber,role} = req.body;



  if (!name || !email || !password|| !role) {

    return res.status(400).json({ message: 'Name, email,role and password are required' });

  }



  const newUser = new User({ name, email, password ,age,mobileNumber,role});

  await newUser.save();

  res.status(201).json(newUser);

});



// Get all users

app.get('/users', async (req, res) => {  

  const users = await User.find();

  res.json(users);

});





























// Get one user by ID

app.get('/users/:id', async (req, res) => {

  try {

    const user = await User.findById(req.params.id);

    if (!user) return res.status(404).json({ message: 'User not found' });

    res.json(user);

  } catch (err) {

    res.status(400).json({ message: 'Invalid ID' });

  }

});



app.listen(3000, () => {

  console.log('Server running on http://localhost:3000');

});

