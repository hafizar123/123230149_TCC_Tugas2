const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json()); 

const db = mysql.createConnection({
    host: '35.194.55.161', 
    user: 'admin',
    password: 'tcctugas2', 
    database: 'notes_db'
});

db.connect((err) => {
    if (err) {
        console.error('Koneksi database gagal:', err);
    } else {
        console.log('Koneksi database berhasil.');
    }
});

// Endpoint 1: Tambah Catatan (CREATE)
app.post('/api/notes', (req, res) => {
    const { judul, isi } = req.body;
    const query = 'INSERT INTO notes (judul, isi) VALUES (?, ?)';
    db.query(query, [judul, isi], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: 'Catatan berhasil ditambahkan.', id: result.insertId });
    });
});

// Endpoint 2: Lihat Daftar Catatan (READ)
app.get('/api/notes', (req, res) => {
    const query = 'SELECT * FROM notes ORDER BY tanggal_dibuat DESC';
    db.query(query, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// Endpoint 3: Edit Catatan (UPDATE)
app.put('/api/notes/:id', (req, res) => {
    const { id } = req.params;
    const { judul, isi } = req.body;
    const query = 'UPDATE notes SET judul = ?, isi = ? WHERE id = ?';
    db.query(query, [judul, isi, id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Catatan berhasil diperbarui.' });
    });
});

// Endpoint 4: Hapus Catatan (DELETE)
app.delete('/api/notes/:id', (req, res) => {
    const { id } = req.params;
    const query = 'DELETE FROM notes WHERE id = ?';
    db.query(query, [id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Catatan berhasil dihapus.' });
    });
});

app.listen(port, () => {
    console.log(`Server berjalan pada http://localhost:${port}`);
});