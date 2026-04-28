<script>
	import { T, useTask } from '@threlte/core';
	import { Float, useGltf } from '@threlte/extras';
	import { AnimationMixer } from 'three';

	let { mouseX = 0, mouseY = 0, hovered = false } = $props();
	const staribbonAssetPromise = useGltf('/models/staribbon.glb');

	let group;
	let modelRef;
	let staribbonAsset = null;
	let mixer = null;
	let t = 0;
	let smoothX = 0;
	let smoothY = 0;

	staribbonAssetPromise
		.then((asset) => {
			staribbonAsset = asset;
		})
		.catch(() => {});

	useTask((delta) => {
		t += delta;
		smoothX += (mouseX - smoothX) * 0.05;
		smoothY += (mouseY - smoothY) * 0.05;

		if (!mixer && modelRef && staribbonAsset?.animations?.length) {
			mixer = new AnimationMixer(modelRef);
			for (const clip of staribbonAsset.animations) {
				mixer.clipAction(clip).play();
			}
		}
		if (mixer) mixer.update(delta);

		if (!group) return;
		const idleSpin = hovered ? 0.18 : 0.08;
		group.rotation.y += delta * idleSpin;
		group.rotation.y += smoothX * 0.02;
		group.rotation.x = -smoothY * 0.07;
		group.rotation.z = Math.sin(t * 0.32) * 0.02;
	});
</script>

<T.Group bind:ref={group} position={[0, 0, 4.1]}>
	<Float speed={0.55} rotationIntensity={hovered ? 0.2 : 0.1} floatIntensity={0.16}>
		{#await staribbonAssetPromise}
			<T.Mesh>
				<T.IcosahedronGeometry args={[0.5, 1]} />
				<T.MeshStandardMaterial color="#8fdfff" emissive="#5fcfff" emissiveIntensity={0.8} />
			</T.Mesh>
		{:then asset}
			<T is={asset.scene} bind:ref={modelRef} scale={1.35} rotation={[2.03, Math.PI * 0.2, 4]} />
		{:catch}
			<T.Mesh>
				<T.IcosahedronGeometry args={[0.5, 1]} />
				<T.MeshStandardMaterial color="#8fdfff" emissive="#5fcfff" emissiveIntensity={2.8} />
			</T.Mesh>
		{/await}
	</Float>
</T.Group>
