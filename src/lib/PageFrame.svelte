<script lang="ts">
	import MobileHeader from './MobileHeader.svelte';

	type Props = {
		title: string;
		showBack?: boolean;
		children: import('svelte').Snippet;
	};

	let { title, showBack = true, children }: Props = $props();
</script>

<main class="page-frame">
	<MobileHeader {title} {showBack} />
	<section class="page-content">
		{@render children()}
	</section>
</main>

<style>
	.page-frame {
		min-height: 100vh;
		background: #f6f6f7;
		padding-bottom: calc(env(safe-area-inset-bottom) + 28px);
	}

	.page-content {
		padding: 16px 14px 0;
	}
</style>
