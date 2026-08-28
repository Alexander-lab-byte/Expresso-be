const express = require('express');
const mongoose = require('mongoose');


const User = require('./models/user.scheme')
const Class = require('./models/class.schema')
const {compare, hash} = require('bcrypt')
const app = express();
const bcrypt = require('bcrypt')
app.use(express.json());
const port = 8080

const connectDB = async () => {
    try {
        await mongoose.connect('mongodb+srv://anarb733_db_user:qLDMvhvl83lmhp1k@americano.jpcrbjo.mongodb.net/');
        console.log('MongoDB Connected...')
    } catch (error) {
        console.log(error)
    }
}

connectDB()

app.get('/', async (req, res) => {
  const users = await User.find({}).populate('classId')
    res.send(users)
})

app.post('/user', async (req, res) => {
    console.log(req)
  const body = req.body
  const hashedPass = await hash(req.body.password, 5)
  try {
    const response = await User.create({
      name: body.name,
      email: body.email,
      password: hashedPass,
      createdAt: body.createdAt ,
      classId: body.classId
    })
    res.json(response).status(200)
  } catch (error) {
    res.json(error)
  }
})
app.post('/login', async (req, res) => {
    console.log(req)
  const body = req.body
  const response = await User.findOne({
    username: body.username
  })
  console.log(body.password)
  console.log(response.password)
  const backPass = await bcrypt.compare(body.password, response.password)
  if(backPass){
    res.json({message:"goodjob"}).status(200)
  }
  else {
    res.json({message: "login failed"}).status(200)
  }
})
app.get('/user/:userId', async (req, res) => {
  const userId =req.params.userId
  try{
    const user = await User.findById
    res.json(user)
  }catch(error){
    res.json(error)
  }
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
});
app.post('/class' , async(req, res) => {
    const body = req.body
    console.log(body, "class body")
    const response = await Class.create({
        name: body.name,
        roomNumber: body.roomNumber
    })
    res.json(response).status(200)
})
