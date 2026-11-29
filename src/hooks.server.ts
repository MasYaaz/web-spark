// import sql from '#lib/server/db.ts';
// import { redirect } from '@sveltejs/kit';
// import type { RequestEvent } from '@sveltejs/kit';
// import type { Handle } from '@sveltejs/kit/hooks';

// interface AdminSessionRow {
// 	id: string;
// 	username: string;
// }

// export const handle: Handle = async ({
// 	event,
// 	resolve
// }: {
// 	event: RequestEvent;
// 	resolve: (event: RequestEvent) => Promise<Response>;
// }): Promise<Response> => {
// 	const adminId = event.cookies.get('spark_admin_session');
// 	const pathname = event.url.pathname;

// 	// Verifikasi sesi admin jika ada cookie
// 	if (adminId) {
// 		try {
// 			const [admin] = await sql<AdminSessionRow[]>`
// 				SELECT id, username
// 				FROM admins
// 				WHERE id = ${adminId}
// 				LIMIT 1;
// 			`;

// 			if (admin) {
// 				event.locals.admin = {
// 					id: String(admin.id),
// 					username: admin.username
// 				};
// 			} else {
// 				event.cookies.delete('spark_admin_session', { path: '/' });
// 			}
// 		} catch (error) {
// 			console.error('Auth hook error:', error);
// 		}
// 	}

// 	// Proteksi seluruh rute /admin dan sub-rutenya (/admin/agenda, /admin/akun, dll.)
// 	if (pathname === '/admin' || pathname.startsWith('/admin/')) {
// 		if (!event.locals.admin) {
// 			redirect(303, '/login');
// 		}
// 	}

// 	// Jika sudah login, cegah akses kembali ke halaman /login
// 	if (pathname === '/login' && event.locals.admin) {
// 		redirect(303, '/admin');
// 	}

// 	return resolve(event);
// };
