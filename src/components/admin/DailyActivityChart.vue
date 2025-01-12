<template>
  <div class="bg-white rounded-2xl shadow p-6 min-h-[450px]">
    <v-chart :option="chartOptions" autoresize />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from "vue";
import { generateDateRange } from "@/utils/date";
import moment from "moment-timezone";
import { use } from "echarts/core";
import { CanvasRenderer } from "echarts/renderers";
import { LineChart, BarChart } from "echarts/charts";
import {
  GridComponent,
  TooltipComponent,
  TitleComponent,
  LegendComponent,
} from "echarts/components";
import VChart from "vue-echarts";

const timezone = import.meta.env?.VITE_APP_TIMEZONE || "America/Santiago";

moment.tz.setDefault(timezone);
moment.locale("es");

use([
  CanvasRenderer,
  LineChart,
  BarChart,
  GridComponent,
  TooltipComponent,
  TitleComponent,
  LegendComponent,
]);

interface ActivityData {
  date: string;
  value: number;
}

const props = defineProps<{
  declinedData: ActivityData[];
  confirmedData: ActivityData[];
  pendingData: ActivityData[];
  totalData: ActivityData[];
  days: number;
}>();

const chartOptions = ref({
  title: {
    show: false,
  },
  tooltip: {
    trigger: "axis",
  },
  legend: {
    data: ["Confirmados", "Pendientes", "Rechazados", "Total"],
  },
  grid: {
    left: "3%",
    right: "4%",
    bottom: "3%",
    containLabel: true,
  },
  xAxis: {
    type: "category",
    boundaryGap: true,
    data: [] as string[],
  },
  yAxis: {
    type: "value",
    axisLabel: {
      formatter: "{value}",
      interval: 0, // Ensure labels are not too close
    },
    splitLine: {
      show: true,
      lineStyle: {
        color: "#e0e0e0",
      },
    },
  },
  series: [
    // {
    //   name: "Total Invitados",
    //   type: "bar",
    //   data: [] as number[],
    //   itemStyle: {
    //     color: "#5eeb34",
    //   },
    // },
    {
      name: "Total",
      type: "bar",
      data: [] as number[],
      itemStyle: {
        color: "#2196F3",
      },
    },
    {
      name: "Confirmados",
      type: "line",
      stack: "Total",
      areaStyle: {},
      data: [] as number[],
      itemStyle: {
        color: "#4CAF50",
      },
    },
    {
      name: "Pendientes",
      type: "line",
      stack: "Total",
      areaStyle: {},
      data: [] as number[],
      itemStyle: {
        color: "#FFC107",
      },
    },
    {
      name: "Rechazados",
      type: "line",
      stack: "Total",
      areaStyle: {},
      data: [] as number[],
      itemStyle: {
        color: "#F44336",
      },
    },
  ],
});

const getDataset = (data: ActivityData[], labels: string[]) =>
  labels.map((label) => {
    const item =
      data.find((item) => moment(item.date).isSame(label, "day"))?.value || 0;
    return item;
  });

onMounted(() => {
  const labels = generateDateRange(props.days);
  const confirmedData = getDataset(props.confirmedData, labels);
  const pendingData = getDataset(props.pendingData, labels);
  const declinedData = getDataset(props.declinedData, labels);
  const totalData = getDataset(props.totalData, labels);

  chartOptions.value.xAxis.data = generateDateRange(props.days, "dddd D");
  chartOptions.value.series[0].data = totalData;
  chartOptions.value.series[1].data = confirmedData;
  chartOptions.value.series[2].data = pendingData;
  chartOptions.value.series[3].data = declinedData;
});

watch(props, () => {
  const labels = generateDateRange(props.days);
  const confirmedData = props.confirmedData.map((item) => item.value);
  const pendingData = props.pendingData.map((item) => item.value);
  const declinedData = props.declinedData.map((item) => item.value);
  const totalData = props.totalData.map((item) => item.value);

  chartOptions.value.xAxis.data = labels;
  chartOptions.value.series[0].data = totalData;
  chartOptions.value.series[1].data = confirmedData;
  chartOptions.value.series[2].data = pendingData;
  chartOptions.value.series[3].data = declinedData;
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
