<script lang="ts">
	import PageFrame from '$lib/PageFrame.svelte';
</script>

<svelte:head>
	<title>내차 팔기 | 카딜 모바일</title>
</svelte:head>

<PageFrame title="내차 팔기">
	<section class="summary">
		<p>중도해지 없이</p>
		<h2>승계 차량 등록을 모바일에서 빠르게 시작하세요</h2>
	</section>

	<div class="action-list">
		<a href="/sell/register">차량 등록하기</a>
		<a href="/community/notices">승계 안내 보기</a>
	</div>
</PageFrame>

<style>
	.summary {
		padding: 24px 18px;
		border-radius: 8px;
		background: #111827;
		color: #fff;
	}

	.summary p {
		margin: 0 0 10px;
		color: #a7c0ff;
		font-size: 13px;
		font-weight: 900;
	}

	.summary h2 {
		margin: 0;
		font-size: 23px;
		line-height: 1.35;
	}

	.action-list {
		display: grid;
		gap: 10px;
		margin-top: 12px;
	}

	.action-list a {
		padding: 18px;
		border: 1px solid #eceef2;
		border-radius: 8px;
		background: #fff;
		font-weight: 900;
	}
</style>
