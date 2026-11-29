// Memuat semua gambar di sub-folder komunitas, projects, agenda, dan berita sekaligus
const allAssets = import.meta.glob<string>(
	'#lib/assets/{anggota,proyek,agenda,berita}/*.{webp,png,jpg,jpeg,avif}',
	{
		eager: true,
		import: 'default'
	}
);

export type AssetFolder = 'anggota' | 'proyek' | 'agenda' | 'berita';

/**
 * Mengambil URL gambar dari folder tertentu cukup dengan nama filenya.
 * Contoh: getAsset('projects', 'smart-aquaponics-cover.webp') atau getAsset('projects', 'smart-aquaponics-cover')
 */
export function getAsset(folder: AssetFolder, fileName?: string): string {
	if (!fileName) return '';
	const target = fileName.toLowerCase();
	const folderSegment = `/${folder}/`;

	for (const [path, url] of Object.entries(allAssets)) {
		if (!path.includes(folderSegment)) continue;

		const baseWithExt = path.split('/').pop()?.toLowerCase() ?? '';
		const baseWithoutExt = baseWithExt.replace(/\.[^.]+$/, '');

		if (baseWithExt === target || baseWithoutExt === target) {
			return url;
		}
	}

	return '';
}
