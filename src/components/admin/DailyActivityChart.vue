<template>
  <div class="bg-white rounded-2xl shadow p-6">
    <BarChart :data="chartData" :options="chartOptions" />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { Bar as BarChart } from "vue-chartjs";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
  Plugin,
} from "chart.js";

ChartJS.register(
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale
);

const props = defineProps<{
  declinedData: Object;
  confirmedData: Object;
  pendingData: Object;
}>();

const chartData = ref<{
  labels: string[];
  datasets: {
    label: string;
    backgroundColor: string;
    data: number[];
  }[];
}>({
  labels: [],
  datasets: [
    {
      label: "Confirmados",
      backgroundColor: "#4CAF50",
      data: [],
    },
    {
      label: "Pendientes",
      backgroundColor: "#FFC107",
      data: [],
    },
    {
      label: "Rechazados",
      backgroundColor: "#F44336",
      data: [],
    },
  ],
});

const chartOptions = ref({
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    x: {
      beginAtZero: true,
    },
    y: {
      beginAtZero: true,
    },
  },
});

onMounted(() => {
  // Simular datos de actividad diaria

  const labels = [
    "2025-08-01",
    "2025-08-02",
    "2025-08-03",
    "2025-08-04",
    "2025-08-05",
  ];

  chartData.value.labels = labels;
  chartData.value.datasets[0].data = props.confirmedData;
  chartData.value.datasets[1].data = props.pendingData;
  chartData.value.datasets[2].data = props.declinedData;
});
</script>

<style scoped>
.bg-white {
  background-color: #ffffff;
}
.rounded-2xl {
  border-radius: 1rem;
}
.shadow {
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}
.p-6 {
  padding: 1.5rem;
}
.text-xl {
  font-size: 1.25rem;
}
.font-semibold {
  font-weight: 600;
}
.text-gray-800 {
  color: #2d3748;
}
.mb-4 {
  margin-bottom: 1rem;
}
</style>
