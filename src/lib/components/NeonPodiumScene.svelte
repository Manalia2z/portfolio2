<script>
	import { T, useTask } from '@threlte/core';
	import Particles from '$lib/components/Particles.svelte';

	let { mouseX = 0, mouseY = 0, scrollProgress = 0 } = $props();

	let root;
	let core;
	let t = 0;
	let smoothX = 0;
	let smoothY = 0;

	useTask((delta) => {
		t += delta;
		smoothX += (mouseX - smoothX) * 0.05;
		smoothY += (mouseY - smoothY) * 0.05;

		if (root) {
			root.rotation.y = smoothX * 0.12;
			root.rotation.x = -smoothY * 0.08;
			root.position.z = -1.2 - scrollProgress * 0.5;
		}

		if (core) {
			const pulse = 1 + Math.sin(t * 2) * 0.06;
			core.scale.setScalar(pulse + scrollProgress * 0.12);
		}
	});
</script>

<T.Group bind:ref={root} position={[0, -0.2, -1.2]}>
	<Particles count={55} spreadX={9} spreadY={6} spreadZ={8} color="#79dcff" />

	<T.Mesh position={[0, -1.45, 0]}>
		<T.CylinderGeometry args={[1.35, 1.5, 0.45, 64]} />
		<T.MeshStandardMaterial color="#311634" emissive="#612e67" emissiveIntensity={0.55} metalness={0.5} roughness={0.3} />
	</T.Mesh>

	<T.Mesh rotation={[Math.PI / 2, 0, 0]}>
		<T.TorusGeometry args={[2.2, 0.05, 22, 220]} />
		<T.MeshStandardMaterial color="#57d8ff" emissive="#57d8ff" emissiveIntensity={1.25} roughness={0.2} metalness={0.7} />
	</T.Mesh>

	<T.Mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.05]}>
		<T.TorusGeometry args={[1.55, 0.045, 20, 180]} />
		<T.MeshStandardMaterial color="#ff74d3" emissive="#ff74d3" emissiveIntensity={1.15} roughness={0.25} metalness={0.6} />
	</T.Mesh>

	<T.Mesh bind:ref={core} position={[0, -0.55, 0.15]}>
		<T.SphereGeometry args={[0.35, 28, 28]} />
		<T.MeshStandardMaterial color="#ffd9ff" emissive="#c77eff" emissiveIntensity={1.35} roughness={0.15} metalness={0.45} />
	</T.Mesh>
</T.Group>
