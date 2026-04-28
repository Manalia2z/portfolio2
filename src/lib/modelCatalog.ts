export type ModelEntry = {
	slug: string;
	title: string;
	path: string;
};

export const MODEL_CATALOG: ModelEntry[] = [
	{ slug: 'hyperspeed-starfield', title: 'Hyperspeed Starfield', path: '/models/hyperspeed_starfield.glb' },
	{ slug: 'staribbon', title: 'Staribbon', path: '/models/staribbon.glb' },
	{ slug: 'magical-orb', title: 'Magical Orb', path: '/models/magical_orb.glb' },
	{ slug: 'bird-orange', title: 'Bird Orange', path: '/models/bird_orange.glb' },
	{ slug: 'fibonacci-sphere', title: 'Fibonacci Sphere', path: '/models/fibonacci_sphere.glb' },
	{ slug: 'phoenix-bird-2', title: 'Phoenix Bird 2', path: '/models/phoenix_bird2.glb' },
	{ slug: 'quantum-leap', title: 'Quantum Leap', path: '/models/quantum_leap.glb' },
	{ slug: 'spacedrive', title: 'Spacedrive', path: '/models/spacedrive.glb' },
	{ slug: 'morphagespace', title: 'Morphagespace', path: '/models/morphagespace.glb' },
	{ slug: 'triangularity-warp', title: 'Triangularity Warp', path: '/models/triangularity_warp.glb' },
	{
		slug: 'geometry-texture-effect-spheres',
		title: 'Geometry Texture Effect Spheres',
		path: '/models/geometry_texture_effect_spheres.glb'
	},
	{
		slug: 'molecular-render-looping-fbx',
		title: 'Molecular Render Looping',
		path: '/models/molecular_render_looping_fbx.glb'
	},
	{
		slug: 'attractor8-wang-sun',
		title: 'Attractor8 Wang-Sun',
		path: '/models/attractor8_wang-sun_stop_motion2.glb'
	},
	{ slug: 'need-some-space', title: 'Need Some Space', path: '/models/need_some_space/scene.gltf' }
];

export const MODEL_MAP: Record<string, ModelEntry> = Object.fromEntries(
	MODEL_CATALOG.map((model) => [model.slug, model])
);
