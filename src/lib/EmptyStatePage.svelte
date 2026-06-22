<script lang="ts">
	import PageFrame from './PageFrame.svelte';

	type Props = {
		title: string;
		message: string;
	};

	let { title, message }: Props = $props();
</script>

<PageFrame {title}>
	<section class="empty-state">
		<h2>{title}</h2>
		<p>{message}</p>
		<a href="/">홈으로 이동</a>
	</section>
</PageFrame>

<style>
	.empty-state {
		display: grid;
		gap: 10px;
		padding: 24px 18px;
		border-radius: 8px;
		background: #fff;
		border: 1px solid #eceef2;
	}

	h2 {
		margin: 0;
		font-size: 22px;
	}

	p {
		margin: 0;
		color: #666d7a;
		font-size: 14px;
		line-height: 1.45;
	}

	a {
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
