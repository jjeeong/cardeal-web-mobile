<script lang="ts">
	import PageFrame from '$lib/PageFrame.svelte';
</script>

<svelte:head>
	<title>마이페이지 | 카딜 모바일</title>
</svelte:head>

<PageFrame title="마이페이지">
	<section class="login-card">
		<h2>로그인이 필요합니다</h2>
		<p>카딜 회원 정보를 확인하려면 로그인해주세요.</p>
		<a href="/login">로그인하기</a>
	</section>
</PageFrame>

<style>
	.login-card {
		display: grid;
		gap: 10px;
		padding: 24px 18px;
		border-radius: 8px;
		background: #fff;
		border: 1px solid #eceef2;
	}

	.login-card h2 {
		margin: 0;
		font-size: 22px;
	}

	.login-card p {
		margin: 0;
		color: #666d7a;
		font-size: 14px;
		line-height: 1.45;
	}

	.login-card a {
		display: flex;
		align-items: center;
		justify-content: center;
		height: 48px;
		margin-top: 8px;
		border-radius: 6px;
		background: #22242a;
		color: #fff;
		font-weight: 900;
	}
</style>
