import { error } from '@sveltejs/kit';
import { MODEL_MAP } from '$lib/modelCatalog';

export const load = ({ params }) => {
	const model = MODEL_MAP[params.slug];
	if (!model) throw error(404, 'Model not found');
	return { model };
};
