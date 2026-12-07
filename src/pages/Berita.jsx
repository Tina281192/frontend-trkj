import Card from '../components/Card';

export default function Berita() {
  const daftarBerita = [
    { judul: 'Workshop Keamanan Jaringan & Mikrotik', tanggal: '10 November 2026', isi: 'Prodi TRKJ mengadakan pelatihan sertifikasi jaringan bagi mahasiswa semester 5.' },
    { judul: 'Pendaftaran Magang Industri Dibuka', tanggal: '25 November 2026', isi: 'Mahasiswa dapat mendaftar program magang di mitra perusahaan telekomunikasi dan cloud.' },
  ];

  return (
    <div>
      <h2 className="page-title">Berita Terkini</h2>
      <div className="card-grid">
        {daftarBerita.map((b, index) => (
          <Card key={index} title={b.judul} subtitle={b.tanggal}>
            <p>{b.isi}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}