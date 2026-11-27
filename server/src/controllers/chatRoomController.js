const {User, ChatRoom, RoomMember} = require("../models/associations");
const chatRoom = require("../models/ChatRoom");
const message = require("../models/Message");

const createChatRoom = async(req,res)=>{
    try{
        const{name, description} = req.body;
        if(!name || !name.trim()){
            return res.status(400).json({
                success:false,
                message:"Room name is required"
            })
        }

        const room = await ChatRoom.create({
            name: name.trim(),
            description
        });

        await RoomMember.create({
            userId: req.user.id,
            chatRoomId: room.id,
            role: "admin"
        })

        return res.status(201).json({
            success:true,
            message:"Chat room created successfully",
            room
        })
    }
    catch(error){
        console.error("Create room error:",error);

        return res.status(500).json({
            success: false,
            message: "Unable to create chat room"
        })
    }
}


const getMyChatRooms = async(req,res)=>{
  try{
    const rooms = await ChatRoom.findAll({
      include:[
        {
          model:User,
          as:"members",
          where:{
            id:req.user.id
          },
          attributes:["id"],
          through:{
            attributes:["role"]
          }
        }
      ]
    })
    return res.status(200).json({
      success:true,
      count:rooms.length,
      rooms
    })
  }

  catch(error){
    console.error("Get rooms error",error);

    return res.status(500).json({
      success:false,
      message:"Unable to fetch chat rooms"
    })
  }
}

const joinChatRooms = async(req,res)=>{
  try{
    const {roomId} = req.params;
    const userId = req.user.id;

    const room = await ChatRoom.findByPk(roomId)

    if(!room){
      return res.status(404).json({
        success:false,
        message:"Chat room not found"
      })
    }

    const existingMember = await RoomMember.findOne({
      where:{
        userId: userId,
        chatRoomId: roomId
      }
    })

    if(existingMember){
      return res.status(409).json({
        success:false,
        message:"You are already a memeber of this room"
      })
    }

    const membership = await RoomMember.create({
      userId:userId,
      chatRoomId: roomId,
      role:"member"
    })

    return res.status(201).json({
      success:true,
      message:"Chat room joined successfully",
      membership
    })
  }

  catch(error){
    if(error.name === "SequelizeUniqueConstraintError"){
      console.log("Get err", error)

      return res.status(409).json({
        success:false,
        message:"youre already a memeber of this room"
      })
    }
    console.error("Join room error", error)

    return res.status(500).json({
      success:false,
      message:"Unable to join chat room"
    })
  }
}

const getRoomMembers = async(req,res)=>{
  try{
    const {roomId} = req.params;
    const userId=req.user.id

    const room = await ChatRoom.findByPk(roomId)

    if(!room){
      return res.status(404).json({
        success:false,
        message:"Chat room not found"
      })
    }
    const membership = await RoomMember.findOne({
      where:{
        userId:userId,
        chatRoomId:roomId
      }
    })

    if(!membership){
      return res.status(403).json({
        success:false,
        message:"You are not a member of this room"
      })
    }

    const members = await room.getMembers({
      attributes:["id","username"],
      joinTableAttributes:["role"]
    })

    return res.status(200).json({
      success:true,
      count:members.length,
      members
    })
  }

  catch(error){
    console.error("Get room members error:",error)

    return res.status(500).json({
      success:false,
      message:"Unable to fetch room members"
    })
  }

}

const getAvailableRooms = async(req,res)=>{
  try{
    const userId = req.user.id;
    const rooms = await ChatRoom.findAll();

    const memberships = await RoomMember.findAll({
      where:{
        userId:userId
      },
      attributes:['chatRoomId']
    })

    const joinedRoomIds = memberships.map(
      (membership)=> membership.chatRoomId
    );

     const availableRooms = rooms.map((room) => ({
            ...room.toJSON(),
            isJoined: joinedRoomIds.includes(room.id)
        }));

    return res.status(200).json({
      success:true,
      count:availableRooms.length,
      rooms:availableRooms
    })
  }

  catch(error){
    console.error("Get available rooms error:", error);

    return res.status(500).json({
      success:false,
      message:"Unable to fetch available rooms"
    })
  }
}


module.exports = {createChatRoom, getMyChatRooms, joinChatRooms, getRoomMembers, getAvailableRooms}