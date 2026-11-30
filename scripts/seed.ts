// import postgres from 'postgres';
// import fs from 'node:fs';
// import path from 'node:path';
// import bcrypt from 'bcryptjs';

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

// const sql = postgres(connectionString, {
// 	max: 1,
// 	connect_timeout: 10,
// 	onnotice: () => {}
// });

// async function runSeed() {
// 	let exitCode = 0;
// 	try {
// 		console.log('🌱 Generating dynamic password hashes...');

// 		const adminHash = await bcrypt.hash('sparkadmin123', 10);
// 		const mediaHash = await bcrypt.hash('media123', 10);

// 		console.log('🌱 Seeding SPARK CMS database...');

// 		// Clean & Insert Admins
// 		await sql`TRUNCATE TABLE admins RESTART IDENTITY CASCADE;`;

// 		await sql`
// 			INSERT INTO admins (username, password_hash)
// 			VALUES
// 				('admin', ${adminHash}),
// 				('media_spark', ${mediaHash});
// 		`;

// 		// Clean & Insert Default Categories (Opsional agar CMS siap dipakai)
// 		await sql`TRUNCATE TABLE categories RESTART IDENTITY CASCADE;`;

// 		await sql`
// 			INSERT INTO categories (name, slug)
// 			VALUES
// 				('Pelatihan & Workshop', 'pelatihan-workshop'),
// 				('Riset & Teknologi', 'riset-teknologi'),
// 				('Event Komunitas', 'event-komunitas'),
// 				('Pengumuman', 'pengumuman');
// 		`;

// 		console.log('✅ SPARK CMS seed data applied successfully.');
// 	} catch (error: unknown) {
// 		exitCode = 1;
// 		console.error('\n❌ Seeding failed:');
// 		console.error(error instanceof Error ? error.message : String(error));
// 	} finally {
// 		await sql.end({ timeout: 5 });
// 		process.exit(exitCode);
// 	}
// }

// void runSeed();
