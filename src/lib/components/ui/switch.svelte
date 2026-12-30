<script lang="ts">
	interface Props {
		label: string;
		/** Qué pasa al activarlo */
		description?: string;
		checked?: boolean;
		disabled?: boolean;
		class?: string;
	}

	let {
		label,
		description,
		checked = $bindable(false),
		disabled = false,
		class: className = ''
	}: Props = $props();

	const id = $props.id();
</script>

<label
	class={[
		'flex min-h-9 items-start gap-3',
		disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer',
		className
	]}
>
	<span class="relative mt-0.5 inline-flex shrink-0">
		<input
			type="checkbox"
			role="switch"
			bind:checked
			{disabled}
			aria-labelledby="{id}-label"
			aria-describedby={description ? `${id}-descripcion` : undefined}
			class="peer sr-only"
		/>
		<span
			class="block h-6 w-11 bg-light-four transition-colors peer-checked:bg-light-three peer-focus-visible:ring-2 peer-focus-visible:ring-light-three peer-focus-visible:ring-offset-2 dark:bg-dark-four dark:peer-checked:bg-dark-three dark:peer-focus-visible:ring-dark-three dark:peer-focus-visible:ring-offset-dark-one"
			aria-hidden="true"
		></span>
		<span
			class="pointer-events-none absolute top-0.5 left-0.5 size-5 bg-light-one transition-transform peer-checked:translate-x-5 motion-reduce:transition-none dark:bg-dark-one"
			aria-hidden="true"
		></span>
	</span>
	<span class="min-w-0">
		<span id="{id}-label" class="block text-sm font-medium text-light-two dark:text-dark-two">
			{label}
		</span>
		{#if description}
			<span id="{id}-descripcion" class="block text-xs text-light-two_d dark:text-dark-two_d">
				{description}
			</span>
		{/if}
	</span>
</label>
