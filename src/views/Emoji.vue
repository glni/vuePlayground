<template>
    <Navbar />
    <div class="container">
        <h1>😊 Humørvælger</h1>
        <select v-model="mood">
            <option>glad</option>
            <option>sur</option>
            <option>træt</option>
        </select>
        <p>Du er: {{ mood }} {{ emoji }}</p>
    </div>
</template>

<script setup>
//TODO: Ændre baggrundsfarven efter hvilket humør man vælger

import {ref, computed} from 'vue';
import Navbar from "@/components/Navbar.vue";

const mood = ref('glad');
const emoji = computed(() => ({glad: '😄', sur: '😠', træt: '🥱'}[mood.value] || '🤔'));
</script>
