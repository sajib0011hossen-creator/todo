const express = require("express")
const router = express.Router()
const Todo = require('../Models/Todo')
const { createTodo ,editTodo } = require("../cotrollers/Todo.Controllers")
const authMiddleware = require("../middleware/auth.middlewere")

router.get("/" , async(req , res) =>{
    const todos = await Todo.find()
    res.json(todos);
    
})



 router.post('/' , authMiddleware,createTodo)
router.put("/:id" , authMiddleware,editTodo)
router.delete("/:id" ,authMiddleware, async(req , res) =>{
    await Todo.findByIdAndDelete(req.params.id)
    res.json({message : "Delete"})
})


module.exports = router