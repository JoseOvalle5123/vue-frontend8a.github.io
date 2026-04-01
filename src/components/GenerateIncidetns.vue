<template>
  <div class="incidence-form">
    <h1>Generar incidencia</h1>
    <div class="selectors">
      <label>Lugar:</label>
      <select v-model="placeSelected">
        <option disabled value="">Selecciona Lugar</option>
        <option v-for="(items, place) in data" :key="place" :value="place">{{ place }}</option>
      </select>

      <label v-if="placeSelected">Item:</label>
      <select v-if="placeSelected" v-model="itemSelected">
        <option disabled value="">Selecciona item</option>
        <option v-for="(details, item) in data[placeSelected]" :key="item" :value="item">
          {{ item }}
        </option>
      </select>

      <label v-if="itemSelected">Detalle:</label>
      <select v-if="itemSelected" v-model="detailSelected">
        <option disabled value="">Selecciona detalle</option>
        <option
          v-for="(problems, detail) in data[placeSelected][itemSelected]"
          :key="detail"
          :value="detail"
        >
          {{ detail }}
        </option>
      </select>

      <label v-if="detailSelected">Problema:</label>
      <select v-if="detailSelected" v-model="problemSelected">
        <option disabled value="">Selecciona problema</option>
        <option
          v-for="problems in data[placeSelected][itemSelected][detailSelected]"
          :key="problems"
          :value="problems"
        >
          {{ problems }}
        </option>
      </select>

      <label>Observacion:</label>
      <textarea
        v-model="observation"
        roows="4"
        cols="50"
        placeholder="Escribe tu observacion..."
      ></textarea>

      <button @click="send">Enviar</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { incidenceData as data } from '@/data/incidences.js'

const placeSelected = ref('')
const itemSelected = ref('')
const detailSelected = ref('')
const problemSelected = ref('')
const observation = ref('')

const send = () => {
  console.log({
    lugar: placeSelected.value,
    item: itemSelected.value,
    detalle: detailSelected.value,
    problema: problemSelected.value,
    observacion: observation.value,
  })
}
</script>

<style scoped>
.incidence-form {
  max-width: 600px;
  margin: 0 auto;
  padding: 1rem;
  font-family: sans-serif;
}

label {
  display: block;
  margin-top: 10px;
  font-weight: bold;
}

select,
textarea {
  width: 100%;
  padding: 0.5rem;
  margin-top: 5px;
  border: 1px solid #ccc;
  border-radius: 4px;
  box-sizing: border-box;
}

button {
  margin-top: 1rem;
  padding: 0.7rem 1.5rem;
  background-color: #007bff;
  border-radius: 10%;
  color: white;
}

button:hover {
  background-color: #690755;
  color: white;
  cursor: pointer;
}
</style>
