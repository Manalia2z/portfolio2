<script>
	import { T, useTask } from '@threlte/core';
	import Particles from '$lib/components/Particles.svelte';

	let { mouseX = 0, mouseY = 0, scrollProgress = 0 } = $props();

	const ringConfigs = [
		{ radius: 1.35, tube: 0.045, color: '#67dcff', tilt: [0.35, 0.1, 0.0], baseSpeed: 0.45, dir: 1 },
		{ radius: 1.8, tube: 0.05, color: '#8f6fff', tilt: [1.1, 0.4, 0.7], baseSpeed: 0.36, dir: -1 },
		{ radius: 2.35, tube: 0.04, color: '#42d7ff', tilt: [0.1, 1.1, 0.2], baseSpeed: 0.28, dir: 1 },
		{ radius: 2.9, tube: 0.055, color: '#a75dff', tilt: [0.85, 0.15, 1.0], baseSpeed: 0.22, dir: -1 }
	];

	let ringRefs = [];
	let root;
	let core;
	let t = 0;
	let smoothMouseX = 0;
	let smoothMouseY = 0;

	useTask((delta) => {
		t += delta;
		smoothMouseX += (mouseX - smoothMouseX) * 0.055;
		smoothMouseY += (mouseY - smoothMouseY) * 0.055;

		const speedBoost = 1 + scrollProgress * 3.2;

		if (root) {
			root.rotation.y = smoothMouseX * 0.16;
			root.rotation.x = -smoothMouseY * 0.11;
			root.position.z = -1.8 - scrollProgress * 0.8;
		}

		ringRefs.forEach((ring, i) => {
			if (!ring) return;
			const cfg = ringConfigs[i];
			const ringSpeed = cfg.baseSpeed * speedBoost;
			if (!ring.userData.init) {
				ring.rotation.set(cfg.tilt[0], cfg.tilt[1], cfg.tilt[2]);
				ring.userData.init = true;
			}
			ring.rotation.x = cfg.tilt[0] + Math.sin(t * 0.45 + i) * 0.05;
			ring.rotation.y += delta * ringSpeed * cfg.dir;
			ring.rotation.z = cfg.tilt[2] + Math.cos(t * 0.38 + i) * 0.05;
		});

		if (core) {
			const pulse = 1 + Math.sin(t * 2.4) * 0.08;
			const zoomPulse = 1 + scrollProgress * 0.2;
			core.scale.setScalar(pulse * zoomPulse);
		}
	});
</script>

<T.Group bind:ref={root} position={[0, 0, -1.8]}>
	<Particles count={72} spreadX={12} spreadY={8} spreadZ={11} color="#79dcff" />

	{#each ringConfigs as cfg, i}
		<T.Mesh bind:ref={ringRefs[i]}>
			<T.TorusGeometry args={[cfg.radius, cfg.tube, 20, 180]} />
			<T.MeshStandardMaterial
				color={cfg.color}
				emissive={cfg.color}
				emissiveIntensity={1.15}
				metalness={0.7}
				roughness={0.15}
				transparent={true}
				opacity={0.84}
			/>
		</T.Mesh>
	{/each}

	<T.Mesh bind:ref={core}>
		<T.SphereGeometry args={[0.42, 32, 32]} />
		<T.MeshStandardMaterial
			color="#b4e7ff"
			emissive="#53d6ff"
			emissiveIntensity={1.35}
			metalness={0.55}
			roughness={0.12}
		/>
	</T.Mesh>
</T.Group>
