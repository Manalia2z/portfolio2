<script>
	import { T, useTask } from '@threlte/core';
	import { useGltf } from '@threlte/extras';
	import { onMount } from 'svelte';

	const laptop = useGltf('/models/laptop.glb');
	const baseY = -1.7;
	const baseScale = 0.42;

	let group;
	let scrollY = 0;
	let t = 0;

	onMount(() => {
		const fn = () => (scrollY = window.scrollY);
		window.addEventListener('scroll', fn);

		return () => window.removeEventListener('scroll', fn);
	});

	useTask((delta) => {
		t += delta;

		if (group) {
			group.rotation.y = 0.5 + scrollY * 0.002;
			group.rotation.x = 0.1;
			group.position.y = baseY + Math.sin(t) * 0.06;
		}
	});
</script>

<T.Group
	bind:ref={group}
	position={[0, baseY, -2.6]}
	scale={baseScale}
	rotation={[0.1, 0.5, 0]}
>
	{#await laptop}
		<T.Group />
	{:then model}
		<T is={model.scene} />
	{/await}

	<!-- Hologram Panel 1 -->
	<T.Mesh position={[-1.6, 2.2, 0]}>
		<T.PlaneGeometry args={[1.4, 0.55]} />
		<T.MeshBasicMaterial color="#00eaff" transparent opacity={0.35} />
	</T.Mesh>

	<!-- Hologram Panel 2 -->
	<T.Mesh position={[0, 2.8, 0]}>
		<T.PlaneGeometry args={[1.8, 0.55]} />
		<T.MeshBasicMaterial color="#9d4dff" transparent opacity={0.30} />
	</T.Mesh>

	<!-- Hologram Panel 3 -->
	<T.Mesh position={[1.7, 2.1, 0]}>
		<T.PlaneGeometry args={[1.5, 0.55]} />
		<T.MeshBasicMaterial color="#00ff99" transparent opacity={0.30} />
	</T.Mesh>
</T.Group>