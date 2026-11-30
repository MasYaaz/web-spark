// import postgres from 'postgres';
// import fs from 'node:fs';
// import path from 'node:path';

// function loadEnv() {
// 	const envPath = path.resolve(process.cwd(), '.env');
// 	if (fs.existsSync(envPath)) {
// 		const envContent = fs.readFileSync(envPath, 'utf-8');
// 		for (const line of envContent.split('\n')) {
// 			const trimmed = line.trim();
// 			if (!trimmed || trimmed.startsWith('#')) continue;
// 			const eqIdx = trimmed.indexOf('=');
// 			if (eqIdx !== -1) {
// 				const key = trimmed.slice(0, eqIdx).trim();
// 				let value = trimmed.slice(eqIdx + 1).trim();
// 				value = value.replace(/(^['"]|['"]$)/g, '');
// 				if (!process.env[key]) {
// 					process.env[key] = value;
// 				}
// 			}
// 		}
// 	}
// }

// loadEnv();

// const connectionString =
// 	process.env.DATABASE_URL || 'postgres://postgres:postgres@localhost:5432/spark_db';

// console.log('🔄 Connecting to PostgreSQL:', connectionString.replace(/:[^:@]+@/, ':****@'));

// const sql = postgres(connectionString, { max: 1, connect_timeout: 10, onnotice: () => {} });

// async function dropAllTables() {
// 	let exitCode = 0;
// 	try {
// 		console.log('⚠️ Memulai penghapusan seluruh tabel dan tipe data SPARK CMS di database...');

// 		await sql.unsafe(`
// 			DROP TABLE IF EXISTS article_galleries CASCADE;
// 			DROP TABLE IF EXISTS articles CASCADE;
// 			DROP TABLE IF EXISTS categories CASCADE;
// 			DROP TABLE IF EXISTS admins CASCADE;

// 			DROP TYPE IF EXISTS article_status_enum CASCADE;
// 		`);

// 		console.log(
// 			'✅ Seluruh tabel dan tipe ENUM SPARK CMS berhasil dihapus secara bersih dari database.'
// 		);
// 	} catch (error: unknown) {
// 		exitCode = 1;
// 		console.error('\n❌ Gagal menghapus tabel dari database:');
// 		console.error(error instanceof Error ? error.message : String(error));
// 	} finally {
// 		await sql.end({ timeout: 5 });
// 		process.exit(exitCode);
// 	}
// }

// void dropAllTables();
