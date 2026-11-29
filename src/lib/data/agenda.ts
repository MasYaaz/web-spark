import { getAsset } from '#lib/utils/assets.ts';

export type AgendaCategory = 'Workshop' | 'Seminar' | 'Lomba' | 'Pengumuman';
export type AgendaStatus = 'Mendatang' | 'Berlangsung' | 'Selesai';

export interface AgendaItem {
	slug: string;
	category: AgendaCategory;
	status: AgendaStatus;
	title: string;
	date: string; // ISO string untuk parsing badge & format tanggal lokal
	time: string;
	location: string;
	coverUrl?: string;
	summary: string;
	description: string[];
	discordUrl: string;
	speaker?: string;
}

export const agendaCategories: AgendaCategory[] = ['Workshop', 'Seminar', 'Lomba', 'Pengumuman'];

export const agendaList: AgendaItem[] = [
	{
		slug: 'workshop-ui-ux-dengan-figma',
		category: 'Workshop',
		status: 'Mendatang',
		title: 'Workshop UI/UX dengan Figma',
		date: '2026-11-21T09:00:00+07:00',
		time: '09.00 – 12.00 WIB',
		location: 'Lab Komputer',
		coverUrl: getAsset('agenda', 'workshop-ui-ux.webp'),
		summary:
			'Pelatihan praktis merancang antarmuka dan purwarupa aplikasi menggunakan Figma untuk mendukung produk riset IoT dan Machine Learning.',
		description: [
			'Peserta akan mempelajari dasar design system, komponen interaktif, hingga pembuatan wireframe antarmuka dashboard monitoring.',
			'Pendaftaran peserta dilakukan langsung melalui kanal informasi acara di server Discord SPARK.'
		],
		discordUrl: 'https://discord.com',
		speaker: 'Divisi Media & Informasi SPARK'
	},
	{
		slug: 'seminar-karier-di-dunia-teknologi',
		category: 'Seminar',
		status: 'Mendatang',
		title: 'Seminar Karier di Dunia Teknologi',
		date: '2026-12-05T13:00:00+07:00',
		time: '13.00 – 15.30 WIB',
		location: 'Aula Utama',
		coverUrl: getAsset('agenda', 'seminar-karier.webp'),
		summary:
			'Bedah jalur karier, portofolio teknis, dan kebutuhan industri di bidang rekayasa perangkat lunak, IoT, serta kecerdasan buatan.',
		description: [
			'Sesi berbagi pengalaman bersama alumni Sistem Informasi UINSA dan praktisi industri teknologi.',
			'Konfirmasi kehadiran dan tanya jawab pra-acara dibuka di server Discord SPARK.'
		],
		discordUrl: 'https://discord.com',
		speaker: 'Alumni & Praktisi Industri'
	},
	{
		slug: 'spark-hackathon-24-jam',
		category: 'Lomba',
		status: 'Mendatang',
		title: 'SPARK Hackathon 24 Jam',
		date: '2026-12-19T08:00:00+07:00',
		time: '08.00 WIB – Selesai',
		location: 'Gedung Inovasi',
		coverUrl: getAsset('agenda', 'spark-hackathon.webp'),
		summary:
			'Kompetisi pengembangan purwarupa solusi berbasis Internet of Things dan Machine Learning secara beregu dalam 24 jam.',
		description: [
			'Setiap tim ditantang membangun solusi nyata dari studi kasus kampus maupun lingkungan sekitar.',
			'Pembentukan tim, buku panduan lomba, dan registrasi peserta berlangsung di server Discord SPARK.'
		],
		discordUrl: 'https://discord.com'
	},
	{
		slug: 'git-github-untuk-pemula',
		category: 'Workshop',
		status: 'Mendatang',
		title: 'Git & GitHub untuk Pemula',
		date: '2027-01-09T09:00:00+07:00',
		time: '09.00 – 12.00 WIB',
		location: 'Lab Komputer',
		coverUrl: getAsset('agenda', 'workshop-git.webp'),
		summary:
			'Pengenalan version control, alur branching, serta kolaborasi pull request untuk proyek riset dan pengembangan aplikasi tim.',
		description: [
			'Materi mencakup inisialisasi repositori, penyelesaian konflik kode, hingga praktik kolaborasi tim di GitHub.',
			'Silakan bergabung ke server Discord SPARK untuk mengamankan kuota peserta.'
		],
		discordUrl: 'https://discord.com',
		speaker: 'Divisi Riset & Teknologi SPARK'
	},
	{
		slug: 'sharing-session-karier-backend',
		category: 'Seminar',
		status: 'Mendatang',
		title: 'Sharing Session Karier Backend',
		date: '2027-01-23T14:00:00+07:00',
		time: '14.00 – 16.00 WIB',
		location: 'Online (Voice Channel Discord)',
		coverUrl: getAsset('agenda', 'sharing-backend.webp'),
		summary:
			'Diskusi santai seputar arsitektur layanan backend, integrasi broker IoT, dan deployment API skala produksi.',
		description: [
			'Sesi dilaksanakan secara daring melalui panggung suara Discord SPARK sehingga terbuka untuk seluruh mahasiswa Sistem Informasi UINSA.'
		],
		discordUrl: 'https://discord.com'
	},
	{
		slug: 'open-recruitment-anggota-baru',
		category: 'Pengumuman',
		status: 'Mendatang',
		title: 'Open Recruitment Anggota Baru',
		date: '2027-02-06T08:00:00+07:00',
		time: '08.00 – 23.59 WIB',
		location: 'Pendaftaran Online via Discord',
		coverUrl: getAsset('agenda', 'open-recruitment.webp'),
		summary:
			'Penerimaan anggota baru SPARK bagi mahasiswa Program Studi Sistem Informasi UINSA yang berminat pada riset IoT dan Machine Learning.',
		description: [
			'Terbuka untuk seluruh angkatan aktif Sistem Informasi UINSA tanpa syarat pengalaman teknis sebelumnya.',
			'Alur seleksi dan formulir pendaftaran diumumkan langsung melalui kanal #pengumuman di server Discord SPARK.'
		],
		discordUrl: 'https://discord.com'
	}
];
