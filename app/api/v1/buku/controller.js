import { suksesPayload, errorpayload } from "../../utils/payload.js";
import { kategoriData } from "../kategori/model.js";
import { bukuData, peminjamanData } from "./model.js";

function idGenerate(target) {
  const nextId = target.length ? Math.max(...target.map((u) => u.id)) + 1 : 1;
  return nextId;
}

function getDetail(target1, target2) {
  const findBuku = target1.map((e) => {
    const findkategori = target2.find((i) => {
      // return nya punya find
      return i.id === e.kategoriId;
    });

    // returnnya punya map
    return {
      id: e.id,
      kode: e.kode,
      judul: e.judul,
      penulis: e.penulis,
      tahunTerbit: e.tahunTerbit,
      stok: e.stok,
      kategoriId: findkategori,
    };
  });
  // return nya punya function newRes
  return findBuku;
}

const getAll = (req, res) => {
  return suksesPayload(
    res,
    200,
    "Data Buku Berhasil Ditampilkan",
    getDetail(bukuData, kategoriData),
  );
};

const getPeminjaman = (req, res) => {
  return suksesPayload(
    res,
    200,
    "Data Buku Berhasil Ditampilkan",
    peminjamanData,
  );
};

const pinjamBuku = (req, res) => {
  const peminjam = req.peminjam;
  const bukuId = req.bukuItem;
  const jumlah = Number(req.body.jumlah);

  const newData = {
    id: idGenerate(peminjamanData),
    bukuId: bukuId.id,
    peminjam: peminjam,
    jumlah: jumlah,
    status: "dipinjam",
  };

  bukuId.stok -= jumlah;
  peminjamanData.push(newData);
  return suksesPayload(
    res,
    200,
    "peminjaman Buku Berhasil Dicatat dan Stok Diperbarui",
    newData,
  );
};

const ringkasan = (req, res) => {
  const totalBuku = bukuData.length;
  const totalStok = bukuData
    .map((e) => e.stok)
    .reduce((acc, curr) => acc + curr, 0);

  const rataRataStok = 0;
  if (totalBuku > 0) {
    rataRataStok += Math.floor(totalStok / totalBuku);
  }

  const batasStokMenipis = 8;

  const bukuStokMenipis = [];
  bukuData.forEach((e) => {
    if (e.stok < batasStokMenipis) {
      bukuStokMenipis.push(e.judul);
    }
  });

  const newData = {
    totalBuku,
    totalStok,
    rataRataStok,
    bukuStokMenipis,
    jumlahBukuStokMenipis: bukuStokMenipis.length,
    batasStokMenipis,
  };

  return suksesPayload(
    res,
    200,
    "Statistik Ringkasan Buku Berhasi Diambil",
    newData,
  );
};

export { getAll, getPeminjaman, pinjamBuku, ringkasan };
