<script setup lang="ts">
import Button from "@/components/common/Button.vue";
import LinkButton from "@/components/common/LinkButton.vue";
import { IconUpload, IconDownload, IconPlus } from "@tabler/icons-vue";

defineEmits<{
  (e: "export"): void;
  (e: "import"): void;
}>();
</script>

<template>
  <div class="flex justify-between flex-col md:flex-row mb-6">
    <h1 class="text-2xl font-script text-accent-600 w-full">
      Lista de Invitados
    </h1>
    <div class="flex gap-4 flex-col md:flex-row mt-4 md:mt-0">
      <Button @click="$emit('export')" variant="outline" size="sm">
        <IconDownload size="20" class="mr-2" />
        Exportar
      </Button>
      <Button @click="$emit('import')" variant="outline" size="sm">
        <IconUpload size="20" class="mr-2" />
        Importar
      </Button>

      <LinkButton to="/admin/guests/add" variant="primary" size="sm">
        <IconPlus size="20" class="mr-2" />
        Agregar Invitado
      </LinkButton>
    </div>
  </div>
</template>
