<script lang="ts">
	import PageFrame from '$lib/PageFrame.svelte';

	let { params } = $props();
</script>

<svelte:head>
	<title>공지사항 상세 | 카딜 모바일</title>
</svelte:head>

<PageFrame title="공지사항">
	<article class="detail">
		<span>공지사항 #{params.id}</span>
		<h2>카딜 모바일 서비스 준비 안내</h2>
		<p>모바일 전용 웹 프로젝트에서 공지사항 상세 화면을 새로 구현할 예정입니다.</p>
		<a href="/community/notices">목록으로</a>
	</article>
</PageFrame>

<style>
	.detail {
		display: grid;
		gap: 10px;
		padding: 20px 18px;
		border-radius: 8px;
		background: #fff;
		border: 1px solid #eceef2;
	}

	span {
		color: #777d89;
		font-size: 13px;
		font-weight: 800;
	}

	h2 {
		margin: 0;
		font-size: 21px;
		line-height: 1.35;
	}

	p {
		margin: 0;
		color: #555d6a;
		font-size: 14px;
		line-height: 1.55;
	}

	a {
		margin-top: 8px;
		color: #376cff;
		font-weight: 900;
	}
</style>
