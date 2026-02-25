<template>
  <div class="container">
    <h1>Directivas 2: Calculadora de Sueldos</h1>

    <div>
      <h3>Datos del Empleado</h3>
      <div>
        <label for="sueldo">Sueldo Básico</label>
        <input id="sueldo" v-model.number="sueldoBasico" type="number" placeholder="Ingrese monto" min="0">
      </div>

      <div>
        <label for="ventas">Ventas del Mes</label>
        <input id="ventas" v-model.number="montoVentas" type="number" placeholder="Ingrese ventas totales" min="0">
      </div>
    </div>

    <br>

    <div class="resultado">
      <h2>Sueldo</h2>
      <div>
        <span>Sueldo Básico:</span>
        <strong class="montos">${{ sueldoBasico.toLocaleString() }}</strong>
      </div>
      <div>
        <span>Porcentaje Comisión:</span>
        <span class="montos">{{ porcentajeComision }}%</span>
      </div>
      <hr>
      <div>
        <span>Sueldo Total:</span>
        <span class="montos">${{ sueldoTotal.toLocaleString() }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const sueldoBasico = ref(0);
const montoVentas = ref(0);

const porcentajeComision = computed(() => {
  const ventas = montoVentas.value;
  if (ventas <= 10000) return 2;
  if (ventas <= 50000) return 3.5;
  if (ventas <= 100000) return 5;
  return 5; 
});

const sueldoTotal = computed(() => {
  const montoComision = (montoVentas.value * porcentajeComision.value) / 100;
  return sueldoBasico.value + montoComision;
});
</script>

<style scoped>
.container {
  max-width: 500px;
  font-family: 'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', 'Lucida Sans', Arial, sans-serif
}

h1 {
  text-align: center;
}

label {
  display: block;
  margin-bottom: 5px;
  font-weight: 600;
  font-size: large
}

.resultado {
  background: #000000;
  color: white
}
.montos {
  font-family: 'Courier New', Courier, monospace; 
  color: gold;
  font-size: large
}
</style>
