const bukuData = [
  {
    id: 1,
    kode: "BK-001",
    judul: "JavaScript Modern untuk Backend",
    penulis: "Syeshanaya Humaira",
    tahunTerbit: 2025,
    stok: 12,
    kategoriId: 1,
  },
  {
    id: 2,
    kode: "BK-002",
    judul: "Desain Relasi dan Indeks SQL",
    penulis: "Miqdad Alghifar",
    tahunTerbit: 2026,
    stok: 5,
    kategoriId: 2,
  },
];

const peminjamanData = [
  {
    id: 1,
    bukuId: 1,
    peminjam: "Budi Sudarsono",
    jumlah: 2,
    status: "dipinjam",
  },
];

export { bukuData, peminjamanData };
