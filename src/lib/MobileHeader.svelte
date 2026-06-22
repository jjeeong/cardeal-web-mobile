<script lang="ts">
	import { routes } from '$lib/config/routes';

	type Props = {
		title?: string;
		showBack?: boolean;
	};

	let { title = '카딜', showBack = false }: Props = $props();
</script>

<header class="mobile-header">
	<a
		href={showBack ? routes.home : routes.communityNotices}
		class="header-button"
		aria-label={showBack ? '뒤로가기' : '메뉴'}
	>
		{showBack ? '‹' : '☰'}
	</a>
	<h1>{title}</h1>
	<div class="header-actions">
		<a href={routes.notifications} class="header-button" aria-label="알림">⌁</a>
		<a href={routes.search} class="header-button" aria-label="검색">⌕</a>
	</div>
</header>

<style>
	.mobile-header {
		position: sticky;
		top: 0;
		z-index: 20;
		display: grid;
		grid-template-columns: 44px 1fr 88px;
		align-items: center;
		height: calc(env(safe-area-inset-top) + 62px);
		padding: env(safe-area-inset-top) 16px 0;
		background: #fff;
		border-bottom: 1px solid #eceef2;
	}

	.mobile-header h1 {
		margin: 0;
		text-align: center;
		font-size: 16px;
		font-weight: 900;
	}

	.header-actions {
		display: flex;
		justify-content: flex-end;
		gap: 4px;
	}

	.header-button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 36px;
		height: 36px;
		border-radius: 18px;
		color: #22242a;
		font-size: 22px;
		font-weight: 800;
	}
</style>
