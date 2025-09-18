<template>
    <Navbar />
    <div class="container">
        <h1>🚀 Klik-counter</h1>
        <p>Du har klikket: <strong>{{ count }}</strong> gange</p>
        <button class="btn btn-secondary" @click="reset">Nulstil</button>
        <button class="btn btn-primary" @click="count++">Klik mig</button>
    </div>
</template>

<script setup>
//TODO: lav en “+5” der plusser 5
//TODO: lav en “-3” der minusser 3

import { ref } from 'vue'
import Navbar from "@/components/Navbar.vue";

const count = ref(0);
const reset = () => { count.value = 0 };
</script>
