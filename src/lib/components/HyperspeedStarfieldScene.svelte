<script>
	import { T, useTask } from '@threlte/core';
	import { Float } from '@threlte/extras';
	import ModelAsset from '$lib/components/ModelAsset.svelte';
	import Particles from '$lib/components/Particles.svelte';

	let { mouseX = 0, mouseY = 0, scrollProgress = 0 } = $props();

	let group;
	let modelGroup;
	let t = 0;
	let smoothX = 0;
	let smoothY = 0;

	useTask((delta) => {
		t += delta;
		smoothX += (mouseX - smoothX) * 0.045;
		smoothY += (mouseY - smoothY) * 0.045;

		if (group) {
		// Subtle idle auto-rotate while still responding to mouse left/right.
		group.rotation.y = smoothX * 0.1 + t * 0.3;
			group.rotation.x = -smoothY * 0.09;
		}

		if (modelGroup) {
			const direction = scrollProgress < 0.5 ? 1 : -1;
			const speedBoost = 3 + scrollProgress * 4.2;
			// Stronger visible scroll response for first section.
			const scrollYaw = scrollProgress * 2.1;
			const scrollPitch = scrollProgress * 0.85;
			const scrollRoll = scrollProgress * 1.45 * direction;
			// Continuous zoom in/out pulse.
			const zoomPulse = 1 + Math.sin(t * 1.5) * 0.2;
			const depthPulse = Math.sin(t * 1.2) * 0.35;

			modelGroup.rotation.y = Math.PI + smoothX * 0.55 + scrollYaw;
			modelGroup.rotation.x = -smoothY * 0.35 + Math.sin(t * 0.35) * 0.04 - scrollPitch;
			modelGroup.rotation.z = scrollRoll + Math.sin(t * 0.6) * 0.1;
			modelGroup.rotation.z += delta * 0.38 * speedBoost * direction;

			modelGroup.position.z = -4.2 - scrollProgress * 2.2 + depthPulse;
			modelGroup.position.y = -scrollProgress * 0.5;
			modelGroup.scale.setScalar(zoomPulse + scrollProgress * 0.55);
		}
	});
</script>

<T.Group bind:ref={group}>
	<Particles count={55} spreadX={14} spreadY={9} spreadZ={14} color="#63d9ff" />

	<Float speed={1.0} rotationIntensity={15.12} floatIntensity={2.3}>
		<T.Group bind:ref={modelGroup} position={[0, 0, -4.2]}>
			<ModelAsset
				path="/models/hyperspeed_starfield.glb"
				scale={1.9}
				fitSize={6.8}
				autoCenter={true}
				rotation={[0, Math.PI, 0]}
			/>
		</T.Group>
	</Float>
</T.Group>
