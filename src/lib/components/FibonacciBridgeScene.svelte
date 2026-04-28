<script>
	import { T, useTask } from '@threlte/core';
	import { Float } from '@threlte/extras';
	import ModelAsset from '$lib/components/ModelAsset.svelte';

	let { progress = 0, mouseX = 0, mouseY = 0 } = $props();

	let root;
	let t = 0;
	let smoothX = 0;
	let smoothY = 0;
let introProgress = 0;
let smoothScale = 0.9;

const smoothstep = (edge0, edge1, value) => {
	const x = Math.max(0, Math.min(1, (value - edge0) / Math.max(edge1 - edge0, 0.0001)));
	return x * x * (3 - 2 * x);
};

	useTask((delta) => {
		t += delta;
		smoothX += (mouseX - smoothX) * 0.05;
		smoothY += (mouseY - smoothY) * 0.05;

		if (!root) return;

	// Smooth in/out so bridge appears and exits without abrupt jumps.
	introProgress = Math.min(1.5, introProgress + delta * 1.15);
	const edgeIn = smoothstep(0, 0.14, progress);
	const edgeOut = smoothstep(0, 0.14, 1 - progress);
	const edgeBlend = edgeIn * edgeOut;

	// Subtle idle auto-rotate; mouse still controls left/right tilt.
	const spinY = 0.08 + progress * 0.14;
	root.rotation.y += delta * spinY;
	root.rotation.x = -smoothY * 0.16 + Math.sin(t * 0.35) * 0.02;
	root.rotation.z = smoothX * 0.15 + Math.sin(t * 0.28) * 0.015;

		root.position.y = 0.1 - progress * 0.45;
		root.position.z = -2.8 + Math.sin(t * 0.7) * 0.2 - progress * 0.5;
	const targetScale = (1.35 + progress * 0.55) * (0.88 + introProgress * 0.12) * (0.86 + edgeBlend * 0.14);
	smoothScale += (targetScale - smoothScale) * Math.min(1, delta * 6);
	root.scale.setScalar(smoothScale);
	});
</script>

<T.Group bind:ref={root} position={[0, 0.1, -2.8]}>
	<Float speed={0.72} rotationIntensity={0.15} floatIntensity={0.24}>
		<ModelAsset
			path="/models/fibonacci_sphere.glb"
			scale={1.7}
			fitSize={5.6}
			autoCenter={true}
			rotation={[0, Math.PI * 0.2, 0]}
		/>
	</Float>
</T.Group>
