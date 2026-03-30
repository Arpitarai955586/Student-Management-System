const express=require('express')
const router=express.Router();

const {createStudent, getStudent, updateStudent, deletestudent}=require('../controller/studentController')

router.post('/',createStudent)
router.get('/',getStudent)
router.put('/:id',updateStudent)
router.delete('/:id',deletestudent)

module.exports=router;