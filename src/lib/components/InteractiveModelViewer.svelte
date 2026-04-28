<script>
	import { Canvas, T } from '@threlte/core';
	import { OrbitControls } from '@threlte/extras';
	import InteractiveModelObject from '$lib/components/InteractiveModelObject.svelte';

	let { modelPath, title = 'Model' } = $props();

	let autoSpin = true;
</script>

<div class="viewerWrap">
	<Canvas>
		<T.PerspectiveCamera makeDefault position={[0, 0, 5.5]} />
		<OrbitControls
			enableRotate={true}
			enableZoom={true}
			enablePan={true}
			enableDamping={true}
			dampingFactor={0.08}
			rotateSpeed={0.9}
			zoomSpeed={0.85}
			panSpeed={0.8}
		/>

		<T.AmbientLight intensity={0.5} />
		<T.HemisphereLight args={['#8fd8ff', '#09060f', 0.9]} />
		<T.DirectionalLight position={[1.8, 2.2, 2.4]} intensity={2.1} color="#eefaff" />
		<T.PointLight position={[2.2, 0.4, 2.1]} intensity={2.4} color="#5fcfff" />
		<T.PointLight position={[-1.8, -0.4, 1.8]} intensity={1.9} color="#8b67ff" />

		<InteractiveModelObject {modelPath} {autoSpin} />
	</Canvas>

	<div class="hud">
		<strong>{title}</strong>
		<span>Drag: rotate | Wheel: zoom | Right-drag: pan</span>
		<button on:click={() => (autoSpin = !autoSpin)}>
			{autoSpin ? 'Auto Spin: ON' : 'Auto Spin: OFF'}
		</button>
	</div>
</div>

<style>
	.viewerWrap {
		position: relative;
		height: min(76vh, 760px);
		min-height: 420px;
		border-radius: 14px;
		overflow: hidden;
		background: #000;
	}

	.hud {
		position: absolute;
		left: 12px;
		bottom: 12px;
		display: flex;
		flex-direction: column;
		gap: 4px;
		padding: 10px 12px;
		background: rgba(8, 14, 26, 0.68);
		border: 1px solid rgba(137, 219, 255, 0.24);
		border-radius: 10px;
		color: #d3e9ff;
		font-size: 12px;
	}

	.hud strong {
		font-size: 13px;
	}

	.hud button {
		margin-top: 4px;
		background: rgba(105, 222, 255, 0.14);
		color: #d8f3ff;
		border: 1px solid rgba(127, 230, 255, 0.35);
		border-radius: 7px;
		padding: 5px 8px;
		cursor: pointer;
	}
</style>
