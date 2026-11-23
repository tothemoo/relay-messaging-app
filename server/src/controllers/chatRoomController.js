const {ChatRoom, RoomMember} = require("../models/associations")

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


const getMyChatRooms = async (req, res) => {
  try {
    const rooms = await ChatRoom.findAll({
      include: [
        {
          model: RoomMember,
          where: {
            userId: req.user.id
          },
          attributes: ["role"],
          through: {
            attributes: []
          }
        }
      ]
    });

    return res.status(200).json({
      success: true,
      count: rooms.length,
      rooms
    });

  } catch (error) {
    console.error("Get rooms error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch chat rooms"
    });
  }
};


module.exports = {createChatRoom, getMyChatRooms}