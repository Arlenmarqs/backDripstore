import express from "express"
import * as statusController from "../controller/statusController.js"

const router = express.Router()

router.get("/",statusController.index)
router.get("/:id",statusController.show)
router.post('/', statusController.create);
router.put('/:id', statusController.update);
router.delete('/:id', statusController.remove);

export default router