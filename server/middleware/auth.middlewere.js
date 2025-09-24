
const jwt = require('jsonwebtoken')

const authMiddleware = (req ,res ,next) =>{
    const token = req.headers['authorization']
    if(!token) return res.json({success : false , message : "token not provided"})
        try {
            const decoded = jwt.verify(token , process.env.JWT_SECRET)
            req.userId = decoded.id
            next()
        } catch (error) {
            res.json({success : false , message : 'Invalid token'})            
        }

}

module.exports =  authMiddleware