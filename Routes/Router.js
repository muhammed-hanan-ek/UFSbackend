const express= require('express')
const { addTaskController, getTasks } = require('../Controller/controller')


const router=new express.Router()

router.post('/addTasks',addTaskController)
router.post('/onloadTask',getTasks)

module.exports=router