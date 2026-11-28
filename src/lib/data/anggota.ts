export interface CommunityMember {
	id: string;
	parentId: string | null;
	name: string;
	focus: string;
	badge: string;
	photoUrl: string;
	x: number; // persentase titik tengah horizontal (0 - 100)
	y: number; // persentase titik tengah vertikal (0 - 100)
	z: number;
}

// Import otomatis semua gambar di folder komunitas sekaligus
const communityImages = import.meta.glob<string>(
	'#lib/assets/komunitas/*.{webp,png,jpg,jpeg,avif}',
	{
		eager: true,
		import: 'default'
	}
);

// Helper pencari URL gambar cukup dari nama file (dengan atau tanpa ekstensi)
function getPhoto(fileName?: string): string {
	if (!fileName) return '';
	const target = fileName.toLowerCase();

	for (const [path, url] of Object.entries(communityImages)) {
		const baseWithExt = path.split('/').pop()?.toLowerCase() ?? '';
		const baseWithoutExt = baseWithExt.replace(/\.[^.]+$/, '');

		if (baseWithExt === target || baseWithoutExt === target) {
			return url;
		}
	}

	return '';
}

export const initialTreeMembers: CommunityMember[] = [
	// ==================== LEVEL 1: KETUA KOMUNITAS ====================
	{
		id: 'ketua',
		parentId: null,
		name: 'Ramaja Gandi Kusuma',
		focus: 'Pengurus Inti',
		badge: 'KETUA KOMUNITAS',
		photoUrl: getPhoto('ramaja.webp'),
		x: 50,
		y: 10,
		z: 30
	},

	// ==================== LEVEL 2: PENGURUS INTI ====================
	{
		id: 'wakil-1',
		parentId: 'ketua',
		name: 'Muhammad Ilham Nurcahyo',
		focus: 'Pengurus Inti • Koord. IoT',
		badge: 'WAKIL KETUA 1',
		photoUrl: getPhoto('ilham.webp'),
		x: 20,
		y: 29,
		z: 25
	},
	{
		id: 'sekretaris',
		parentId: 'ketua',
		name: 'Siti Qomariah',
		focus: 'Pengurus Inti',
		badge: 'SEKRETARIS',
		photoUrl: getPhoto('siti.webp'),
		x: 36,
		y: 29,
		z: 24
	},
	{
		id: 'bendahara',
		parentId: 'ketua',
		name: 'Faizah Aulia Firdaus',
		focus: 'Pengurus Inti',
		badge: 'BENDAHARA',
		photoUrl: getPhoto('faizah.webp'),
		x: 50,
		y: 29,
		z: 23
	},
	{
		id: 'wakil-2',
		parentId: 'ketua',
		name: 'Yudistian Dzaky Yassar',
		focus: 'Pengurus Inti • Koord. ML',
		badge: 'WAKIL KETUA 2',
		photoUrl: getPhoto('yudistian.webp'),
		x: 64,
		y: 29,
		z: 26
	},
	{
		id: 'pj',
		parentId: 'ketua',
		name: 'Luthfi Kurnia Hadi',
		focus: 'Pengurus Inti',
		badge: 'PENANGGUNG JAWAB',
		photoUrl: getPhoto('luthfi.webp'),
		x: 92,
		y: 29,
		z: 22
	},

	// ==================== LEVEL 3A: BIDANG IOT (10 ANGGOTA) ====================
	{
		id: 'iot-1',
		parentId: 'wakil-1',
		name: 'Seva Anggry Pradana',
		focus: 'Hubungan Eksternal',
		badge: 'INTERNET OF THINGS (IOT)',
		photoUrl: getPhoto('seva.webp'),
		x: 4,
		y: 55,
		z: 10
	},
	{
		id: 'iot-2',
		parentId: 'wakil-1',
		name: 'Rafly Chandra Winata',
		focus: 'Riset & Teknologi',
		badge: 'INTERNET OF THINGS (IOT)',
		photoUrl: getPhoto('rafly.webp'),
		x: 12,
		y: 55,
		z: 11
	},
	{
		id: 'iot-3',
		parentId: 'wakil-1',
		name: 'Ahmad Khoirur Rohman',
		focus: 'Riset & Teknologi',
		badge: 'INTERNET OF THINGS (IOT)',
		photoUrl: getPhoto('irur.webp'),
		x: 20,
		y: 55,
		z: 12
	},
	{
		id: 'iot-4',
		parentId: 'wakil-1',
		name: 'Nadiya Putri Intan Nur Rahmadhani',
		focus: 'Media & Informasi',
		badge: 'INTERNET OF THINGS (IOT)',
		photoUrl: getPhoto('nadiya.webp'),
		x: 28,
		y: 55,
		z: 13
	},
	{
		id: 'iot-5',
		parentId: 'wakil-1',
		name: 'Muhammad Irsyad Firmansyah',
		focus: 'Hubungan Eksternal',
		badge: 'INTERNET OF THINGS (IOT)',
		photoUrl: getPhoto('irsyad.webp'),
		x: 36,
		y: 55,
		z: 14
	},
	{
		id: 'iot-6',
		parentId: 'wakil-1',
		name: 'Mokh. Faisol Nahdah Maulana',
		focus: 'Hubungan Eksternal',
		badge: 'INTERNET OF THINGS (IOT)',
		photoUrl: getPhoto('faisol.webp'),
		x: 4,
		y: 82,
		z: 5
	},
	{
		id: 'iot-7',
		parentId: 'wakil-1',
		name: 'Daffa Danendra Fairuzza',
		focus: 'Hubungan Eksternal',
		badge: 'INTERNET OF THINGS (IOT)',
		photoUrl: getPhoto('daffa.webp'),
		x: 12,
		y: 82,
		z: 6
	},
	{
		id: 'iot-8',
		parentId: 'wakil-1',
		name: 'Umar Abdul Rahman',
		focus: 'Media & Informasi',
		badge: 'INTERNET OF THINGS (IOT)',
		photoUrl: getPhoto('umar.webp'),
		x: 20,
		y: 82,
		z: 7
	},
	{
		id: 'iot-9',
		parentId: 'wakil-1',
		name: 'Novan Musyafatoni',
		focus: 'Riset & Teknologi',
		badge: 'INTERNET OF THINGS (IOT)',
		photoUrl: getPhoto('novan.webp'),
		x: 28,
		y: 82,
		z: 8
	},
	{
		id: 'iot-10',
		parentId: 'wakil-1',
		name: 'Balqis Zuhruf Muttaqin',
		focus: 'Riset & Teknologi',
		badge: 'INTERNET OF THINGS (IOT)',
		photoUrl: getPhoto('balqis.webp'),
		x: 36,
		y: 82,
		z: 9
	},

	// ==================== LEVEL 3B: BIDANG MACHINE LEARNING (10 ANGGOTA) ====================
	{
		id: 'ml-1',
		parentId: 'wakil-2',
		name: 'Aflah Mahdi Yazdi',
		focus: 'Riset & Teknologi',
		badge: 'MACHINE LEARNING',
		photoUrl: getPhoto('aflah.webp'),
		x: 48,
		y: 55,
		z: 15
	},
	{
		id: 'ml-2',
		parentId: 'wakil-2',
		name: 'Rini Fatmawati',
		focus: 'Media & Informasi',
		badge: 'MACHINE LEARNING',
		photoUrl: getPhoto('rini.webp'),
		x: 56,
		y: 55,
		z: 16
	},
	{
		id: 'ml-3',
		parentId: 'wakil-2',
		name: 'Erridho Ramadhani Setiawan',
		focus: 'Hubungan Eksternal',
		badge: 'MACHINE LEARNING',
		photoUrl: getPhoto('erridho.webp'),
		x: 64,
		y: 55,
		z: 17
	},
	{
		id: 'ml-4',
		parentId: 'wakil-2',
		name: 'Mohammad Fadlullah Nuri Zam Zami',
		focus: 'Hubungan Eksternal',
		badge: 'MACHINE LEARNING',
		photoUrl: getPhoto('zami.webp'),
		x: 72,
		y: 55,
		z: 18
	},
	{
		id: 'ml-5',
		parentId: 'wakil-2',
		name: 'Achmad Raihan',
		focus: 'Hubungan Eksternal',
		badge: 'MACHINE LEARNING',
		photoUrl: getPhoto('raihan.webp'),
		x: 80,
		y: 55,
		z: 19
	},
	{
		id: 'ml-6',
		parentId: 'wakil-2',
		name: 'Ulfa Nur Lailatul Fajriyah',
		focus: 'Media & Informasi',
		badge: 'MACHINE LEARNING',
		photoUrl: getPhoto('ulfa.webp'),
		x: 48,
		y: 82,
		z: 1
	},
	{
		id: 'ml-7',
		parentId: 'wakil-2',
		name: 'Alif Faiz Fadhilah',
		focus: 'Riset & Teknologi',
		badge: 'MACHINE LEARNING',
		photoUrl: getPhoto('alif.webp'),
		x: 56,
		y: 82,
		z: 2
	},
	{
		id: 'ml-8',
		parentId: 'wakil-2',
		name: 'Ammar Arifin',
		focus: 'Riset & Teknologi',
		badge: 'MACHINE LEARNING',
		photoUrl: getPhoto('ammar.webp'),
		x: 64,
		y: 82,
		z: 3
	},
	{
		id: 'ml-9',
		parentId: 'wakil-2',
		name: 'Che Mezofiona Azzahra',
		focus: 'Media & Informasi',
		badge: 'MACHINE LEARNING',
		photoUrl: getPhoto('che.webp'),
		x: 72,
		y: 82,
		z: 4
	},
	{
		id: 'ml-10',
		parentId: 'wakil-2',
		name: 'Afifah Nur Farida',
		focus: 'Hubungan Eksternal',
		badge: 'MACHINE LEARNING',
		photoUrl: getPhoto('afifah.webp'),
		x: 80,
		y: 82,
		z: 5
	},

	// ==================== LEVEL 3C: NON-TECHNICAL / MEDIA & INFORMASI (3 ANGGOTA) ====================
	{
		id: 'non-1',
		parentId: 'pj',
		name: 'Ramandika Arya Wibowo',
		focus: 'Non-Technical',
		badge: 'MEDIA & INFORMASI',
		photoUrl: getPhoto('ramandika.webp'),
		x: 92,
		y: 49,
		z: 20
	},
	{
		id: 'non-2',
		parentId: 'pj',
		name: 'Izzan Itsna Rafif',
		focus: 'Non-Technical',
		badge: 'MEDIA & INFORMASI',
		photoUrl: getPhoto('izzan.webp'),
		x: 92,
		y: 68,
		z: 21
	},
	{
		id: 'non-3',
		parentId: 'pj',
		name: 'Hafid Aji Fauzan',
		focus: 'Non-Technical',
		badge: 'MEDIA & INFORMASI',
		photoUrl: getPhoto('hafid.webp'),
		x: 92,
		y: 87,
		z: 22
	}
];
