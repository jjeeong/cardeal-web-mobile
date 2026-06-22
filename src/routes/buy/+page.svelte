<script lang="ts">
	import PageFrame from '$lib/PageFrame.svelte';
</script>

<svelte:head>
	<title>내차 사기 | 카딜 모바일</title>
</svelte:head>

<PageFrame title="내차 사기">
	<section class="summary">
		<p>초기비용 부담없이</p>
		<h2>승계 가능한 차량을 모바일에서 찾아보세요</h2>
	</section>

	<div class="filter-card">
		<strong>차량 검색</strong>
		<input placeholder="모델명, 브랜드명을 입력하세요" />
		<button type="button">검색하기</button>
	</div>
</PageFrame>

<style>
	.summary,
	.filter-card {
		border-radius: 8px;
	}

	.summary {
		padding: 24px 18px;
		background: #f0f5ff;
		color: #111827;
	}

	.summary p {
		margin: 0 0 10px;
		color: #376cff;
		font-size: 13px;
		font-weight: 900;
	}

	.summary h2 {
		margin: 0;
		font-size: 23px;
		line-height: 1.35;
	}

	.filter-card {
		display: grid;
		gap: 12px;
		margin-top: 12px;
		padding: 18px;
		background: #fff;
		border: 1px solid #eceef2;
	}

	.filter-card strong {
		font-size: 17px;
	}

	input {
		height: 48px;
		padding: 0 14px;
		border: 1px solid #d8dce4;
		border-radius: 6px;
		background: #fff;
	}

	button {
		height: 48px;
		border: 0;
		border-radius: 6px;
		background: #22242a;
		color: #fff;
		font-weight: 900;
	}
</style>
