<script setup lang="ts">
import Button from "@/components/common/Button.vue";
import LinkButton from "@/components/common/LinkButton.vue";
import { IconUpload, IconDownload } from "@tabler/icons-vue";

defineEmits<{
  (e: "export"): void;
  (e: "import"): void;
}>();
</script>

<template>
  <div class="flex justify-between items-center mb-6">
    <h1 class="text-2xl font-script text-accent-600">Lista de Invitados</h1>
    <div class="flex gap-4">
      <Button @click="$emit('export')" variant="outline" size="sm">
        <IconDownload size="20" class="mr-2" />
        Exportar
      </Button>
      <Button @click="$emit('import')" variant="outline" size="sm">
        <IconUpload size="20" class="mr-2" />
        Importar
      </Button>

      <LinkButton to="/admin/guests/add" variant="primary" size="sm">
        <svg
          class="w-5 h-5 mr-2"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M12 4v16m8-8H4"
          />
        </svg>
        Agregar Invitado
      </LinkButton>
    </div>
  </div>
</template>
