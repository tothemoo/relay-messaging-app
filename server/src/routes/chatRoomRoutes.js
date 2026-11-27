const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  createChatRoom,
  getMyChatRooms,
  joinChatRooms,
  getRoomMembers,
  getAvailableRooms
} = require("../controllers/chatRoomController");

router.post("/", protect, createChatRoom);
router.get("/", protect, getMyChatRooms);
router.post("/:roomId/join", protect, joinChatRooms)
router.get("/:roomId/members", protect, getRoomMembers)
router.get("/available", protect, getAvailableRooms);

module.exports = router;