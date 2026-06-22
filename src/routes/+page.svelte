<script lang="ts">
	import { appConfig, routes } from '$lib';

	const vehicles = [
		{
			title: '랜드로버 벨라',
			meta: '리스 | 대전 | 22년 07월 | 24000km | 가솔린',
			price: '1,100,000',
			term: '잔여 36개월',
			image: '/images/hero_main.png'
		},
		{
			title: '볼보 XC60',
			meta: '렌트 | 서울 | 23년 02월 | 18000km | 하이브리드',
			price: '890,000',
			term: '잔여 28개월',
			image: '/images/hero_car_consultant.png'
		},
		{
			title: '현대 그랜저',
			meta: '리스 | 경기 | 22년 11월 | 31000km | 가솔린',
			price: '720,000',
			term: '잔여 24개월',
			image: '/images/hero_main.png'
		}
	];

	const bottomNavigation = [
		{ label: '홈', href: routes.home, icon: '/icons/tab_home_active.png', active: true },
		{ label: '내차팔기', href: routes.sell, icon: '/icons/tab_sell_car.png', active: false },
		{ label: '내차사기', href: routes.buy, icon: '/icons/tab_buy_car.png', active: false },
		{ label: '마이페이지', href: routes.mypage, icon: '/icons/tab_mypage.png', active: false }
	];
</script>

<svelte:head>
	<title>{appConfig.title}</title>
	<meta name="description" content={appConfig.description} />
</svelte:head>

