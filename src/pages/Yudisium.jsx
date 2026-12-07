import Card from '../components/Card';

export default function Yudisium() {
  return (
    <div>
      <h2 className="page-title">Informasi Yudisium</h2>
      <Card title="Jadwal Yudisium Periode Genap 2026" subtitle="Tanggal: 20 Februari 2027 | Tempat: Aula Kampus">
        <p><strong>Syarat Yudisium:</strong></p>
        <p>- Bebas pustaka dan administrasi keuangan</p>
        <p>- Menyerahkan dokumen revisi Tugas Akhir yang telah disahkan</p>
        <p>- Sertifikat TOEFL/kompetensi jaringan</p>
      </Card>
    </div>
  );
}