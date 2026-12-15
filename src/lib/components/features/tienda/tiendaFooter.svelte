<script lang="ts">
	// import { resolve } from '$app/paths';
	import { LegalLinks } from '#lib/components/features/legal/index.ts';
	import type { TiendaConfigPublica } from '#lib/interfaces/index.ts';
	import { horarioOrdenado, redSocialNombre, whatsappUrl } from '#lib/utils/index.ts';
	import TiendaLogo from './tiendaLogo.svelte';

	interface Props {
		tienda: TiendaConfigPublica;
	}

	let { tienda }: Props = $props();

	const whatsapp = $derived(whatsappUrl(tienda.whatsapp));
	const horario = $derived(horarioOrdenado(tienda.horario));
	const redes = $derived(
		Object.entries(tienda.redes_sociales ?? {}).filter(([, url]) => /^https?:\/\//.test(url))
	);
	const telefonoHref = $derived(
		tienda.telefono ? `tel:${tienda.telefono.replace(/\s/g, '')}` : null
	);
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -- enlaces externos (redes, mapa, wa.me, tel:, mailto:) -->
<footer
	id="contacto"
	class="mt-24 border-t border-light-oro/40 px-4 pt-12 pb-10 text-editorial md:px-10 xl:px-12 dark:border-dark-oro/30"
>
	<!-- Marca: el único lugar con logo visible en todas las páginas y tamaños -->
	<div class="mb-12 flex flex-col items-start gap-4">
		{#if tienda.logo_url}
			<TiendaLogo {tienda} class="max-h-24 max-w-56" />
		{:else}
			<p class="font-editorial text-2xl tracking-[0.08em] text-light-three dark:text-dark-three">
				{tienda.nombre_tienda}
			</p>
		{/if}
		{#if tienda.descripcion}
			<p class="max-w-md text-sm leading-relaxed text-light-two_d dark:text-dark-two_d">
				{tienda.descripcion}
			</p>
		{/if}
	</div>

	<div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
		<section aria-labelledby="footer-contacto">
			<h2 id="footer-contacto" class="mb-4 font-semibold">Contacto</h2>
			<ul class="space-y-2">
				{#if whatsapp}
					<li>
						<a href={whatsapp} target="_blank" rel="noopener" class="hover:underline"
							>WhatsApp {tienda.whatsapp}</a
						>
					</li>
				{/if}
				{#if telefonoHref}
					<li>
						<a href={telefonoHref} class="hover:underline">Tel. {tienda.telefono}</a>
					</li>
				{/if}
				{#if tienda.email_contacto}
					<li>
						<a href="mailto:{tienda.email_contacto}" class="hover:underline">
							{tienda.email_contacto}
						</a>
					</li>
				{/if}
			</ul>
		</section>

		{#if tienda.direccion || tienda.ciudad}
			<section aria-labelledby="footer-tienda">
				<h2 id="footer-tienda" class="mb-4 font-semibold">Tienda</h2>
				<address class="space-y-2 not-italic">
					{#if tienda.direccion}<p>{tienda.direccion}</p>{/if}
					{#if tienda.ciudad}<p>{tienda.ciudad}</p>{/if}
					{#if tienda.map_url}
						<p>
							<a
								href={tienda.map_url}
								target="_blank"
								rel="noopener"
								class="underline underline-offset-4"
							>
								Ver en el mapa
							</a>
						</p>
					{/if}
				</address>
			</section>
		{/if}

		{#if horario.length > 0}
			<section aria-labelledby="footer-horario">
				<h2 id="footer-horario" class="mb-4 font-semibold">Horario</h2>
				<dl class="space-y-2">
					{#each horario as { dia, label, horas } (dia)}
						<div class="flex justify-between gap-4 sm:max-w-56">
							<dt>{label}</dt>
							<dd class="tabular-nums">{horas}</dd>
						</div>
					{/each}
				</dl>
			</section>
		{/if}

		{#if redes.length > 0}
			<section aria-labelledby="footer-redes">
				<h2 id="footer-redes" class="mb-4 font-semibold">Seguinos</h2>
				<ul class="space-y-2">
					{#each redes as [red, url] (red)}
						<li>
							<a href={url} target="_blank" rel="noopener me" class="hover:underline"
								>{redSocialNombre(red)}</a
							>
						</li>
					{/each}
				</ul>
			</section>
		{/if}
	</div>

	<div
		class="mt-14 flex flex-col items-center justify-between gap-4 text-light-two_d sm:flex-row dark:text-dark-two_d"
	>
		<p>© {new Date().getFullYear()} {tienda.nombre_tienda}</p>
		<LegalLinks />
	</div>
</footer>
