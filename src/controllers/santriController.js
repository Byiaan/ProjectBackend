import santriData from "../models/santri.js";
import jurusanData from "../models/jurusan.js";
import { resSuccess, resError } from "../utils/response.js";
import { idGenerate, findIndex } from "./helper.js";



// challenge
function newRes2(santri, jurusan) {
  const santriMap = santri.map((e) => {
    const findJurusan = jurusan.find((i) => {
      // return nya punya find
      return i.id === e.jurusan_id;
    });

    // returnnya punya map
    return {
      id: e.id,
      nama: e.nama,
      jurusan: findJurusan,
      alamat: e.alamat,
    };
  });
  // return nya punya function newRes
  return santriMap;
}

function getSantri(req, res) {
  const dataBaru = newRes(santriData, jurusanData);
  return resSuccess(res, 200, "Data Santri", dataBaru);
}
// challenge
function getSantri2(req, res) {
  const dataBaru = newRes2(santriData, jurusanData);
  return resSuccess(res, 200, "Challenge", dataBaru);
}

function addSantri(req, res) {
  // tangkap req dari req.body
  const { nama, jurusan_id, alamat } = req.body;

  // kalau data array objek habis/ ke id tidak ada maka ini akan menghasilkan 0
  console.log(Math.max(...santriData.map((u) => u.id)));
  const nextId = santriData.length
    ? Math.max(...santriData.map((u) => u.id)) + 1
    : 1;
  // tambah data
  const newData = {
    id: nextId,
    nama,
    jurusan_id,
    alamat,
  };

  santriData.push(newData);
  return resSuccess(res, 201, "Data Santri Berhasil Ditambahkan", newData);
}

function deleteSantri(req, res) {
  const id = Number(req.params.id);
  const findUser = santriData.findIndex((e) => e.id === id);

  santriData.splice(findUser, 1);
  return resSuccess(res, 200, "Data Santri Berhasil Dihapus", null);
}

const searchSantri = (req, res) => {
  // cari santri by nama (search?)
  const keyword = req.query.keyword;

  // nyarinya
  const find = santriData.filter((e) =>
    e.nama.toLowerCase().includes(keyword.toLowerCase()),
  );
  return resSuccess(res, 200, "ketemu Santri", find);
};

const searchSantri2 = (req, res) => {
  // cari santri by nama (search?)
  const keyword = req.query.keyword;

  if (!keyword) {
    return resSuccess(res, 200, "Data santri", santriData);
  }
  // nyarinya
  const find = santriData.filter((e) =>
    e.nama.toLowerCase().includes(keyword.toLowerCase()),
  );
  return resSuccess(res, 200, "filter Data Santri", find);
};

const updateSantri = (req, res) => {
  const { nama, jurusan_id, alamat } = req.body;
  // buat ambil hasil findUser dari middleware menggunakan req
  const findUser = req.santriIndex;

  // setelah ini masuk middleware inputsantri untuk pengecheckannya
  const newData = {
    id: santriData[findUser].id,
    nama,
    jurusan_id,
    alamat,
  };

  santriData[findUser] = newData;
  return resSuccess(res, 200, "Data Santri Berhasil Di Update", newData);
};
export {
  getSantri,
  getSantri2,
  addSantri,
  deleteSantri,
  searchSantri,
  searchSantri2,
  updateSantri,
};
