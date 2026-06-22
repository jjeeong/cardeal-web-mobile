export const routes = {
	home: '/',
	sell: '/sell',
	sellRegister: '/sell/register',
	buy: '/buy',
	communityNotices: '/community/notices',
	communityEvents: '/community/events',
	communityFaq: '/community/faq',
	mypage: '/mypage',
	login: '/login',
	search: '/search',
	notifications: '/notifications'
} as const;

export const mainNavigation = [
	{ label: '내차 팔기', href: routes.sell },
	{ label: '내차 사기', href: routes.buy },
	{ label: '커뮤니티', href: routes.communityNotices },
	{ label: '마이페이지', href: routes.mypage }
] as const;
