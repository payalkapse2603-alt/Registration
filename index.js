const express = require('express')
const mongoose = require('mongoose')
const bodyParser = require('body-parser')
const path = require('path')
const User  = require('./models/User');

const app = express()
const PORT = 5000;

//Connect to mongodb
mongoose.connect('mongodb://127.0.0.1:27017/registrationDB')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

  //Middleware
  app.use(bodyParser.urlencoded({extended: true}));
  app.set('view engine', 'ejs');
  app.set('views', path.join(__dirname, 'views'));
  //app.use(express.static(path.join(__dirname, 'public')));

  //Routes 
  app.get('/register', (req, res) => {
    res.render('register')

  });

  app.post('/register', async (req,res) => {
    const { name, email, password } = req.body;
    try {
        const newUser = new User({ name, email, password});
        await newUser.save();
        res.send("Registration successfull");
    } catch(error) {
        console.log('error during regostration :', error);
        res.status(500).send("An error occurred during registration");
        }
    }
  );

  app.listen(PORT, () => {
    console.log(`server is running on http://localhost:${PORT}`);

  });




