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

// const sql = postgres(connectionString, {
// 	max: 1,
// 	connect_timeout: 10,
// 	onnotice: () => {}
// });

// async function runMigration() {
// 	let exitCode = 0;
// 	try {
// 		console.log('🚀 Running SPARK CMS Schema Migration...');

// 		await sql.unsafe(`
// 			-- =============================================================================
// 			-- 1. DROP TABEL & TYPE LAMA (Reset Skema Bersih)
// 			-- =============================================================================
// 			DROP TABLE IF EXISTS article_galleries CASCADE;
// 			DROP TABLE IF EXISTS articles CASCADE;
// 			DROP TABLE IF EXISTS categories CASCADE;
// 			DROP TABLE IF EXISTS admins CASCADE;

// 			DROP TYPE IF EXISTS article_status_enum CASCADE;

// 			-- =============================================================================
// 			-- 2. CREATE ENUM & EXTENSIONS
// 			-- =============================================================================
// 			CREATE EXTENSION IF NOT EXISTS "pgcrypto";
// 			CREATE TYPE article_status_enum AS ENUM ('draft', 'published');

// 			-- =============================================================================
// 			-- 3. TABEL INDUK (ADMINS & CATEGORIES)
// 			-- =============================================================================
// 			CREATE TABLE admins (
// 				id SERIAL PRIMARY KEY,
// 				username VARCHAR(50) UNIQUE NOT NULL,
// 				password_hash VARCHAR(255) NOT NULL,
// 				created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
// 			);

// 			CREATE TABLE categories (
// 				id SERIAL PRIMARY KEY,
// 				name VARCHAR(100) NOT NULL,
// 				slug VARCHAR(120) UNIQUE NOT NULL
// 			);

// 			-- =============================================================================
// 			-- 4. TABEL ARTIKEL & GALERI DOKUMENTASI
// 			-- =============================================================================
// 			CREATE TABLE articles (
// 				id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
// 				author_id INT REFERENCES admins(id) ON DELETE SET NULL,
// 				category_id INT REFERENCES categories(id) ON DELETE RESTRICT,
// 				title VARCHAR(255) NOT NULL,
// 				slug VARCHAR(255) UNIQUE NOT NULL,
// 				excerpt TEXT,
// 				content TEXT NOT NULL,
// 				cover_image_url TEXT,
// 				status article_status_enum NOT NULL DEFAULT 'draft',
// 				published_at TIMESTAMP,
// 				created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
// 				updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
// 			);

// 			CREATE TABLE article_galleries (
// 				id SERIAL PRIMARY KEY,
// 				article_id UUID REFERENCES articles(id) ON DELETE CASCADE,
// 				image_url TEXT NOT NULL,
// 				caption VARCHAR(255)
// 			);

// 			-- =============================================================================
// 			-- 5. INDEX UNTUK PERFORMA QUERY
// 			-- =============================================================================
// 			CREATE INDEX idx_articles_slug ON articles(slug);
// 			CREATE INDEX idx_articles_status_published ON articles(status, published_at DESC);
// 			CREATE INDEX idx_articles_category ON articles(category_id);
// 		`);

// 		console.log('✅ SPARK CMS Schema migration applied successfully.');
// 	} catch (error: unknown) {
// 		exitCode = 1;
// 		console.error('\n❌ Migration failed:');
// 		console.error(error instanceof Error ? error.message : String(error));
// 	} finally {
// 		await sql.end({ timeout: 5 });
// 		process.exit(exitCode);
// 	}
// }

// void runMigration();
