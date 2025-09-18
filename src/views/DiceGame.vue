<template>
    <Navbar />
    <div class="container">
        <h1>🎲 Slå med terninger</h1>

        <section class="dice-row">
            <div class="die">{{ face1 }}</div>
            <div class="die">{{ face2 }}</div>
        </section>

        <p v-if="sum !== null">
            Sum: <strong>{{ sum }}</strong>
        </p>

        <button>Kast</button>
    </div>
</template>

<script setup>
//Todo: Få knapper "Kast" til at virke. Dvs. når man trykker på knappen skal den kalde funktionen roll
//Todo: Vis en besked (eller anden effekt) hvis man slår 2 ens

import { ref, computed } from 'vue'
import Navbar from "@/components/Navbar.vue";

const faces = ['⚀','⚁','⚂','⚃','⚄','⚅'];
const d1 = ref(null);
const d2 = ref(null);

const face1 = computed(() => d1.value ? faces[d1.value - 1] : '—');
const face2 = computed(() => d2.value ? faces[d2.value - 1] : '—');
const sum = computed(() => (d1.value && d2.value) ? d1.value + d2.value : null);

function roll() {
    d1.value = 1 + Math.floor(Math.random() * 6)
    d2.value = 1 + Math.floor(Math.random() * 6)
}
</script>

<style scoped>
.app {
    max-width: 400px;
    margin: 2rem auto;
    padding: 1rem;
    text-align: center;
    font-family: sans-serif;
    background: #f9f9f9;
    border-radius: 12px;
}

.dice-row {
    display: flex;
    gap: 1rem;
    margin: 1rem 0;
}

.die {
    font-size: 3rem;
    background: white;
    padding: 1rem;
    border-radius: 10px;
    box-shadow: 0 2px 6px rgba(0,0,0,0.15);
    width: 70px;
    height: 70px;
    display: grid;
    place-items: center;
}

button {
    padding: .5rem 1rem;
    font-size: 1rem;
    border: none;
    border-radius: 8px;
    background: dodgerblue;
    color: white;
    cursor: pointer;
}
button:hover {
    background: royalblue;
}
</style>
