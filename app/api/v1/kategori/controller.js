import { suksesPayload } from "../../utils/payload.js";
import { kategoriData } from "./model.js";

function idGenerate(target) {
  const nextId = target.length ? Math.max(...target.map((u) => u.id)) + 1 : 1;
  return nextId;
}

function findIndex(target, targetId) {
  const index = target.findIndex((e) => e.id === targetId);
  return index;
}

const getkategori = (req, res) => {
  return suksesPayload(
    res,
    200,
    "Daftar Kategori Berhasil Diambil",
    kategoriData,
  );
};

const addKategori = (req, res) => {
  const { nama, deskripsi } = req.body;

  const newData = {
    id: idGenerate(kategoriData),
    nama,
    deskripsi,
  };

  kategoriData.push(newData);
  return suksesPayload(res, 200, "Kategori Berhasil Ditambahkan", newData);
};

const updateKategori = (req, res) => {
  const id = req.params.id;
  const findKategori = req.findKategori;
  const { nama, deskripsi } = req.body;

  const newData = {
    id: findKategori + 1,
    nama,
    deskripsi,
  };

  kategoriData[findKategori] = newData;
  return suksesPayload(res, 200, "Kategori Berhasil Di Update");
};

const deletekategori = (req, res) => {
  const id = Number(req.params.id);
  const findKategori = findIndex(kategoriData,id)
  kategoriData.splice(findKategori, 1);

  return suksesPayload(res, 200, "Kategori Berhasil Dihapus", null);
};

export { getkategori, addKategori, deletekategori, updateKategori };
