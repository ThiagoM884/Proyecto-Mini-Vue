

<script setup>


    // const props = defineProps(['title', 'icon', 'description', 'property'])
    const props_2 = defineProps({
        title: { type: String, default: 'Sin titulo' },
        icon: { type: String, default: 'bi bi-people' },
        count: {type:String, default: '0'},
        property: {type: String, default: '#fff'},
        description: {type: String, default: ''}
    })

</script>


<template>

    <div class="card-dashboard">
        <div class="card-inner">
            <p class="m-0">{{ $props.title }}</p>
            <span class="icon-container"><i :class="$props.icon" style="font-size: 2rem;"></i></span>
        </div>
        <span class="count fw-bold">{{ $props.count }}</span>
        <p class="description">{{ $props.description }}</p>
    </div>

</template>


<style scoped>
    .card-dashboard {
        background-color: #fff;
        padding: 20px;
        border: 1px solid #d2d2d3;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        justify-content: space-around;
        border-radius: 5px;
        box-shadow: 0 6px 7px -4px rgba(0,0,0,.2);
        border-left: 7px solid v-bind('$props.property');
    }
    .card-inner {
        display: flex;
        flex: row;
        align-items: center;
        justify-content: space-between;
    }
    .count {
        font-size: 16px;
    }
    p {
        font-size: 18px;
    }
    .icon-container {
        color: v-bind('$props.property')
    }
    .description {
        font-size: 14px;
        color: #bdbcbc;
        margin: 0;
    }
</style>