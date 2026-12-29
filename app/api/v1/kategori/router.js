import express from "express";
import { getkategori, addKategori, deletekategori ,updateKategori} from "./controller.js";
import { checkInput, checkKategori } from "./Middleware.js";
const router = express.Router();

router.get("/kategori", getkategori);
router.post("/kategori/add", checkInput, addKategori);
router.put("/kategori/:id/update",checkInput,checkKategori,updateKategori);
router.delete("/kategori/delete/:id",deletekategori)

export default router;
