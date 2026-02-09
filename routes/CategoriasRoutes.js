import express from 'express';
import CategoriasController from '../controllers/CategoriasControllers.js'

const router = express.Router();
console.log("ESTOU AQUI")
router.get("/", CategoriasController.index)
router.post("/", CategoriasController.store)
router.put("/:id", CategoriasController.update)
router.delete("/:id", CategoriasController.destroy)

export default router;