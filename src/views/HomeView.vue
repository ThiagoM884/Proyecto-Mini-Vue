<script setup>
    import Card from '@/components/Card.vue';

</script>


<template>
    <main>
        <section>
            <h2>Dashboard</h2>
            <p>Resumen General de la aplicación</p>
        </section>

        <section class="main-cards">
            <Card
                property="#023047"
                title="Profesion"
                icon="bi bi-people"
                count="15"
                description="Total de profesionales"
            />
            <Card 
                property="#ffb703"
                title="Profesion"
                icon="bi bi-person-plus"
                count="3"
                description="Nuevos profesionales este mes"
            />
            <Card 
                property="#fb8500"
                title="Expediente"
                icon="bi bi-file-earmark-spreadsheet"
                count="25"
                description="Total de expedientes"
            />
            <Card 
                property="green"
                title="Expediente"
                icon="bi bi-file-earmark-plus"
                count="5"
                description="Nuevos expedientes este mes"
            />
        </section>
    </main>
</template>

<style scoped>

    .main-cards {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr 1fr;
        gap: 1rem;
    }

    @media (width <= 1024px) {
        .main-cards {
            grid-template-columns: 1fr 1fr;
        }
    }
</style>