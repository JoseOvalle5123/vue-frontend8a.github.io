<template>
  <div v-if="pokemon" class="pokemon-card" @click="$emit('vote')">
    <img :src="pokemon.sprites.front_shiny" :alt="pokemon.name" class="pokemon-image" />
    <h3>{{ pokemon.name.toUpperCase() }}</h3>
    <div class="stats">
      <p>HP: {{ pokemon.stats[0].base_stat }}</p>
      <p>Ataque: {{ pokemon.stats[1].base_stat }}</p>
      <p>Tipo: {{ pokemonTypes }}</p>
    </div>
  </div>
  <div v-else class="pokemon-placeholder">Cargando Pokémon...</div>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps({
  pokemon: {
    type: Object,
    default: null,
  },
})

const pokemonTypes = computed(() => {
  return props.pokemon?.types.map((t) => t.type.name).join(', ') || 'Desconocido'
})
</script>

<style scoped>
.pokemon-card {
  border: 2px solid #ccc;
  border-radius: 10px;
  padding: 1rem;
  cursor: pointer;
  transition: transform 0.2s;
  text-align: center;
  max-width: 200px;
}

.pokemon-card:hover {
  transform: scale(1.05);
  border-color: #007bff;
}

.pokemon-image {
  width: 120px;
  height: 120px;
}

.stats {
  margin-top: 1rem;
  background: #f5f5f5;
  border-radius: 8px;
  padding: 0.5rem;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  font-size: 0.95rem;
  color: #333;
}
</style>
