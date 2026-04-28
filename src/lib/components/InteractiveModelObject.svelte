<script>
	import { T, useTask } from '@threlte/core';
	import ModelAsset from '$lib/components/ModelAsset.svelte';

	let { modelPath, autoSpin = true } = $props();

	let root;
	let t = 0;

	useTask((delta) => {
		t += delta;
		if (root && autoSpin) root.rotation.y = Math.sin(t * 0.22) * 0.2;
	});
</script>

<T.Group bind:ref={root}>
	<ModelAsset path={modelPath} scale={1} fitSize={2.8} autoCenter={true} rotation={[0, Math.PI, 0]} />
</T.Group>
