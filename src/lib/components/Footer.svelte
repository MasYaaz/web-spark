<script lang="ts">
	import { resolve } from '$app/paths';
</script>

<footer class="border-t border-black-800 bg-black-950 text-white">
	<div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
		<div class="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
			<!-- Brand Column -->
			<div class="lg:col-span-5">
				<a href={resolve('/beranda')} class="flex items-center gap-2.5 text-white">
					<svg class="h-5 w-5 text-red-600" viewBox="0 0 24 24" fill="currentColor">
						<path d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z" />
					</svg>
					<span class="font-display text-lg font-bold tracking-wider uppercase">SPARK</span>
				</a>
				<p class="text-body-m mt-4 max-w-sm text-gray-100">
					Komunitas pengembang muda dan peminatan Sistem Informasi untuk berkolaborasi, riset, dan
					membangun produk digital nyata bersama.
				</p>
			</div>

			<!-- Eksplorasi -->
			<div class="lg:col-span-2">
				<h3 class="text-label-caps text-gray-100">Eksplorasi</h3>
				<ul class="mt-4 space-y-2.5 text-sm text-gray-100">
					<li>
						<a
							href={resolve('/beranda')}
							class="transition-colors hover:font-semibold hover:text-white"
						>
							Beranda
						</a>
					</li>
					<li>
						<a
							href={resolve('/profil')}
							class="transition-colors hover:font-semibold hover:text-white"
						>
							Profil &amp; Struktur
						</a>
					</li>
					<li>
						<a
							href={resolve('/agenda')}
							class="transition-colors hover:font-semibold hover:text-white"
						>
							Agenda &amp; Kegiatan
						</a>
					</li>
					<li>
						<a
							href={resolve('/project')}
							class="transition-colors hover:font-semibold hover:text-white"
						>
							Etalase Project
						</a>
					</li>
				</ul>
			</div>

			<!-- Komunitas -->
			<div class="lg:col-span-2">
				<h3 class="text-label-caps text-gray-100">Komunitas</h3>
				<ul class="mt-4 space-y-2.5 text-sm text-gray-100">
					<li>
						<a
							href="{resolve('/profil')}#gabung"
							class="transition-colors hover:font-semibold hover:text-white"
						>
							Gabung Anggota
						</a>
					</li>
					<li>
						<a
							href="{resolve('/profil')}#visi-misi"
							class="transition-colors hover:font-semibold hover:text-white"
						>
							Visi &amp; Misi
						</a>
					</li>
					<li>
						<a
							href="{resolve('/profil')}#sejarah"
							class="transition-colors hover:font-semibold hover:text-white"
						>
							Sejarah SPARK
						</a>
					</li>
					<li>
						<a
							href={resolve('/login')}
							class="transition-colors hover:font-semibold hover:text-white"
						>
							Portal Pengurus
						</a>
					</li>
				</ul>
			</div>

			<!-- Hubungi Kami -->
			<div class="lg:col-span-2">
				<h3 class="text-label-caps text-gray-100">Hubungi Kami</h3>
				<div class="mt-4 flex items-center gap-3">
					<!-- Email -->
					<a
						href="mailto:spark@komunitas.id"
						aria-label="Email SPARK"
						title="spark@komunitas.id"
						class="flex h-10 w-10 items-center justify-center rounded-full border border-black-700 bg-black-900 text-gray-200 transition-colors hover:border-red-600 hover:bg-red-600 hover:text-white"
					>
						<svg
							class="h-4 w-4"
							fill="none"
							viewBox="0 0 24 24"
							stroke="currentColor"
							stroke-width="2"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
							/>
						</svg>
					</a>

					<!-- Instagram -->
					<a
						href="https://www.instagram.com/spark.siofficial/"
						target="_blank"
						rel="noopener noreferrer"
						aria-label="Instagram SPARK SI UINSA"
						title="@spark.community"
						class="flex h-10 w-10 items-center justify-center rounded-full border border-black-700 bg-black-900 text-gray-200 transition-colors hover:border-red-600 hover:bg-red-600 hover:text-white"
					>
						<svg
							class="h-4 w-4"
							fill="none"
							viewBox="0 0 24 24"
							stroke="currentColor"
							stroke-width="2"
						>
							<rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
							<path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
							<line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
						</svg>
					</a>

					<!-- GitHub -->
					<a
						href="https://github.com/spark-community"
						target="_blank"
						rel="noopener noreferrer"
						aria-label="GitHub SPARK"
						title="github.com/spark-community"
						class="flex h-10 w-10 items-center justify-center rounded-full border border-black-700 bg-black-900 text-gray-200 transition-colors hover:border-red-600 hover:bg-red-600 hover:text-white"
					>
						<svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
							<path
								fill-rule="evenodd"
								clip-rule="evenodd"
								d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
							/>
						</svg>
					</a>
				</div>
			</div>
		</div>

		<div class="mt-12 border-t border-black-800 pt-8 text-xs text-gray-600">
			<p>&copy; {new Date().getFullYear()} SPARK Community. Seluruh hak cipta dilindungi.</p>
		</div>
	</div>
</footer>
