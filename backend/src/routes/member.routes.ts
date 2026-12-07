import { Router } from "express";
import { createMember, deleteMember, getAllMembers, getMemberById, updateMember } from "../controllers/member.controller.js";

const router = Router();

router.get('/', getAllMembers);
router.get('/:id', getMemberById)
router.post('/create', createMember);
router.put('/update/:id', updateMember);
router.delete('/:id', deleteMember);

export default router;