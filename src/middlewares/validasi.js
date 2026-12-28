import { resError } from "../utils/response.js";
import jurusanData from "../models/jurusan.js";
import santriData from "../models/santri.js";
import { idGenerate, findIndex } from "../controllers/helper.js";

const checkInputSantri = (req, res, next) => {
  const { nama, jurusan_id, alamat } = req.body;

  if (!nama || typeof nama !== "string") {
    return resError(res, 400, "Maaf, Field Nama Tidak Valid");
  }

  if (!jurusan_id || typeof jurusan_id !== "number") {
    return resError(res, 400, "Maaf, Field Jurusan_id Tidak Valid");
  }

  if (!alamat) {
    return resError(res, 400, "Maaf, Field Alamat Tidak Valid");
  }

  next();
};

const checkId = (req, res, next) => {
  const id = Number(req.params.id);

  const foundUser = santriData.find((e) => e.id === id);
  if (!foundUser) {
    return resError(res, 404, "Data Santri Tidak Ditemukan");
  }

  next();
};

const checkIndexSantri = (req, res, next) => {
  const id = Number(req.params.id);
  const findUser = santriData.findIndex((e) => e.id === id);
  if (findUser === -1) {
    return resError(res, 404, "Data santri Tidak Ditemukan");
  }

  // untuk mengirim hasil findUser ke controller
  req.santriIndex = findUser;
  next();
};

// validasi jrusan
const checkJurusanId = (req, res, next) => {
  const { jurusan_id } = req.body;

  const cocok = jurusanData.find((e) => e.id === jurusan_id);

  if (!cocok) {
    return resError(res, 400, "Jurusan_id Tidak Ditemukan");
  }

  next();
};

const checkJurusanInput = (req, res, next) => {
  const { kode, nama_jurusan } = req.body;

  if (!kode || typeof kode !== "string") {
    return resError(res, 400, "Maaf, Kode Tidak Valid");
  }

  if (kode.length > 4) {
    return resError(res, 400, "Maaf, Kode Tidak Boleh Lebih Dari 4 Huruf");
  }

  if (!nama_jurusan || typeof nama_jurusan !== "string") {
    return resError(res, 400, "Maaf, Nama Jurusan Tidak Valid");
  }

  next();
};

const checkIndexJurusan = (req, res, next) => {
  const id = Number(req.params.id);
  const index = findIndex(jurusanData, id);
  if (index === -1) {
    return resError(res, 404, "Data Jurusan Tidak Ditemukan");
  }
  req.indexJurusan = index;
  next();
};

export {
  checkInputSantri,
  checkJurusanId,
  checkId,
  checkIndexSantri,
  checkJurusanInput,
  checkIndexJurusan,
};
