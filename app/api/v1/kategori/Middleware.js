import { errorpayload ,suksesPayload} from "../../utils/payload.js";
import { kategoriData } from "./model.js";

function findIndex(target, targetId) {
  const index = target.findIndex((e) => e.id === targetId);
  return index;
}

const checkInput = (req, res, next) => {
  const { nama, deskripsi } = req.body;

  if (!nama || typeof nama !== "string") {
    return resError(res, 400, "Maaf, Field Nama Tidak Valid");
  }

  if (!deskripsi || typeof deskripsi !== "string") {
    return resError(res, 400, "Maaf, Field deskripsi Tidak Valid");
  }

  next();
};

const checkKategori = (req, res, next) => {
  const id = Number(req.params.id);
  const findKategori = findIndex(kategoriData, id);

  if (findKategori === -1) {
    return errorpayload(res, 400, "Kategori Tidak Ditemukan");
  }

  req.findKategori = findKategori;
  next();
};

export { checkInput, checkKategori };
