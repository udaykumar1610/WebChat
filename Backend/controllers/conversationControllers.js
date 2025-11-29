const { Conversation, User, Message } = require("../models");
const { Op } = require("sequelize");

const createConversation = async (req, res) => {
  try {
    const { user1_id, user2_id } = req.body;
    if (!user1_id || !user2_id) {
      return res.status(400).json({ success: false, message: "User IDs required" });
    }

    const [conversation] = await Conversation.findOrCreate({
      where: {
        [Op.or]: [
          { user1_id, user2_id },
          { user1_id: user2_id, user2_id: user1_id },
        ],
      },
      defaults: { user1_id, user2_id },
    });

    return res.status(201).json({ success: true, conversation });
  } catch (err) {
    console.error("createConversation error:", err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

const getConversations = async (req, res) => {
  try {
    const { userId } = req.params;
    const conversations = await Conversation.findAll({
      where: { [Op.or]: [{ user1_id: userId }, { user2_id: userId }] },
      include: [
        { model: User, as: "User1", attributes: ["id", "name"] },
        { model: User, as: "User2", attributes: ["id", "name"] },
        { model: Message },
      ],
    });

    return res.json({ success: true, conversations });
  } catch (err) {
    console.error("getConversations error:", err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { createConversation, getConversations };





// const sequelize = require("../config/db");
// const ConversationModel = require("../models/conversationModel");
// const MessageModel = require("../models/MessageModel");
// const User = require("../models/userModel");


// const creataConversation=async(req,res)=>{
//     const transaction=await sequelize.transaction();
//     try{
//         const {user1_id,user2_id}=req.body;
//         if(!user1_id || !user2_id){
//             await transaction.rollback();
//             return res.status(400).json({success:false,message:"user id are required"});

//         }

//         let conversation=await ConversationModel.create({
//             where:{
//                 user1_id,user2_id
//             }
//         });
//         if(!conversation){
//             conversation=await ConversationModel.create({user1_id,user2_id});
//         }
//         await transaction.commit();
//         return res.status(201).json({success:true,message:"conversation Created successfully"});


//     }catch(error){
//         console.error("error while createConversation",error);
//         await transaction.rollback();
//         return res.status(500).json({success:false,message:"Internal server error",error:error.message})

//     }
// }

// const getConversation=async(req,res)=>{
//     const transaction=await transaction.rollback()
//     try{
//         const userId=req.params.userId
//         if(userId){
//             await transaction.rollback();
//             return res.status(400).json({success:false,message:"user id is undefined"})
//         }
//         const conversation=await ConversationModel.findAll({
//             where:{
//                 [sequelize.Op.or]:[{user1_id:userId},{user2_id:userId}],transaction
//             },
//             include:[
//                 {model:User,as:"User1"},
//                 {model:User,as:'User2'},
//                 {model:MessageModel}
//             ]
//         });
//         if(!conversation){
//             await transaction.rollback();
//             return res.status(404).json({success:false,message:"Data with user id not found"});
//         }

//         await transaction.commit();
//         return res.status(200).json({success:true,message:"Data reterived successfully"});
//     }
//     catch(error){
//         console.error("error while fetching error",error.message);
//         await transaction.rollback();
//         return res.status(500).json({success:false,message:"Internal servre error",error:error.message})
//     }
// }



// module.exports={creataConversation,getConversation};