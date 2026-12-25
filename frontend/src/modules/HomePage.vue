<script setup lang="ts">
import logo from '../assets/images/logo_kiwi.png'
import Card from 'primevue/card'
import Tag from 'primevue/tag'
</script>

<template>
    <main class="welcome">
        <Card class="welcome-card">
            <template #content>
                <img :src="logo" alt="CoopConnect" class="logo" />
                <h1>CoopConnect</h1>
                <p>ระบบบริหารจัดการสหกิจศึกษา</p>
                <Tag severity="success" value="Frontend Ready" />
            </template>
        </Card>
    </main>
</template>

<style scoped>
.welcome {
    min-height: 100vh;
    display: grid;
    place-items: center;
    padding: 24px;
}

.welcome-card {
    width: min(100%, 480px);
    text-align: center;
}

.logo {
    width: 120px;
    height: auto;
}

h1 {
    color: var(--brand-primary);
}
</style>
