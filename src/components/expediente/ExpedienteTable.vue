<script setup>


    const props = defineProps({
        data: {type: Object, default: {}}
    })
</script>


<template>
    <div class="table-container">
        <table class="table table-hover">
            <thead>
                <tr>
                    <th>#</th>
                    <th>Numero</th>
                    <th>Caratula</th>
                    <th>Juzgado</th>
                    <th>Jurisdiccion</th>
                    <th>fecha Inicio</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                </tr>
            </thead>

            <tbody>
                <tr>
                    <td>1</td>
                    <td>12345/2026</td>
                    <td>Perez c/Gonzales s/Daños</td>
                    <td>Juzgado Civil N° 1</td>
                    <td>Santa Fe</td>
                    <td>2026-01-15</td>
                    <td>EN TRAMITE</td>
                    <td><a href="#"><i class="bi bi-pencil-square"></i></a> | <a href="#" class=" text-danger"><i class="bi bi-trash3-fill"></i></a></td>
                </tr>
            </tbody>    
        </table>
    </div>
</template>


<style scoped>
    .table-container {
        border-top: .5px solid gray;
    }
</style>