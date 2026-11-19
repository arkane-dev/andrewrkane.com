<!-- A citation string where *asterisks* mark italics (book and journal titles). -->
<script lang="ts">
	let { text }: { text: string } = $props();
	const parts = $derived(text.split('*'));
</script>

{#each parts as p, i (i)}{#if i % 2}<em>{p}</em>{:else}{p}{/if}{/each}
