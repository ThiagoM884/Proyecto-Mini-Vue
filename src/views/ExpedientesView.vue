<script setup>

    import ExpedienteTable from '@/components/expediente/ExpedienteTable.vue';
    import Modal from '@/components/Modal.vue';
    import {ref} from 'vue';

    const isModalOpen = ref(false);
    
</script>


<template>
        <h2>Expedientes</h2>
        <div class="d-flex flex-column gap-1">
            <div class="d-flex justify-content-end">
                <button 
                    type="button" 
                    @click="isModalOpen = true"
                    class="btn btn-primary" >Agregar
                </button>
            </div>
            <ExpedienteTable/>
        </div>
    <Modal
        :is-modal-open="isModalOpen"
        @close="isModalOpen = false"
    />
    
</template>

<style scoped>
</style>