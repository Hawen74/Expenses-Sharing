import { Router } from "express";
import { createGroup, deleteGroup, getAllGroups, getGroupById, updateGroup } from "../controllers/group.controller.js";

const router = Router();

router.get('/', getAllGroups);
router.get('/:id', getGroupById)
router.post('/create', createGroup);
router.put('/update/:id', updateGroup);
router.delete('/:id', deleteGroup);

export default router;