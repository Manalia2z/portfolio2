<script>
	import { T, useTask } from '@threlte/core';
	import { Float } from '@threlte/extras';
	import ModelAsset from '$lib/components/ModelAsset.svelte';

	let { progress = 0, scrollY = 0, mouseX = 0, mouseY = 0 } = $props();

	let root;
	let t = 0;
	let smoothX = 0;
	let smoothY = 0;
let introProgress = 0;
let smoothScale = 0.84;

	useTask((delta) => {
		t += delta;
		smoothX += (mouseX - smoothX) * 0.045;
		smoothY += (mouseY - smoothY) * 0.045;

		if (!root) return;

	// Ease-in on first appearance so the model doesn't pop in abruptly.
	introProgress = Math.min(1, introProgress + delta * 1.1);

		const scrollWave = Math.sin(scrollY * 0.0028) * 0.06;
		root.rotation.y += delta * (0.06 + progress * 0.08);
		root.rotation.x = -smoothY * 0.12 + Math.sin(t * 0.35) * 0.03 + scrollWave;
		root.rotation.z = smoothX * 0.1 + Math.sin(t * 0.26) * 0.02;

		root.position.y = -0.32 + Math.sin(t * 0.4) * 0.07 - progress * 0.18;
		root.position.z = -3.45 + Math.sin(t * 0.32) * 0.14 - progress * 0.36;
	const targetScale = (0.98 + progress * 0.26) * (0.86 + introProgress * 0.14);
	smoothScale += (targetScale - smoothScale) * Math.min(1, delta * 6);
	root.scale.setScalar(smoothScale);
	});
</script>

<T.Group bind:ref={root} position={[0, -0.32, -3.45]}>
	<Float speed={1.05} rotationIntensity={0.14} floatIntensity={0.2}>
		<ModelAsset
			path="/models/geometry_texture_effect_spheres.glb"
			scale={1.35}
			fitSize={5.8}
			autoCenter={true}
			rotation={[0, Math.PI * 0.1, 0]}
		/>
	</Float>
</T.Group>
