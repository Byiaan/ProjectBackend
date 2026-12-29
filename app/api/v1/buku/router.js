import express from "express";
import { getAll, getPeminjaman, pinjamBuku, ringkasan } from "./controller.js";
import { validasiIdParam, cekBuku, validasiPinjam } from "./crudMiddleware.js";

const router = express.Router();

router.get("/", getAll);
router.get("/peminjaman", getPeminjaman);
router.post(
  "/:id/pinjam",
  validasiIdParam,
  cekBuku,
  validasiPinjam,
  pinjamBuku,
);
router.get("/ringkasan",ringkasan)

export default router;
