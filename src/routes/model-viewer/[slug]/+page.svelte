<script lang="ts">
	import InteractiveModelViewer from '$lib/components/InteractiveModelViewer.svelte';

	let { data } = $props();
</script>

<main class="page">
	<a class="back" href="/model-viewer">← All Models</a>
	<h1>{data.model.title}</h1>
	<p class="path">{data.model.path}</p>

	<InteractiveModelViewer modelPath={data.model.path} title={data.model.title} />
</main>

<style>
	.page {
		padding: 24px 7%;
		color: #eaf5ff;
	}

	.back {
		color: #8de8ff;
		text-decoration: none;
		font-size: 14px;
	}

	h1 {
		margin: 8px 0 6px;
		font-size: clamp(1.6rem, 3.6vw, 2.3rem);
	}

	.path {
		margin: 0 0 16px;
		color: #9ab1ce;
		font-size: 13px;
	}
</style>
