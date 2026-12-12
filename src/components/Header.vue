
<script setup>
</script>

<template>
    <header>
        <nav class="bg-black bg-gradient d-flex flex-column flex-sm-row rounded-2 overflow-hidden" >
            <RouterLink to="/" class="p-3 text-white">Home</RouterLink>
            <RouterLink to="/productos" class="p-3 text-white">Inventory</RouterLink>
        </nav> 
    </header>

</template>


<style scoped>
    nav > a:hover {
        background-color: brown;
    }


    @media (width <= 576px){
        nav {
            border-radius: 0 !important;
        }
    }
</style>