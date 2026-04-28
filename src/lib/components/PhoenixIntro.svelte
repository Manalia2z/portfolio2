<script>
	import { T, useTask } from '@threlte/core';
	import { Float, useGltf } from '@threlte/extras';

	const birdModel = useGltf('/models/phoenix_bird2.glb');

	let bird;
	let t = 0;

	useTask((delta) => {
		t += delta;

		if (!bird) return;
		// Keep bird stable directly above loader text.
		bird.position.y = Math.sin(t * 0.9) * 0.03;
		bird.rotation.y = Math.sin(t * 0.35) * 0.05;
	});
</script>

<T.Group>
	<T.AmbientLight intensity={0.85} />
	<T.PointLight position={[0, 2.2, 3]} intensity={2.4} color="#ff9548" />
	<T.PointLight position={[2.5, -1, 2]} intensity={1.8} color="#57d8ff" />

	<Float speed={0.45} rotationIntensity={0.03} floatIntensity={0.12}>
		<T.Group bind:ref={bird} position={[0, 0.02, -1.6]}>
			{#await birdModel}
				<T.Mesh>
					<T.BoxGeometry args={[0.2, 0.2, 0.2]} />
					<T.MeshStandardMaterial color="#ff9b66" emissive="#ff7f50" emissiveIntensity={0.8} />
				</T.Mesh>
			{:then loadedModel}
				<T is={loadedModel.scene} scale={0.26} rotation={[0, Math.PI, 0]} />
			{:catch}
				<T.Mesh>
					<T.BoxGeometry args={[0.2, 0.2, 0.2]} />
					<T.MeshStandardMaterial color="#ff9b66" emissive="#ff7f50" emissiveIntensity={0.8} />
				</T.Mesh>
			{/await}
		</T.Group>
	</Float>
</T.Group>
