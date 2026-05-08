const express = require('express'); // import express buat bikin server
const cors = require('cors'); // import cors biar frontend bisa terhubung ke backend
const db = require('./db'); // import db buat koneksi database dari  file db.js
const app = express(); //membuat aplikasi express/sever

app.use(cors()); //mengaktifkan cors
app.use(express.json());
// endpoint get /siswa
app.get("/siswa", (req, res) => {
    const sql = `
    SELECT
    siswa.nama,
    perusahaan.nama_perusahaan,
    pembimbing.nama_pembimbing
    
    FROM siswa
    
    JOIN perusahaan
    ON siswa.perusahaan_id = perusahaan.id

    JOIN pembimbing
    ON siswa.pembimbing_id = pembimbing.id
    `;

    //jalanin query ke database
    db.query(sql, (error, result) => {
        if (error) {
            return res.json(error);
        }

        res.json(result); // kalau berhasil. kirimdatanya ke frontend/postman
    });
});

//jalanin server di port 3000
app.listen(3000, () => {
    console.log("Server running");
});
