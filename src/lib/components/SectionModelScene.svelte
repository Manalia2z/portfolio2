<script>
	import { T, useTask } from '@threlte/core';
	import { Float } from '@threlte/extras';
	import ModelAsset from '$lib/components/ModelAsset.svelte';
	import Particles from '$lib/components/Particles.svelte';

	let { modelPath, mouseX = 0, mouseY = 0, scrollProgress = 0 } = $props();

	let group;
	let t = 0;
	let smoothX = 0;
	let smoothY = 0;

	useTask((delta) => {
		t += delta;
		smoothX += (mouseX - smoothX) * 0.05;
		smoothY += (mouseY - smoothY) * 0.05;

		if (!group) return;
		group.rotation.y = smoothX * 0.18 + Math.sin(t * 0.2) * 0.06;
		group.rotation.x = -smoothY * 0.1;
		group.position.z = -2.2 - scrollProgress * 0.8;
	});
</script>

<T.Group bind:ref={group} position={[0, -0.4, -2.2]}>
	<Particles count={60} spreadX={12} spreadY={8} spreadZ={10} color="#66daff" />

	<Float speed={1.3} rotationIntensity={0.2} floatIntensity={0.55}>
		{#key modelPath}
			<ModelAsset path={modelPath} scale={1.35} position={[0, 0, 0]} rotation={[0, Math.PI * 0.2, 0]} />
		{/key}
	</Float>
</T.Group>
