<script>
	import { T, useTask } from '@threlte/core';

	let {
		count = 70,
		spreadX = 11,
		spreadY = 7,
		spreadZ = 9,
		color = '#79dcff'
	} = $props();

	const particles = Array.from({ length: count }, () => ({
		baseX: (Math.random() - 0.5) * spreadX,
		baseY: (Math.random() - 0.5) * spreadY,
		baseZ: (Math.random() - 0.5) * spreadZ,
		size: 0.012 + Math.random() * 0.03,
		speed: 0.2 + Math.random() * 0.8,
		drift: 0.07 + Math.random() * 0.2,
		phase: Math.random() * Math.PI * 2
	}));

	let refs = [];
	let t = 0;

	useTask((delta) => {
		t += delta;

		refs.forEach((p, i) => {
			if (!p) return;
			const cfg = particles[i];
			const time = t * cfg.speed + cfg.phase;

			p.position.x = cfg.baseX + Math.sin(time * 0.7) * cfg.drift;
			p.position.y = cfg.baseY + Math.cos(time * 1.1) * cfg.drift * 1.1;
			p.position.z = cfg.baseZ + Math.sin(time * 0.45) * cfg.drift * 1.4;

			const pulse = 0.65 + Math.sin(time * 2.2) * 0.35;
			p.scale.setScalar(0.8 + pulse * 0.5);

			const mat = p.material;
			if (mat && 'opacity' in mat) {
				mat.opacity = 0.25 + pulse * 0.65;
			}
		});
	});
</script>

{#each particles as p, i}
	<T.Mesh bind:ref={refs[i]} position={[p.baseX, p.baseY, p.baseZ]}>
		<T.SphereGeometry args={[p.size, 8, 8]} />
		<T.MeshBasicMaterial color={color} transparent={true} opacity={0.6} depthWrite={false} />
	</T.Mesh>
{/each}