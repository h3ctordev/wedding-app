<script setup lang="ts">
defineProps<{
  search: string;
  status: string;
  type: string;
}>();

defineEmits<{
  (e: "update:search", value: string): void;
  (e: "update:status", value: string): void;
  (e: "update:type", value: string): void;
}>();
</script>

<template>
  <div
    class="bg-white/80 backdrop-blur-sm p-4 rounded-2xl shadow-sm border border-accent-100 mb-6"
  >
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div>
        <label class="block text-sm font-medium text-gray-700">Buscar</label>
        <input
          :value="search"
          @input="
            $emit('update:search', ($event.target as HTMLInputElement).value)
          "
          type="text"
          class="mt-1 block w-full rounded-full border-gray-300 shadow-sm focus:border-accent-300 focus:ring focus:ring-accent-200 focus:ring-opacity-50"
          placeholder="Buscar por nombre..."
        />
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700">Estado</label>
        <select
          :value="status"
          @change="
            $emit('update:status', ($event.target as HTMLSelectElement).value)
          "
          class="mt-1 block w-full rounded-full border-gray-300 shadow-sm focus:border-accent-300 focus:ring focus:ring-accent-200 focus:ring-opacity-50"
        >
          <option value="all">Todos</option>
          <option value="pending">Pendiente</option>
          <option value="confirmed">Confirmado</option>
          <option value="declined">Declinado</option>
        </select>
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700">Tipo</label>
        <select
          :value="type"
          @change="
            $emit('update:type', ($event.target as HTMLSelectElement).value)
          "
          class="mt-1 block w-full rounded-full border-gray-300 shadow-sm focus:border-accent-300 focus:ring focus:ring-accent-200 focus:ring-opacity-50"
        >
          <option value="all">Todos</option>
          <option value="family">Familiares</option>
          <option value="friends">Amigos</option>
          <option value="individual">Individual</option>
        </select>
      </div>
    </div>
  </div>
</template>
