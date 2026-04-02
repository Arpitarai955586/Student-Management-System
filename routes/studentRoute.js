const express=require('express')
const router=express.Router();
const auth =require('../utils/jwt')
const checkAdmin=require('../utils/role')

const {createStudent, getStudent, updateStudent, deletestudent}=require('../controller/studentController')

router.post('/', auth,checkAdmin,createStudent)
router.get('/', auth,getStudent)
router.put('/:id', auth ,checkAdmin,updateStudent)
router.delete('/:id' ,auth ,checkAdmin,deletestudent)

module.exports=router;