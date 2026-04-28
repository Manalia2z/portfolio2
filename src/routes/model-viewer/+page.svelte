<script>
	import { MODEL_CATALOG } from '$lib/modelCatalog';
</script>

<main class="page">
	<h1>Model Viewer</h1>
	<p>Open any model in an isolated interactive page.</p>

	<div class="grid">
		{#each MODEL_CATALOG as model}
			<a class="card" href={`/model-viewer/${model.slug}`}>
				<strong>{model.title}</strong>
				<span>{model.path}</span>
			</a>
		{/each}
	</div>
</main>

<style>
	.page {
		padding: 28px 8%;
		color: #e8f3ff;
	}

	h1 {
		margin: 0 0 8px;
	}

	p {
		margin: 0 0 18px;
		color: #b2c4db;
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
		gap: 12px;
	}

	.card {
		display: block;
		padding: 14px;
		border-radius: 12px;
		background: rgba(13, 19, 30, 0.92);
		border: 1px solid rgba(124, 227, 255, 0.22);
		color: #e9f8ff;
		text-decoration: none;
	}

	.card span {
		display: block;
		margin-top: 6px;
		color: #93aacc;
		font-size: 12px;
		word-break: break-all;
	}
</style>
