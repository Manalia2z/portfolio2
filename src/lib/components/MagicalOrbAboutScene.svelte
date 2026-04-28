<script>
	import { T, useTask } from '@threlte/core';
	import { Float, useGltf } from '@threlte/extras';
	import { AnimationMixer } from 'three';

	let { mouseX = 0, mouseY = 0, hovered = false } = $props();
	const orbAssetPromise = useGltf('/models/magical_orb.glb');

	let group;
	let modelRef;
	let orbAsset = null;
	let mixer = null;
	let t = 0;
	let smoothX = 0;
	let smoothY = 0;

	orbAssetPromise
		.then((asset) => {
			orbAsset = asset;
		})
		.catch(() => {});

	useTask((delta) => {
		t += delta;
		smoothX += (mouseX - smoothX) * 0.05;
		smoothY += (mouseY - smoothY) * 0.05;

		if (!mixer && modelRef && orbAsset?.animations?.length) {
			mixer = new AnimationMixer(modelRef);
			for (const clip of orbAsset.animations) {
				mixer.clipAction(clip).play();
			}
		}
		if (mixer) mixer.update(delta);

		if (!group) return;
		group.rotation.y += delta * (hovered ? 0.22 : 0.12);
		group.rotation.y += smoothX * 0.02;
		group.rotation.x = -smoothY * 0.06;

		const pulse = 1 + Math.sin(t * 1.5) * 0.08;
		group.scale.setScalar(pulse);
	});
</script>

<T.Group bind:ref={group} position={[0, 0, -0.2]}>
	<Float speed={0.7} rotationIntensity={hovered ? 0.9 : 0.1} floatIntensity={0.14}>
		{#await orbAssetPromise}
			<T.Mesh>
				<T.IcosahedronGeometry args={[0.48, 1]} />
				<T.MeshStandardMaterial color="#9be8ff" emissive="#56c9ff" emissiveIntensity={1.1} />
			</T.Mesh>
		{:then asset}
			<T is={asset.scene} bind:ref={modelRef} scale={2.15} position={[-1, 0, -0.001]} rotation={[0, Math.PI * 0.15, 0]} />
		{:catch}
			<T.Mesh>
				<T.IcosahedronGeometry args={[0.48, 1]} />
				<T.MeshStandardMaterial color="#9be8ff" emissive="#56c9ff" emissiveIntensity={1.1} />
			</T.Mesh>
		{/await}
	</Float>
</T.Group>
