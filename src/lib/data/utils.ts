export function extractSlug(filepath: string): string {
	return (
		filepath
			.split('/')
			.pop()
			?.replace(/\.svx$/, '') ?? ''
	);
}

export function resolveStaticAsset(folder: string, file?: string): string {
	const clean = file?.trim();
	if (!clean) return '';
	if (clean.startsWith('/') || clean.startsWith('http://') || clean.startsWith('https://')) {
		return clean;
	}
	return `/images/${folder}/${clean}`;
}

export function getAutoPreviewUrl(url?: string): string {
	const clean = url?.trim();
	if (!clean) return '';
	return `https://s0.wp.com/mshots/v1/${encodeURIComponent(clean)}?w=1280&h=800`;
}
