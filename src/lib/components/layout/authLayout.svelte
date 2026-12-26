<script lang="ts">
	import type { Snippet } from 'svelte';
	import { asset } from '$app/paths';
	import MainLayout from './mainLayout.svelte';

	/**
	 * Pantallas de acceso: el logo y su color de fondo ocupan media pantalla (en móvil, una franja
	 * arriba) y el formulario va al lado, alineado a la izquierda.
	 */
	interface Props {
		title: string;
		children: Snippet;
	}

	let { title, children }: Props = $props();
</script>

<MainLayout
	{title}
	class="grid min-h-dvh grid-rows-[auto_1fr] bg-light-one_d lg:grid-cols-2 lg:grid-rows-1 dark:bg-dark-one"
>
	<!-- El fondo es el mismo blanco del logo: la imagen se funde con el panel, también en modo oscuro -->
	<div class="flex items-center justify-center bg-light-one py-4 lg:py-0">
		<img
			src={asset('images/logo_almafit.webp')}
			alt="Almafit, natural como vos"
			width="384"
			height="384"
			class="size-36 object-contain lg:size-112"
		/>
	</div>

	<main class="flex items-start justify-center px-6 py-10 lg:items-center">
		<div class="w-full max-w-sm">
			{@render children()}
		</div>
	</main>
</MainLayout>
