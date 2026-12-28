import express from "express";
import {
  getSantri,
  getSantri2,
  addSantri,
  deleteSantri,
  searchSantri,
  searchSantri2,
  updateSantri,
} from "../controllers/santriController.js";
import {
  checkInputSantri,
  checkJurusanId,
  checkId,
  checkIndexSantri,
} from "../middlewares/validasi.js";
const router = express.Router();

// router.get("/", getSantri);
router.get("", searchSantri2,);
router.get("/search", searchSantri);
router.post("/add", checkInputSantri, checkJurusanId, addSantri);
router.delete("/delete/:id", checkId, deleteSantri);
router.put("/update/:id", checkInputSantri, checkIndexSantri, updateSantri);
router.get("/challenge", getSantri2);

export default router;
