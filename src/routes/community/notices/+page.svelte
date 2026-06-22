<script lang="ts">
	import PageFrame from '$lib/PageFrame.svelte';

	const notices = [
		{ id: 1, title: '카딜 모바일 서비스 준비 안내', date: '2026.06.20' },
		{ id: 2, title: '리스/렌트 승계 이용 안내', date: '2026.06.20' }
	];
</script>

<svelte:head>
	<title>커뮤니티 | 카딜 모바일</title>
</svelte:head>

<PageFrame title="커뮤니티" showBack={false}>
	<nav class="tabs" aria-label="커뮤니티 메뉴">
		<a class="active" href="/community/notices">공지사항</a>
		<a href="/community/events">이벤트</a>
		<a href="/community/faq">FAQ</a>
	</nav>

	<section class="notice-list">
		{#each notices as notice}
			<a href={`/community/notices/${notice.id}`}>
				<strong>{notice.title}</strong>
				<span>{notice.date}</span>
			</a>
		{/each}
	</section>
</PageFrame>

<style>
	.tabs {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 6px;
		margin-bottom: 12px;
	}

	.tabs a {
		display: flex;
		align-items: center;
		justify-content: center;
		height: 42px;
		border-radius: 6px;
		background: #fff;
		border: 1px solid #eceef2;
		color: #777d89;
		font-size: 14px;
		font-weight: 900;
	}

	.tabs .active {
		background: #22242a;
		border-color: #22242a;
		color: #fff;
	}

	.notice-list {
		display: grid;
		gap: 10px;
	}

	.notice-list a {
		display: grid;
		gap: 7px;
		padding: 18px;
		border-radius: 8px;
		background: #fff;
		border: 1px solid #eceef2;
	}

	.notice-list strong {
		font-size: 16px;
	}

	.notice-list span {
		color: #777d89;
		font-size: 13px;
		font-weight: 800;
	}
</style>
