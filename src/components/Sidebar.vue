<script setup>

</script>


<template>

    <div class="sidebar flex-column align-content-center">
        


        <nav class="nav d-flex flex-column align-items-start">
            <RouterLink to="/" class="nav-link">
                <span class="icon">
                    <i class="bi bi-grid"></i>
                </span>
                <span class="description">Home</span>
            </RouterLink>
            
            <RouterLink to="/expedientes" class="nav-link">
                <span class="icon">
                    <i class="bi bi-box"></i>
                </span>
                <span class="description">Expedientes</span>
            </RouterLink>

            <RouterLink to="/profesionales" class="nav-link">
                <span class="icon">
                    <i class="bi bi-people"></i>
                </span>
                <span class="description">Profesionales</span>
            </RouterLink>
        </nav>


        </div>

</template>



<style scoped>

.sidebar {
    position: fixed;
    top: 0;
    left: 0;
    height: 100%;
    width: 200px;
    background-color: #a52a2a;
    transition: width 0.3s;
}

.nav-link {
    display: flex;
    gap: 10px;
    padding: 10px 20px;
    color:#fff;
    width: 100%;
}
.nav-link:focus {
    color: white;
}
.nav-link:hover {
    background-color: #9c5656;
    color: white;
}

.description {
    font-size: 16px;
}

.router-link-active {
    background-color: #9c5656;
    color: white;
}

@media (width<=768px) {
    .sidebar {
        width: 60px;

    }
    .description {
        display: none;
    }
}


</style>