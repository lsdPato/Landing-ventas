<script>
	// WhatsApp chat mock messages
	const chatMessages = [
		{ from: 'lead', text: 'Hola! Vi su anuncio, me interesa saber más sobre el seguro de auto.' },
		{ from: 'agent', text: '¡Hola! 👋 Claro, con gusto te ayudo. ¿Para qué tipo de vehículo buscas el seguro?' },
		{ from: 'lead', text: 'Para un Toyota Corolla 2022' },
		{ from: 'agent', text: '¡Perfecto! ¿Cuál es tu presupuesto mensual aproximado?' },
		{ from: 'lead', text: 'Entre $80 y $120 dólares' },
		{ from: 'agent', text: '✅ Tenemos planes desde $89/mes que se ajustan a ti. ¿Te acomoda una llamada mañana a las 10am para conocer los detalles?' }
	];

	const features = [
		{
			icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
			title: 'Calificación automática',
			desc: 'El agente evalúa cada lead en tiempo real según tus criterios: presupuesto, intención de compra y urgencia.'
		},
		{
			icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>`,
			title: 'Respuesta en < 3 segundos',
			desc: 'Ningún lead espera. El agente responde al instante, 24 horas al día, los 7 días de la semana.'
		},
		{
			icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>`,
			title: 'Agenda reuniones solo',
			desc: 'Cuando el lead está listo, el agente agenda la cita directamente en el calendario de tu equipo.'
		},
		{
			icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582 4-8 4m16 0c0 2.21-3.582 4-8 4"/></svg>`,
			title: 'Integración con CRM',
			desc: 'Sincroniza automáticamente con HubSpot, Salesforce, Pipedrive y más. Sin carga manual de datos.'
		},
		{
			icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>`,
			title: 'Reportes en tiempo real',
			desc: 'Dashboard con métricas clave: leads calificados, tasa de conversión, fuentes de tráfico y ROI.'
		},
		{
			icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"/></svg>`,
			title: 'Multi-idioma',
			desc: 'El agente conversa en más de 30 idiomas. Ideal para negocios con clientes en distintos países.'
		}
	];

	const steps = [
		{
			number: '01',
			title: 'Conecta tu WhatsApp',
			desc: 'En menos de 5 minutos integras tu número de WhatsApp Business. Sin código, sin complicaciones.'
		},
		{
			number: '02',
			title: 'El agente califica',
			desc: 'Cada lead que escribe es evaluado automáticamente con tus criterios personalizados de calificación.'
		},
		{
			number: '03',
			title: 'CRM actualizado',
			desc: 'La información se sincroniza al instante en tu CRM. Tu equipo siempre tiene el contexto completo.'
		},
		{
			number: '04',
			title: 'Tu equipo cierra',
			desc: 'Solo reciben los leads listos para comprar. Sin tiempo perdido en prospectos que no califican.'
		}
	];

	const testimonials = [
		{
			name: 'Martina López',
			role: 'Directora Comercial',
			company: 'InmobiliariaPro',
			avatar: 'ML',
			text: 'Antes perdíamos el 60% de los leads por respuesta lenta. Con el agente, ninguno se nos escapa. En 45 días triplicamos las citas agendadas.',
			stars: 5
		},
		{
			name: 'Carlos Rodríguez',
			role: 'CEO',
			company: 'AutosElite',
			avatar: 'CR',
			text: 'El agente califica mejor que nuestros SDRs junior y trabaja 24/7. En el primer mes aumentamos un 40% las visitas al concesionario.',
			stars: 5
		},
		{
			name: 'Ana González',
			role: 'Gerente de Ventas',
			company: 'SegurosMax',
			avatar: 'AG',
			text: 'La integración con HubSpot fue clave. Todo queda registrado automáticamente y el equipo ya no pierde tiempo en tareas administrativas.',
			stars: 5
		}
	];

	const plans = [
		{
			name: 'Starter',
			price: '290',
			desc: 'Ideal para equipos pequeños que quieren empezar a automatizar.',
			features: [
				'Hasta 500 leads/mes',
				'1 número de WhatsApp',
				'Calificación automática',
				'Agenda de reuniones',
				'Soporte por email'
			],
			cta: 'Empezar ahora',
			highlight: false
		},
		{
			name: 'Pro',
			price: '690',
			desc: 'El más elegido. Para equipos de ventas en crecimiento.',
			features: [
				'Hasta 2.000 leads/mes',
				'3 números de WhatsApp',
				'Integración CRM completa',
				'Dashboard analytics',
				'Seguimiento de leads',
				'Soporte prioritario'
			],
			cta: 'Solicitar Demo',
			highlight: true
		},
		{
			name: 'Enterprise',
			price: 'A medida',
			desc: 'Para empresas con alto volumen y necesidades específicas.',
			features: [
				'Leads ilimitados',
				'Números ilimitados',
				'Integraciones personalizadas',
				'Agente personalizado',
				'SLA garantizado',
				'Gerente de cuenta dedicado'
			],
			cta: 'Hablar con ventas',
			highlight: false
		}
	];

	const stats = [
		{ value: '+30%', label: 'conversión en 30 días' },
		{ value: '< 3s', label: 'tiempo de respuesta' },
		{ value: '24/7', label: 'disponibilidad' },
		{ value: '30+', label: 'idiomas soportados' }
	];
