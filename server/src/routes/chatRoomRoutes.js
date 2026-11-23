const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  createChatRoom,
  getMyChatRooms
} = require("../controllers/chatRoomController");

router.post("/", protect, createChatRoom);
router.get("/", protect, getMyChatRooms);

module.exports = router;