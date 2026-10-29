import { Router } from "express";
import { createGroup, deleteGroup, getAllGroups, updateGroup } from "../controllers/group.controller.js";

const router = Router();

router.get('/', getAllGroups);
router.post('/', createGroup);
router.put('/:id', updateGroup);
router.delete('/:id', deleteGroup);

export default router;