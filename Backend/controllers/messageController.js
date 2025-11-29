const { Message, User } = require("../models");

const createMessage = async (req, res) => {
  try {
    const { conversation_id, sender_id, receiver_id, message } = req.body;
    if (!conversation_id || !sender_id || !receiver_id || !message) {
      return res.status(400).json({ success: false, message: "Missing fields" });
    }

    const newMessage = await Message.create({ conversation_id, sender_id, receiver_id, message });

    return res.status(201).json({ success: true, message: newMessage });
  } catch (err) {
    console.error("createMessage error:", err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

const getMessages = async (req, res) => {
  try {
    const { conversationId } = req.params;
    const messages = await Message.findAll({
      where: { conversation_id: conversationId },
      include: [
        { model: User, as: "Sender", attributes: ["id", "name"] },
        { model: User, as: "Receiver", attributes: ["id", "name"] },
      ],
      order: [["createdAt", "ASC"]],
    });

    return res.json({ success: true, messages });
  } catch (err) {
    console.error("getMessages error:", err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { createMessage, getMessages };















// const sequelize = require("../config/db");
// const MessageModel = require("../models/MessageModel");
// const User = require("../models/userModel");


// const createMessages=async(req,res)=>{
//     const transaction=await sequelize.transaction();
//     try {

//         const {conversation_id,sender_id,recevier_id,message}=req.body;
//         if(!conversation_id || !sender_id || !recevier_id || !message){
//             await transaction.rollback();
//             return res.status(400).json({success:false,message:"Mssing fields are required"});

//         }
//         const newMessage=await MessageModel.create({
//             conversation_id,sender_id,recevier_id,message
//         },transaction);

//         if(!newMessage){
//             await transaction.rollback();
//             return res.status(400).json({succes:false,message:"unable to send message"});
//         }
        
//         await transaction.commit();
//         return res.status(201).json({success:true,message:"message sended successfully"});
//     } catch (error) {
//         console.error("error while creating message",error);
//         await transaction.rollback();
//         return res.status(500).json({succes:false,message:"Internal server error",error:error.message});
//     }
// }

// const getMessages=async(req,res)=>{
//     const transaction=await sequelize.transaction();
//     try {

//         const {convsersationId}=req.params;
//         if(!convsersationId){
//             await transaction.rollback();
//             return res.status(400).json({succes:false,message:"conversation id required"});
//         }
//         const messages=await MessageModel.findAll({
//             where:{conversation_id:conversatinId},
//             include:[
//                 {model:User,as:"sender"},
//                 {model:User,as:"receiver"}
//             ],order:[["cretedAt","Asc"]],transaction
//         })

//         if(!messages){
//             await transaction.rollback()
//             return res.status(404).json({succes:false,message:"Conversation with id not found"})
//         }
//         await transaction.commit();
//         return res.status(200).json({succes:true,message:"message fetched successfully"});
//     } catch (error) {
//          console.error("error while getting message",error);
//         await transaction.rollback();
//         return res.status(500).json({succes:false,message:"Internal server error",error:error.message});
//     }
// }
// module.exports={createMessages,getMessages};