import { Router } from "express";
import { createIndividual, deleteIndividual, getAllIndividuals, updateIndividual } from "../controllers/individual.controller.js";

const router = Router();

router.get('/', getAllIndividuals);
router.post('/', createIndividual);
router.put('/:id', updateIndividual);
router.delete('/:id', deleteIndividual);

export default router;