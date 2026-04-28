<script>
	import { T, useTask } from '@threlte/core';
	import Particles from '$lib/components/Particles.svelte';

	let { mouseX = 0, mouseY = 0, scrollProgress = 0 } = $props();

	const DEPTH = 22;
	const GAP = 1.15;
	const frames = Array.from({ length: DEPTH }, (_, i) => ({
		z: -i * GAP,
		scale: 1 + i * 0.16
	}));

	let root;
	let refs = [];
	let t = 0;
	let smoothX = 0;
	let smoothY = 0;

	useTask((delta) => {
		t += delta;
		smoothX += (mouseX - smoothX) * 0.04;
		smoothY += (mouseY - smoothY) * 0.04;

		if (root) {
			root.rotation.y = smoothX * 0.22;
			root.rotation.x = -smoothY * 0.12;
			root.position.z = -3.2 - scrollProgress * 1.4;
		}

		refs.forEach((frame, i) => {
			if (!frame) return;
			frame.rotation.z = Math.sin(t * 0.22 + i * 0.4) * 0.03;
		});
	});
</script>

<T.Group bind:ref={root} position={[0, 0, -3.2]}>
	<Particles count={60} spreadX={14} spreadY={9} spreadZ={20} color="#53cfff" />

	{#each frames as frame, i}
		<T.Mesh bind:ref={refs[i]} position={[0, 0, frame.z]} scale={[frame.scale, frame.scale, 1]}>
			<T.CylinderGeometry args={[0.82, 0.82, 0.08, 3, 1, true]} />
			<T.MeshStandardMaterial
				color={i % 2 === 0 ? '#4dd6ff' : '#8e66ff'}
				emissive={i % 2 === 0 ? '#4dd6ff' : '#8e66ff'}
				emissiveIntensity={0.85}
				metalness={0.68}
				roughness={0.2}
				wireframe={true}
				transparent={true}
				opacity={0.72}
			/>
		</T.Mesh>
	{/each}

	<T.Mesh position={[0, 0, -DEPTH * GAP - 1]}>
		<T.ConeGeometry args={[0.55, 0.65, 3]} />
		<T.MeshStandardMaterial color="#7ce9ff" emissive="#53d6ff" emissiveIntensity={1.2} roughness={0.12} metalness={0.7} />
	</T.Mesh>
</T.Group>