<main class="home-shell">
	<header class="app-header" aria-label="카딜 홈">
		<a href={routes.communityNotices} aria-label="더보기" class="header-icon">
			<img src="/icons/icon_menu.png" alt="" />
		</a>
		<h1>카딜</h1>
		<div class="header-actions">
			<a href={routes.notifications} aria-label="알림" class="header-icon">
				<img src="/icons/icon_notification.png" alt="" />
			</a>
			<a href={routes.search} aria-label="검색" class="header-icon">
				<img src="/icons/icon_search.png" alt="" />
			</a>
		</div>
	</header>

	<a href={routes.communityNotices} class="issue-bar">
		<span>[주요이슈]</span>
		<strong>카딜 서비스를 시작합니다.</strong>
	</a>

	<section class="hero" aria-label="내 차 승계">
		<div class="hero-copy">
			<h2>
				내 차 승계<br />
				<span>카딜</span>에서 한 번에
			</h2>
			<p>내 차 승계, 더 간편하게</p>
		</div>
		<div class="hero-media" aria-hidden="true">
			<img class="hero-car" src="/images/hero_main.png" alt="" />
			<img class="hero-consultant" src="/images/hero_car_consultant.png" alt="" />
		</div>
		<div class="hero-actions">
			<a class="sell-button" href={routes.sell}>내차 팔기</a>
			<a class="buy-button" href={routes.buy}>내차 사기</a>
		</div>
	</section>

	<section class="vehicle-section" aria-labelledby="vehicle-title">
		<div class="section-heading">
			<h2 id="vehicle-title">승계 가능한 차량</h2>
			<a href={routes.buy}>전체보기</a>
		</div>

		<div class="vehicle-list">
			{#each vehicles as vehicle}
				<a href={routes.buy} class="vehicle-card">
					<div class="thumb">
						<img src={vehicle.image} alt="" />
					</div>
					<div class="vehicle-info">
						<div class="vehicle-title-row">
							<h3>{vehicle.title}</h3>
							<span aria-hidden="true">♡</span>
						</div>
						<p>{vehicle.meta}</p>
						<strong>월 {vehicle.price} 원</strong>
						<em>{vehicle.term}</em>
					</div>
				</a>
			{/each}
		</div>
	</section>

	<nav class="bottom-nav" aria-label="하단 메뉴">
		{#each bottomNavigation as item}
			<a class:active={item.active} href={item.href}>
				<img src={item.icon} alt="" />
				<span>{item.label}</span>
			</a>
		{/each}
	</nav>
</main>

<style>
	:global(body) {
		margin: 0;
		background: #fafafa;
		color: #111;
	}

	.home-shell {
		min-height: 100dvh;
		background: #fafafa;
		padding-bottom: calc(96px + env(safe-area-inset-bottom));
	}

	.app-header {
		display: grid;
		grid-template-columns: 40px 1fr 72px;
		align-items: center;
		height: 57px;
		padding: 0 16px;
		background: #fafafa;
	}

	.app-header h1 {
		margin: 0;
		text-align: center;
		font-size: 18px;
		font-weight: 700;
		line-height: 1.35;
	}

	.header-actions {
		display: flex;
		justify-content: flex-end;
		gap: 4px;
	}

	.header-icon {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 32px;
		height: 32px;
		border-radius: 8px;
	}

	.header-icon img {
		width: 24px;
		height: 24px;
		object-fit: contain;
	}

	.issue-bar {
		display: flex;
		align-items: center;
		gap: 4px;
		height: 40px;
		margin: 0 24px 16px;
		padding: 0 16px;
		border-radius: 4px;
		background: #fff;
		box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
		font-size: 14px;
		line-height: 1;
	}

	.issue-bar span {
		font-weight: 500;
	}

	.issue-bar strong {
		overflow: hidden;
		font-weight: 400;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.hero {
		position: relative;
		overflow: hidden;
		min-height: 298px;
		padding: 0 24px;
		background: linear-gradient(180deg, #f6f6f6 0%, #fff 100%);
	}

	.hero-copy {
		position: relative;
		z-index: 1;
		padding-top: 8px;
	}

	.hero-copy h2 {
		margin: 0;
		font-size: 28px;
		font-weight: 500;
		line-height: 1.2;
	}

	.hero-copy h2 span {
		color: #c9a227;
	}

	.hero-copy p {
		margin: 6px 0 0;
		color: #767676;
		font-size: 16px;
		font-weight: 400;
		line-height: 1.35;
	}

	.hero-media {
		position: absolute;
		inset: 74px 0 54px;
		pointer-events: none;
	}

	.hero-car {
		position: absolute;
		right: -54px;
		bottom: 5px;
		width: min(86vw, 338px);
		max-height: 172px;
		object-fit: contain;
	}

	.hero-consultant {
		position: absolute;
		right: 16px;
		bottom: 28px;
		width: 112px;
		max-height: 150px;
		object-fit: contain;
	}

	.hero-actions {
		position: absolute;
		right: 24px;
		bottom: 24px;
		left: 24px;
		z-index: 2;
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 15px;
	}

	.hero-actions a {
		display: flex;
		align-items: center;
		justify-content: center;
		height: 48px;
		border-radius: 4px;
		font-size: 16px;
		font-weight: 600;
		line-height: 1;
	}

	.sell-button {
		background: #193367;
		color: #f7f9fc;
	}

	.buy-button {
		border: 1px solid #767676;
		background: #fff;
		color: #111;
	}

	.vehicle-section {
		background: #fff;
		padding: 24px 24px 20px;
	}

	.section-heading {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 19px;
	}

	.section-heading h2 {
		margin: 0;
		font-size: 20px;
		font-weight: 700;
		line-height: 1.35;
	}

	.section-heading a {
		color: #767676;
		font-size: 13px;
		font-weight: 500;
	}

	.vehicle-list {
		display: grid;
		gap: 32px;
	}

	.vehicle-card {
		display: grid;
		grid-template-columns: 113px minmax(0, 1fr);
		gap: 14px;
		align-items: start;
		min-height: 86px;
		color: inherit;
	}

	.thumb {
		overflow: hidden;
		width: 113px;
		height: 85px;
		border-radius: 4px;
		background: #f2f3f5;
	}

	.thumb img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.vehicle-info {
		min-width: 0;
	}

	.vehicle-title-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 8px;
	}

	.vehicle-title-row h3 {
		overflow: hidden;
		margin: 0;
		font-size: 16px;
		font-weight: 700;
		line-height: 1.35;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.vehicle-title-row span {
		flex: 0 0 auto;
		color: #767676;
		font-size: 19px;
		line-height: 1;
	}

	.vehicle-info p {
		display: -webkit-box;
		overflow: hidden;
		margin: 4px 0 7px;
		color: #767676;
		font-size: 11px;
		font-weight: 400;
		line-height: 1.35;
		line-clamp: 2;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 2;
	}

	.vehicle-info strong {
		display: block;
		font-size: 16px;
		font-weight: 700;
		line-height: 1.3;
	}

	.vehicle-info em {
		display: block;
		margin-top: 3px;
		color: #767676;
		font-size: 12px;
		font-style: normal;
		font-weight: 400;
		line-height: 1.3;
	}

	.bottom-nav {
		position: fixed;
		right: 0;
		bottom: 0;
		left: 0;
		z-index: 20;
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		height: calc(80px + env(safe-area-inset-bottom));
		padding: 8px 8px env(safe-area-inset-bottom);
		background: #fff;
		box-shadow: 0 -1px 4px rgba(0, 0, 0, 0.1);
	}

	.bottom-nav a {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 4px;
		color: #767676;
		font-size: 14px;
		font-weight: 500;
		line-height: 1.2;
	}

	.bottom-nav a.active {
		color: #133ecd;
		font-weight: 600;
	}

	.bottom-nav img {
		width: 32px;
		height: 32px;
		object-fit: contain;
	}

	@media (min-width: 480px) {
		.home-shell {
			max-width: 430px;
			margin: 0 auto;
			box-shadow: 0 0 0 1px rgba(17, 17, 17, 0.05);
		}

		.bottom-nav {
			left: 50%;
			width: 430px;
			transform: translateX(-50%);
		}
	}
</style>
