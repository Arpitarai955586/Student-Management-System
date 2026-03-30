
const express=require('express');
const { register, login } = require('../controller/UserController');
const auth=require('../utils/jwt')
const router=express.Router();

router.post('/register',register)

router.post('/login',login)

module.exports=router