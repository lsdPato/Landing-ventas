<script>
	import '../app.css';
	import { onMount } from 'svelte';

	let scrolled = false;
	let mobileMenuOpen = false;

	onMount(() => {
		const handleScroll = () => {
			scrolled = window.scrollY > 20;
		};
		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	});

	function toggleMenu() {
		mobileMenuOpen = !mobileMenuOpen;
	}

	function closeMenu() {
		mobileMenuOpen = false;
	}
</script>

<!-- Navbar -->
<header
	class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
	class:bg-dark-900={scrolled}
	class:bg-transparent={!scrolled}
	class:border-b={scrolled}
	class:border-white={scrolled}
	class:border-opacity-10={scrolled}
	class:backdrop-blur-md={scrolled}
>
	<nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="flex items-center justify-between h-16 md:h-20">
			<!-- Logo -->
			<a href="/" class="flex items-center gap-2 group">
				<div class="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-700 to-purple-500 flex items-center justify-center shadow-lg shadow-purple-700/40 group-hover:scale-105 transition-transform">
					<!-- WhatsApp-like icon -->
					<svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
						<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
					</svg>
				</div>
				<span class="text-lg font-bold text-white">VentasIA</span>
			</a>

			<!-- Desktop Nav Links -->
			<div class="hidden md:flex items-center gap-8">
				<a href="#caracteristicas" class="text-slate-400 hover:text-white transition-colors text-sm font-medium">Características</a>
				<a href="#como-funciona" class="text-slate-400 hover:text-white transition-colors text-sm font-medium">Cómo funciona</a>
				<a href="#testimonios" class="text-slate-400 hover:text-white transition-colors text-sm font-medium">Testimonios</a>
				<a href="#precios" class="text-slate-400 hover:text-white transition-colors text-sm font-medium">Precios</a>
			</div>

			<!-- CTA -->
			<div class="hidden md:flex items-center gap-4">
				<a href="#precios" class="text-slate-400 hover:text-white transition-colors text-sm font-medium">Iniciar sesión</a>
				<a href="#demo" class="btn-primary text-sm py-2.5 px-5">
					Solicitar Demo
					<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
					</svg>
				</a>
			</div>

			<!-- Mobile Menu Button -->
			<button
				class="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-all"
				on:click={toggleMenu}
				aria-label="Toggle menu"
			>
				{#if mobileMenuOpen}
					<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
					</svg>
				{:else}
					<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
					</svg>
				{/if}
			</button>
		</div>

		<!-- Mobile Menu -->
		{#if mobileMenuOpen}
			<div class="md:hidden py-4 border-t border-white/10">
				<div class="flex flex-col gap-4 px-2">
					<a href="#caracteristicas" on:click={closeMenu} class="text-slate-400 hover:text-white transition-colors font-medium">Características</a>
					<a href="#como-funciona" on:click={closeMenu} class="text-slate-400 hover:text-white transition-colors font-medium">Cómo funciona</a>
					<a href="#testimonios" on:click={closeMenu} class="text-slate-400 hover:text-white transition-colors font-medium">Testimonios</a>
					<a href="#precios" on:click={closeMenu} class="text-slate-400 hover:text-white transition-colors font-medium">Precios</a>
					<a href="#demo" on:click={closeMenu} class="btn-primary text-sm text-center">Solicitar Demo</a>
				</div>
			</div>
		{/if}
	</nav>
</header>

<slot />
