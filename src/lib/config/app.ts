import { env } from '$env/dynamic/public';

export const appConfig = {
	name: '카딜',
	title: '카딜 모바일',
	description: '카딜 앱에서 WebView로 띄울 모바일 전용 웹 서비스',
	apiBaseUrl: env.PUBLIC_CARDEAL_API_BASE_URL || 'http://52.78.11.231',
	webUrl: env.PUBLIC_CARDEAL_WEB_URL || 'http://52.78.11.231'
} as const;
