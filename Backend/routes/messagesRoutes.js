const express=require('express');
const { getMessages, createMessage,  } = require('../controllers/messageController');
const authentication = require('../middlewares/authMiddleware');
const router=express.Router();

router.get('/get/:conversationId',authentication,getMessages);
router.post('/send',authentication,createMessage);


module.exports=router;