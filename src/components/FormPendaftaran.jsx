import { useState } from 'react';

export default function FormPendaftaran({ jenisPendaftaran }) {
  const [formData, setFormData] = useState({
    nama: '',
    nim: '',
    judul: '',
    dosenPembimbing: '',
  });
  const [terkirim, setTerkirim] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTerkirim(true);
  };

  return (
    <div className="form-box">
      <h3>Form {jenisPendaftaran}</h3>
      <form onSubmit={handleSubmit} style={{ marginTop: '1rem' }}>
        <div className="form-group">
          <label>Nama Mahasiswa</label>
          <input
            type="text"
            name="nama"
            value={formData.nama}
            onChange={handleChange}
            placeholder="Masukkan nama lengkap"
            required
          />
        </div>
        <div className="form-group">
          <label>NIM</label>
          <input
            type="text"
            name="nim"
            value={formData.nim}
            onChange={handleChange}
            placeholder="Masukkan NIM"
            required
          />
        </div>
        <div className="form-group">
          <label>Judul Tugas Akhir</label>
          <input
            type="text"
            name="judul"
            value={formData.judul}
            onChange={handleChange}
            placeholder="Masukkan judul tugas akhir"
            required
          />
        </div>
        <div className="form-group">
          <label>Dosen Pembimbing</label>
          <input
            type="text"
            name="dosenPembimbing"
            value={formData.dosenPembimbing}
            onChange={handleChange}
            placeholder="Masukkan nama dosen pembimbing"
            required
          />
        </div>
        <button type="submit" className="btn-submit">Kirim</button>
      </form>

      {terkirim && (
        <div className="alert-success">
          Data terkirim
        </div>
      )}
    </div>
  );
}