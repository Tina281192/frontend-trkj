import Card from '../components/Card';

export default function Dosen() {
  const daftarDosen = [
    { nama: 'Dr. Budi Santoso, M.Kom.', bidang: 'Keamanan Jaringan & Cloud Computing', email: 'budi.santoso@trkj.ac.id' },
    { nama: 'Siti Aminah, S.T., M.T.', bidang: 'Sistem Tertanam & IoT', email: 'siti.aminah@trkj.ac.id' },
    { nama: 'Rizky Pratama, M.Cs.', bidang: 'Administrasi Server & DevOps', email: 'rizky.pratama@trkj.ac.id' },
  ];

  return (
    <div>
      <h2 className="page-title">Daftar Dosen TRKJ</h2>
      <div className="card-grid">
        {daftarDosen.map((d, index) => (
          <Card key={index} title={d.nama} subtitle={d.bidang}>
            <p>Email: {d.email}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}