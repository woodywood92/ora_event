import planIso from '../ressources/images/plan-la-colline.png';
import planCorridor from '../ressources/images/plan-corridor_2.png';

// Chaque plan est défini une seule fois, puis réutilisé où on veut
export const PLANS = {
	isoEspaces: {
		img: planIso,
		title: 'Plan des espaces',
		spaces: [
			{
				id: 'colline',
				label: 'La Colline',
				x: 30,
				y: 40,
				url: 'https://my.matterport.com/show/?m=XXXXXXXX',
			},
			{
				id: 'satellite',
				label: 'Le Satellite',
				x: 62,
				y: 55,
				url: 'https://my.matterport.com/show/?m=YYYYYYYY',
			},
		],
	},
	corridor: {
		img: planCorridor,
		title: 'Corridor en briques',
		spaces: [
			{
				id: 'corridor',
				label: 'Le corridor',
				x: 50,
				y: 45,
				url: 'https://my.matterport.com/show/?m=ZZZZZZZZ',
			},
		],
	},
};
