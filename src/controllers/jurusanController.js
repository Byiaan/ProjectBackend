// ini isinya fungsi untuk mengelola model jurusan
import jurusanData from "../models/jurusan.js";
import { resSuccess, resError } from "../utils/response.js";
import { idGenerate, findIndex } from "./helper.js";

// function tampil data
const getJurusan = (req, res) => {
  return resSuccess(res, 200, "Data Jurusan", jurusanData);
};

const addJurusan = (req, res) => {
  const { kode, nama_jurusan } = req.body;

  const newData = {
    id: idGenerate(jurusanData),
    kode,
    nama_jurusan,
  };

  jurusanData.push(newData);
  return resSuccess(res, 200, "Data Jurusan Berhasil Ditambahkan");
};

const deleteJurusan = (req, res) => {
  const id = Number(req.params.id);
  const index = findIndex(jurusanData, id);

  jurusanData.splice(index, 1);
  return resSuccess(res, 200, "Data Jurusan Berhasil Dihapus", jurusanData);
};

const updateJurusan = (req, res) => {
  const { kode, nama_jurusan } = req.body;

  const indexJurusan = req.indexJurusan;

  const newData = {
    id: jurusanData[indexJurusan].id,
    kode,
    nama_jurusan,
  };

  jurusanData[indexJurusan] = newData;
  return resSuccess(res,200,"Data Jurusan Berhasil Di Ubah",newData)
};

export { getJurusan, addJurusan, deleteJurusan , updateJurusan};