</script>

<svelte:head>
	<title>VentasIA — Califica tus leads en WhatsApp con IA</title>
</svelte:head>

<!-- ========== HERO ========== -->
<section class="relative min-h-screen flex items-center pt-20 overflow-hidden">
	<!-- Background glow -->
	<div class="absolute inset-0 bg-hero-glow pointer-events-none"></div>
	<div class="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-700/10 rounded-full blur-3xl pointer-events-none"></div>

	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
		<div class="grid lg:grid-cols-2 gap-16 items-center">

			<!-- Left: Copy -->
			<div>
				<!-- Badge -->
				<div class="inline-flex items-center gap-2 bg-purple-700/20 border border-purple-500/30 text-purple-400 text-sm font-medium px-4 py-1.5 rounded-full mb-8">
					<div class="w-2 h-2 bg-whatsapp rounded-full animate-pulse-slow"></div>
					Agente de IA para WhatsApp
				</div>

				<h1 class="text-4xl sm:text-5xl xl:text-6xl font-bold text-white leading-tight mb-6">
					Califica tus leads en<br />
					<span class="gradient-text">WhatsApp con IA</span>,<br />
					las 24 horas
				</h1>

				<p class="text-lg text-slate-400 mb-10 max-w-xl leading-relaxed">
					Tu agente responde en menos de 3 segundos, califica cada lead según tus criterios y agenda reuniones automáticamente. Tu equipo solo habla con los que están listos para comprar.
				</p>

				<div class="flex flex-wrap gap-4 mb-12">
					<a href="#demo" class="btn-primary text-base px-8 py-4">
						Solicitar Demo Gratis
						<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
						</svg>
					</a>
					<a href="#como-funciona" class="btn-secondary text-base px-8 py-4">
						Ver cómo funciona
					</a>
				</div>

				<!-- Stats row -->
				<div class="grid grid-cols-2 sm:grid-cols-4 gap-6">
					{#each stats as stat}
						<div>
							<div class="text-2xl font-bold text-white">{stat.value}</div>
							<div class="text-sm text-slate-500">{stat.label}</div>
						</div>
					{/each}
				</div>
			</div>

			<!-- Right: WhatsApp Chat Mockup -->
			<div class="flex justify-center lg:justify-end">
				<div class="relative w-full max-w-sm animate-float">
					<!-- Phone frame -->
					<div class="bg-dark-800 border border-white/10 rounded-3xl overflow-hidden shadow-2xl glow-purple">
						<!-- WhatsApp header -->
						<div class="bg-[#075e54] px-4 py-3 flex items-center gap-3">
							<div class="w-9 h-9 bg-whatsapp rounded-full flex items-center justify-center text-white font-bold text-sm">IA</div>
							<div>
								<div class="text-white text-sm font-semibold">Agente VentasIA</div>
								<div class="text-green-300 text-xs flex items-center gap-1">
									<div class="w-1.5 h-1.5 bg-green-400 rounded-full"></div>
									en línea
								</div>
							</div>
						</div>

						<!-- Messages -->
						<div class="bg-[#0b141a] p-4 space-y-3 min-h-[360px]">
							{#each chatMessages as msg, i}
								<div class="flex {msg.from === 'agent' ? 'justify-start' : 'justify-end'}">
									<div
										class="max-w-[80%] px-3 py-2 rounded-2xl text-sm leading-relaxed
										{msg.from === 'agent'
											? 'bg-dark-700 text-white rounded-tl-sm border border-white/10'
											: 'bg-[#005c4b] text-white rounded-tr-sm'}"
									>
										{msg.text}
										<span class="block text-[10px] mt-1 {msg.from === 'agent' ? 'text-slate-500' : 'text-green-300/70'} text-right">
											{i % 2 === 0 ? '10:0' + (i + 1) : '10:0' + (i + 2)} ✓✓
										</span>
									</div>
								</div>
							{/each}

							<!-- Typing indicator -->
							<div class="flex justify-start">
								<div class="bg-dark-700 border border-white/10 px-4 py-3 rounded-2xl rounded-tl-sm flex gap-1 items-center">
									<div class="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style="animation-delay: 0ms"></div>
									<div class="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style="animation-delay: 150ms"></div>
									<div class="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style="animation-delay: 300ms"></div>
								</div>
							</div>
						</div>
					</div>

					<!-- Floating badges -->
					<div class="absolute -top-4 -right-4 bg-dark-800 border border-white/10 rounded-xl px-3 py-2 shadow-xl">
						<div class="text-xs text-slate-400">Respuesta en</div>
						<div class="text-lg font-bold text-whatsapp">2.1s</div>
					</div>
					<div class="absolute -bottom-4 -left-4 bg-dark-800 border border-white/10 rounded-xl px-3 py-2 shadow-xl">
						<div class="text-xs text-slate-400">Lead calificado</div>
						<div class="text-lg font-bold text-purple-400">✓ Listo</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- ========== FEATURES ========== -->
<section id="caracteristicas" class="py-24 relative">
	<div class="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent pointer-events-none"></div>
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-16">
			<div class="inline-flex items-center gap-2 bg-purple-700/20 border border-purple-500/30 text-purple-400 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
				Características
			</div>
			<h2 class="section-title">Todo lo que necesita tu equipo de ventas</h2>
			<p class="section-subtitle mx-auto">
				Un agente entrenado para calificar, nutrir y convertir leads en WhatsApp, sin intervención humana.
			</p>
		</div>

		<div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
			{#each features as feature}
				<div class="card group hover:border-purple-500/30 hover:bg-dark-700 transition-all duration-300">
					<div class="w-12 h-12 bg-purple-700/20 border border-purple-500/20 rounded-xl flex items-center justify-center text-purple-400 mb-4 group-hover:bg-purple-700/30 transition-colors">
						{@html feature.icon}
					</div>
					<h3 class="text-lg font-semibold text-white mb-2">{feature.title}</h3>
					<p class="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- ========== CÓMO FUNCIONA ========== -->
<section id="como-funciona" class="py-24">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-16">
			<div class="inline-flex items-center gap-2 bg-purple-700/20 border border-purple-500/30 text-purple-400 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
				Proceso
			</div>
			<h2 class="section-title">Funciona en 4 pasos simples</h2>
			<p class="section-subtitle mx-auto">
				De la configuración a los primeros leads calificados en menos de 24 horas.
			</p>
		</div>

		<div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
			<!-- Connector line (desktop) -->
			<div class="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent"></div>

			{#each steps as step, i}
				<div class="relative flex flex-col items-center text-center">
					<!-- Step number circle -->
					<div class="relative z-10 w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-700 to-purple-500 flex items-center justify-center font-bold text-white text-lg shadow-lg shadow-purple-700/30 mb-6">
						{step.number}
					</div>
					<h3 class="text-lg font-semibold text-white mb-2">{step.title}</h3>
					<p class="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
				</div>
			{/each}
		</div>

		<!-- Integrations -->
		<div class="mt-20 card text-center">
			<p class="text-slate-400 text-sm mb-6 uppercase tracking-widest font-medium">Se integra con tus herramientas</p>
			<div class="flex flex-wrap justify-center gap-8 items-center">
				{#each ['HubSpot', 'Salesforce', 'Pipedrive', 'Zoho', 'Zendesk', 'WhatsApp Business'] as tool}
					<span class="text-slate-500 font-semibold text-sm hover:text-slate-300 transition-colors">{tool}</span>
				{/each}
			</div>
		</div>
	</div>
</section>

<!-- ========== TESTIMONIOS ========== -->
<section id="testimonios" class="py-24 relative">
	<div class="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent pointer-events-none"></div>
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-16">
			<div class="inline-flex items-center gap-2 bg-purple-700/20 border border-purple-500/30 text-purple-400 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
				Testimonios
			</div>
			<h2 class="section-title">Lo que dicen nuestros clientes</h2>
			<p class="section-subtitle mx-auto">
				Empresas de distintos sectores ya están transformando su proceso de ventas.
			</p>
		</div>

		<!-- Metric highlights -->
		<div class="grid sm:grid-cols-3 gap-6 mb-12">
			<div class="card text-center">
				<div class="text-4xl font-bold gradient-text mb-2">+100%</div>
				<div class="text-slate-400 text-sm">leads calificados en el primer mes</div>
			</div>
			<div class="card text-center">
				<div class="text-4xl font-bold text-whatsapp mb-2">3x</div>
				<div class="text-slate-400 text-sm">más conversiones vs. SDRs humanos</div>
			</div>
			<div class="card text-center">
				<div class="text-4xl font-bold gradient-text mb-2">30 días</div>
				<div class="text-slate-400 text-sm">garantía de mejora o reembolso</div>
			</div>
		</div>

		<!-- Testimonial cards -->
		<div class="grid md:grid-cols-3 gap-6">
			{#each testimonials as t}
				<div class="card hover:border-purple-500/20 transition-all duration-300 flex flex-col">
					<!-- Stars -->
					<div class="flex gap-1 mb-4">
						{#each Array(t.stars) as _}
							<svg class="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
								<path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
							</svg>
						{/each}
					</div>

					<p class="text-slate-300 text-sm leading-relaxed flex-1 mb-6">"{t.text}"</p>

					<div class="flex items-center gap-3 pt-4 border-t border-white/10">
						<div class="w-10 h-10 rounded-full bg-gradient-to-br from-purple-700 to-purple-500 flex items-center justify-center text-white text-sm font-bold">
							{t.avatar}
						</div>
						<div>
							<div class="text-white text-sm font-semibold">{t.name}</div>
							<div class="text-slate-500 text-xs">{t.role} · {t.company}</div>
						</div>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- ========== PRICING ========== -->
<section id="precios" class="py-24">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-16">
			<div class="inline-flex items-center gap-2 bg-purple-700/20 border border-purple-500/30 text-purple-400 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
				Precios
			</div>
			<h2 class="section-title">Planes para cada etapa de crecimiento</h2>
			<p class="section-subtitle mx-auto">
				Sin costos ocultos. Cancela cuando quieras. Garantía de resultados en 30 días.
			</p>
		</div>

		<div class="grid md:grid-cols-3 gap-6 items-start">
			{#each plans as plan}
				<div
					class="card relative flex flex-col transition-all duration-300
					{plan.highlight
						? 'border-purple-500/50 bg-gradient-to-b from-purple-900/20 to-dark-800 shadow-xl shadow-purple-700/20 scale-105'
						: 'hover:border-white/20'}"
				>
					{#if plan.highlight}
						<div class="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-700 to-purple-500 text-white text-xs font-bold px-4 py-1.5 rounded-full">
							⭐ MÁS POPULAR
						</div>
					{/if}

					<div class="mb-6">
						<h3 class="text-xl font-bold text-white mb-1">{plan.name}</h3>
						<p class="text-slate-400 text-sm">{plan.desc}</p>
					</div>

					<div class="mb-8">
						{#if plan.price === 'A medida'}
							<span class="text-3xl font-bold text-white">A medida</span>
						{:else}
							<span class="text-slate-400 text-sm">USD</span>
							<span class="text-5xl font-bold text-white">${plan.price}</span>
							<span class="text-slate-400">/mes</span>
						{/if}
					</div>

					<ul class="space-y-3 mb-8 flex-1">
						{#each plan.features as feature}
							<li class="flex items-start gap-2 text-sm text-slate-300">
								<svg class="w-5 h-5 text-whatsapp mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
								</svg>
								{feature}
							</li>
						{/each}
					</ul>

					<a
						href="#demo"
						class="{plan.highlight ? 'btn-primary justify-center' : 'btn-secondary justify-center'} w-full"
					>
						{plan.cta}
					</a>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- ========== CTA FINAL ========== -->
<section id="demo" class="py-24">
	<div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-900/60 to-dark-800 border border-purple-500/20 p-12 text-center">
			<!-- Background glow -->
			<div class="absolute inset-0 bg-gradient-radial from-purple-700/20 to-transparent pointer-events-none"></div>

			<div class="relative z-10">
				<h2 class="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
					¿Listo para dejar de perder<br />
					<span class="gradient-text">leads en WhatsApp?</span>
				</h2>
				<p class="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">
					Agenda una demo de 20 minutos y te mostramos cómo el agente funciona con tu negocio específico. Sin compromiso.
				</p>
				<div class="flex flex-wrap justify-center gap-4">
					<a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" class="btn-primary text-base px-8 py-4">
						<!-- WhatsApp icon -->
						<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
							<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
						</svg>
						Hablar por WhatsApp
					</a>
					<a href="mailto:hola@ventasia.com" class="btn-secondary text-base px-8 py-4">
						Enviar un email
					</a>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- ========== FOOTER ========== -->
<footer class="border-t border-white/10 py-12">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="grid md:grid-cols-4 gap-8 mb-12">
			<!-- Brand -->
			<div class="md:col-span-2">
				<div class="flex items-center gap-2 mb-4">
					<div class="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-700 to-purple-500 flex items-center justify-center">
						<svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
							<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
						</svg>
					</div>
					<span class="text-lg font-bold text-white">VentasIA</span>
				</div>
				<p class="text-slate-400 text-sm leading-relaxed max-w-xs">
					Agente de IA que califica leads en WhatsApp 24/7. Más conversiones, menos trabajo manual.
				</p>
			</div>

			<!-- Links -->
			<div>
				<h4 class="text-white font-semibold mb-4 text-sm">Producto</h4>
				<ul class="space-y-3">
					{#each ['Características', 'Cómo funciona', 'Precios', 'Integraciones'] as link}
						<li><a href="#{link.toLowerCase().replace(/\s/g, '-')}" class="text-slate-400 hover:text-white transition-colors text-sm">{link}</a></li>
					{/each}
				</ul>
			</div>

			<div>
				<h4 class="text-white font-semibold mb-4 text-sm">Empresa</h4>
				<ul class="space-y-3">
					{#each ['Sobre nosotros', 'Blog', 'Casos de éxito', 'Contacto'] as link}
						<li><a href="#" class="text-slate-400 hover:text-white transition-colors text-sm">{link}</a></li>
					{/each}
				</ul>
			</div>
		</div>

		<div class="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
			<p class="text-slate-500 text-sm">© 2025 VentasIA. Todos los derechos reservados.</p>
			<div class="flex gap-6">
				<a href="#" class="text-slate-500 hover:text-white transition-colors text-sm">Privacidad</a>
				<a href="#" class="text-slate-500 hover:text-white transition-colors text-sm">Términos</a>
			</div>
		</div>
	</div>
</footer>
