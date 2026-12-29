import { bukuData, peminjamanData } from "./model.js";

function validasiIdParam(req, res, next) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return erorPayload(res, {
      statusCode: 400,
      message: "Format parameter id harus berupa bilangan bulat positif",
    });
  }

  req.parsedId = id;
  next();
}

function cekBuku(req, res, next) {
  const id = req.parsedId || Number(req.params.id);
  const buku = bukuData.find((item) => item.id === id);

  if (!buku) {
    return erorPayload(res, {
      statusCode: 404,
      message: `Buku dengan id ${id} tidak ditemukan`,
    });
  }

  req.bukuItem = buku;
  next();
}

const validasiPinjam = (req, res, next) => {
  const peminjam = String(req.body.peminjam);

  const findPeminjam = peminjamanData.find((e) => e.peminjam === peminjam);

  if (findPeminjam) {
    req.peminjam = findPeminjam.peminjam;
    return next();
  } 

  if (!findPeminjam) {
    req.peminjam = peminjam;
    return next()
  }

};
export { validasiIdParam, cekBuku ,validasiPinjam};
