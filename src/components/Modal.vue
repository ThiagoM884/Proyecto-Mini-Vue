<script setup>

    const props = defineProps({
        isModalOpen: {type: Boolean, default: false}
    })

    const emit = defineEmits(['close']);

    
</script>

<template>
    <Transition name="modal"> 
        <div 
        class="modal-bg" 
        :class="{'hide-modal': isModalOpen === false }"    
        v-if="isModalOpen" 
        @click.self="emit('close')">
            <div class="modal-container rounded-1"> 
                <button @click="emit('close')" class="button-close">x</button>
                
                <!-- CONTENIDO DINAMICO
                <div class="form-content">


                </div> -->
            </div>  
        </div>
    </Transition>
</template>


<style scoped>
.modal-bg {
    position: fixed;
    width: 100vw;
    height: 100vh;
    top: 0;
    left: 0;
    background-color: rgba(0, 0, 0, .5);

    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
}
.modal-container {
    background-color: white;
    width: 400px;
    height: 600px;
    position: relative;
    cursor:default;
    box-shadow: 0 6px 7px -4px rgba(0,0,0,.2);
}
.hide-modal {
    display: none !important;
}
.button-close {
    position: absolute;
    top: 5px;
    right: 5px;

    border: none;
    background: none;
    font-size: 16px;
    font-weight: bold;
    
}

.modal-enter-active,
.modal-leave-active {
  transition: all 0.25s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
  transform: scale(1.1);
}
</style>