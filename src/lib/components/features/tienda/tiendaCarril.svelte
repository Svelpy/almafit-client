<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { Attachment } from 'svelte/attachments';
	import { ChevronLeftIcon, ChevronRightIcon } from '#lib/icons/outline/index.ts';
	import { duracion } from '#lib/utils/index.ts';

	interface Props {
		/** Qué se recorre, para el nombre de las flechas ("sabores", "tamaños") */
		nombre: string;
		/** Los `<li>` de la fila */
		children: Snippet;
		class?: string;
		/** Clases de la lista (separación entre elementos) */
		listaClass?: string;
	}

	let { nombre, children, class: className, listaClass }: Props = $props();

	let lista: HTMLUListElement | undefined;
	let hayAntes = $state(false);
	let hayDespues = $state(false);

	// Se desvanece solo el borde hacia el que queda algo por ver
	const mascara = $derived(
		hayAntes || hayDespues
			? `linear-gradient(to right, ${hayAntes ? 'transparent, black 3rem' : 'black'}, ${hayDespues ? 'black calc(100% - 3rem), transparent' : 'black'})`
			: undefined
	);

	function medir() {
		if (!lista) return;
		hayAntes = lista.scrollLeft > 1;
		hayDespues = lista.scrollLeft + lista.clientWidth < lista.scrollWidth - 1;
	}

	const carril: Attachment<HTMLUListElement> = (nodo) => {
		lista = nodo;
		// Al abrir un enlace filtrado, el elegido tiene que verse (sin mover la página)
		const elegido = nodo.querySelector('[aria-current="true"]');
		if (elegido) {
			const sobra = elegido.getBoundingClientRect().right - nodo.getBoundingClientRect().right;
			if (sobra > 0) nodo.scrollLeft = sobra + 48;
		}
		medir();
		const observador = new ResizeObserver(medir);
		observador.observe(nodo);
		// La fuente cambia el ancho del contenido sin cambiar el de la lista
		document.fonts.ready.then(medir);
		return () => observador.disconnect();
	};

	function avanzar(sentido: 1 | -1) {
		lista?.scrollBy({
			left: sentido * lista.clientWidth * 0.8,
			behavior: duracion(1) ? 'smooth' : 'auto'
		});
	}

	const FLECHA =
		'absolute top-1/2 z-10 hidden size-9 -translate-y-1/2 items-center justify-center rounded-full border border-light-two/15 bg-light-one text-light-three shadow-md shadow-light-black/10 hover:border-light-three focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-accent md:flex dark:border-dark-two/20 dark:bg-dark-one dark:text-dark-three';
</script>

<div class={['relative min-w-0', className]}>
	<!-- El relleno deja lugar al aro de selección y al foco, que el scroll recortaría -->
	<ul
		{@attach carril}
		onscroll={medir}
		class={[
			'scrollbar-hide flex snap-x scroll-px-4 overflow-x-auto px-4 py-2 md:scroll-px-1.5 md:px-1.5',
			listaClass
		]}
		style:mask-image={mascara}
	>
		{@render children()}
	</ul>
	{#if hayAntes}
		<button
			type="button"
			onclick={() => avanzar(-1)}
			aria-label="Ver {nombre} anteriores"
			class={[FLECHA, 'left-0']}
		>
			<ChevronLeftIcon class="size-5" />
		</button>
	{/if}
	{#if hayDespues}
		<button
			type="button"
			onclick={() => avanzar(1)}
			aria-label="Ver más {nombre}"
			class={[FLECHA, 'right-0']}
		>
			<ChevronRightIcon class="size-5" />
		</button>
	{/if}
</div>
