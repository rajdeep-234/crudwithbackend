const express=require('express');
const studentController = require('../controller/studentcontroller');
const Router=express.Router()





// Router.get('/',studentController.getStudent);
// Router.get('/about',studentController.getAbout);
// Router.get('/product',studentController.getProduct)

Router.post('/create/student',studentController.createStudent)
Router.get('/students',studentController.getStudent)
Router.get('/student/:id',studentController.getSingleData)
Router.put('/student/update/:id',studentController.updateStudent)
Router.delete('/student/delete/:id',studentController.deleteStudent)
Router.delete('/student/softdelete/:id',studentController.softDeleteByID)

module.exports=Router