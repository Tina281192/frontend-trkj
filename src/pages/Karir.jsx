import Card from '../components/Card';

export default function Karir() {
  const lowongan = [
    { posisi: 'Network Engineer', perusahaan: 'PT Telkom Infrastruktur', lokasi: 'Jakarta', batas: '30 Desember 2026' },
    { posisi: 'Junior DevOps Engineer', perusahaan: 'PT Nusantara Cloud', lokasi: 'Bandung', batas: '15 Januari 2027' },
  ];

  return (
    <div>
      <h2 className="page-title">Informasi Karir & Lowongan</h2>
      <div className="card-grid">
        {lowongan.map((l, index) => (
          <Card key={index} title={l.posisi} subtitle={`${l.perusahaan} - ${l.lokasi}`}>
            <p>Batas Pendaftaran: {l.batas}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}