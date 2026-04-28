<script>
	import { T, useTask } from '@threlte/core';
	import Particles from '$lib/components/Particles.svelte';

	let { mouseX = 0, mouseY = 0, scrollProgress = 0 } = $props();

	const rings = [
		{ y: 1.15, r: 2.35, tube: 0.06, c: '#7ce9ff', s: 0.26, dir: 1 },
		{ y: 0.75, r: 1.95, tube: 0.045, c: '#4ddcff', s: 0.34, dir: -1 },
		{ y: 0.35, r: 1.6, tube: 0.04, c: '#f07bff', s: 0.43, dir: 1 },
		{ y: -0.05, r: 1.28, tube: 0.038, c: '#78beff', s: 0.52, dir: -1 },
		{ y: -0.45, r: 0.95, tube: 0.03, c: '#9e7bff', s: 0.6, dir: 1 }
	];

	let root;
	let refs = [];
	let t = 0;
	let smoothX = 0;
	let smoothY = 0;

	useTask((delta) => {
		t += delta;
		smoothX += (mouseX - smoothX) * 0.06;
		smoothY += (mouseY - smoothY) * 0.06;
		const boost = 1 + scrollProgress * 2.5;

		if (root) {
			root.rotation.y = smoothX * 0.2;
			root.rotation.x = -smoothY * 0.1;
			root.position.z = -1.5 - scrollProgress * 0.75;
		}

		refs.forEach((ring, i) => {
			if (!ring) return;
			const cfg = rings[i];
			ring.rotation.z += delta * cfg.s * cfg.dir * boost;
			ring.position.y = cfg.y + Math.sin(t * 1.1 + i) * 0.04;
		});
	});
</script>

<T.Group bind:ref={root} position={[0, 0, -1.5]}>
	<Particles count={70} spreadX={11} spreadY={7} spreadZ={10} color="#74d8ff" />

	{#each rings as ring, i}
		<T.Mesh bind:ref={refs[i]} position={[0, ring.y, 0]} rotation={[Math.PI / 2, 0, 0]}>
			<T.TorusGeometry args={[ring.r, ring.tube, 18, 190]} />
			<T.MeshStandardMaterial color={ring.c} emissive={ring.c} emissiveIntensity={1.2} roughness={0.18} metalness={0.68} transparent={true} opacity={0.86} />
		</T.Mesh>
	{/each}

	<T.Mesh position={[0, -0.9, 0]}>
		<T.CylinderGeometry args={[1.65, 1.95, 0.26, 72]} />
		<T.MeshStandardMaterial color="#20172a" emissive="#4d2e74" emissiveIntensity={0.55} roughness={0.4} metalness={0.45} />
	</T.Mesh>
</T.Group>
