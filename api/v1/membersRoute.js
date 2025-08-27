import express from "express";
import { getMembers, createMember, deleteMember, updateMember} from "./controllers/membersController.js";
const router = express.Router();


// Route to handle GET requests to read posts
router.get("/members", getMembers);

// Route to handle POST requests to create a new post
router.post("/members", createMember);

router.delete("/members/:id", deleteMember);

// Route to handle PUT requests to update a member
router.put("/members/:id", updateMember);

export default router;