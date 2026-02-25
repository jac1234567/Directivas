<template>
  <div class="container">
    <h1>Directivas 1: Ingreso Ingeniería en Sistemas</h1>

    <div class="card">
      <h3>Nueva Carga de Notas</h3>
      <form @submit.prevent="agregarEstudiante">
        <input v-model="form.nombre" type="text" placeholder="Nombre Estudiante" required>
        <input v-model.number="form.fisica" type="number" placeholder="Física" min="1" max="10" required>
        <input v-model.number="form.quimica" type="number" placeholder="Química" min="1" max="10" required>
        <input v-model.number="form.matematica" type="number" placeholder="Matemática" min="1" max="10" required>
        <button type="submit">Cargar Estudiante</button>
      </form>
    </div>

    <div class="stats">
      <p>Alumnos con nota igual o superior a 8: <strong>{{ totalNotasAltas }}</strong></p>
    </div>

    <!-- <p>{{ listaEstudiantes.length }} - {{ listaEstudiantes }}</p> -->

    <table v-if="listaEstudiantes.length > 0">
      <thead>
        <tr>
          <th>#</th>
          <th>Nombre</th>
          <th>Física</th>
          <th>Química</th>
          <th>Matemática</th>
          <th>Promedio</th>
          <th>Resultado</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(estudiante, index) in listaEstudiantes" :key="index">
          <td>{{ index + 1 }}</td>
          <td><strong>{{ estudiante.nombre }}</strong></td>
          <td>{{ estudiante.fisica }}</td>
          <td>{{ estudiante.quimica }}</td>
          <td>{{ estudiante.matematica }}</td>
          <td>{{ estudiante.promedio.toFixed(2) }}</td>
          <td>{{ estudiante.estado }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { Estudiante } from './components/estudiante';

const form = ref({
  nombre: '',
  fisica: null,
  quimica: null,
  matematica: null
});

const listaEstudiantes = ref([]);

const agregarEstudiante = () => {
  const nuevoEst = new Estudiante(
    form.value.nombre,
    form.value.fisica,
    form.value.quimica,
    form.value.matematica
  );

  listaEstudiantes.value.push(nuevoEst);

  form.value = { nombre: '', fisica: null, quimica: null, matematica: null };
};

const totalNotasAltas = computed(() => {
    const alumnosFiltrados = listaEstudiantes.value.filter((estudiante) => {
        return estudiante.tieneNotaAlta(); 
    });
    return alumnosFiltrados.length;
});
</script>

<style scoped>
.container 
{ 
  font-family: sans-serif; 
  max-width: 800px; 
  margin: auto; 
}

.card 
{ 
  background: #f4f4f4; 
  padding: 20px; 
  border-radius: 8px; 
  margin-bottom: 20px; 
}

input 
{ 
  margin-right: 10px; 
  padding: 8px; 
}

table 
{ 
  width: 100%; 
  border-collapse: collapse; 
  margin-top: 20px; 
}

th, td 
{ 
  border: 1px solid #ddd; 
  padding: 12px; 
  text-align: center; 
}

th 
{ 
  background-color: #4CAF50; 
  color: white; 
}

.stats 
{ 
  background: #e3f2fd; 
  padding: 10px; 
  border-radius: 5px; 
}
</style>
