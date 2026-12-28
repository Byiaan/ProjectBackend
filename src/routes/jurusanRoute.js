import express from "express";
import {
  getJurusan,
  addJurusan,
  deleteJurusan,
  updateJurusan,
} from "../controllers/jurusanController.js";
import {
  checkJurusanInput as checkInput,
  checkId,
  checkIndexJurusan as checkIndex
} from "../middlewares/validasi.js";
const router = express.Router();

router.get("/", getJurusan);
router.post("/add", checkInput, addJurusan);
router.delete("/delete/:id", checkId, deleteJurusan);
router.put("/update/:id",checkIndex,updateJurusan)

export default router
