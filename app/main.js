import express from "express";
import PORT from "./api/config/port.js";
import config from "./api/config/dbConfig.js";
import routerkategori from "./api/v1/kategori/router.js";
import routerBuku from "./api/v1/buku/router.js"
import { suksesPayload, errorpayload } from "./api/utils/payload.js";

const app = express();

app.use(express.json());

app.get("/api/health", (req, res) => {
  return suksesPayload(res, 200, "API aktif", {
    mode: config.mode,
    version: config.version,
  });
});

app.use("/api/v1", routerkategori);
app.use("/api/buku",routerBuku);

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT} (${config.mode})`);
});
