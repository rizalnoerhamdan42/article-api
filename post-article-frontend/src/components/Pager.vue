<template>
	<nav aria-label="Page navigation" class="d-flex justify-content-between align-items-center">
		<button class="btn btn-outline-primary" :disabled="page<=1" @click="$emit('update:page', page-1)">
			<i class="fas fa-chevron-left"></i> Prev
		</button>
		<span class="mx-3">Page {{ page }} / {{ totalPages }}</span>
		<button class="btn btn-outline-primary" :disabled="page>=totalPages" @click="$emit('update:page', page+1)">
			Next <i class="fas fa-chevron-right"></i>
		</button>
	</nav>
</template>
<script>
	export default { props: { page: Number, totalPages: Number } }
</script>