<script>
	import { T } from '@threlte/core';
	import { useGltf } from '@threlte/extras';
	import { Box3, Group, Vector3 } from 'three';

	let {
		path,
		scale = 1,
		position = [0, 0, 0],
		rotation = [0, 0, 0],
		autoCenter = true,
		fitSize = 0
	} = $props();

	const modelPromise = useGltf(path).then((loaded) => {
		const scene = loaded.scene.clone(true);

		if (!autoCenter) {
			return { scene };
		}

		const box = new Box3().setFromObject(scene);
		if (box.isEmpty()) {
			return { scene };
		}

		const center = new Vector3();
		box.getCenter(center);
		scene.position.sub(center);

		if (fitSize > 0) {
			const size = new Vector3();
			box.getSize(size);
			const maxDim = Math.max(size.x, size.y, size.z);
			if (maxDim > 0) {
				const normalize = fitSize / maxDim;
				scene.scale.setScalar(normalize);
			}
		}

		const wrapper = new Group();
		wrapper.add(scene);
		return { scene: wrapper };
	});
</script>

{#await modelPromise}
	<T.Group />
{:then model}
	<T is={model.scene} {scale} {position} {rotation} />
{:catch}
	<T.Mesh {position} {rotation} scale={scale}>
		<T.IcosahedronGeometry args={[0.75, 1]} />
		<T.MeshStandardMaterial color="#73dbff" emissive="#53d6ff" emissiveIntensity={0.9} roughness={0.24} metalness={0.58} />
	</T.Mesh>
{/await}
