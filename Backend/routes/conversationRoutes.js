const express=require('express');
const authentication = require('../middlewares/authMiddleware');
const { createConversation, getConversations } = require('../controllers/conversationControllers');
const router=express.Router();



router.post('/send',authentication,createConversation);
router.get('/get/:userId',authentication,getConversations);

module.exports=router;