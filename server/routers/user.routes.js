const express = require('express')
const router = express.Router()

const {signup,login} = require('../cotrollers/auth.controller.js')

router.post('/register' , signup)
router.post('/login' , login)


module.exports = router