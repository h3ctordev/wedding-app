<script setup lang="ts">
import { ref } from "vue";
import AdminHeader from "@/components/admin/AdminHeader.vue";
import AdminBreadcrumbs from "@/components/admin/AdminBreadcrumbs.vue";
import GuestTable from "@/components/admin/guests/GuestTable.vue";
import GuestImportModal from "@/components/admin/guests/GuestImportModal.vue";
import GuestFilters from "@/components/admin/guests/GuestFilters.vue";
import GuestActions from "@/components/admin/guests/GuestActions.vue";
import ConfirmDialog from "@/components/common/ConfirmDialog.vue";
import GuestDetailsModal from "@/components/admin/guests/GuestDetailsModal.vue";
import { useGuestsStore } from "@/stores/guests";
import { useToast } from "@/composables/useToast";
import type { Guest } from "@/types/guest";

const guestsStore = useGuestsStore();
const { addToast } = useToast();

const searchQuery = ref("");
const selectedStatus = ref("all");
const selectedType = ref("all");
const showDeleteConfirm = ref(false);
const guestToDelete = ref<Guest | null>(null);
const showGuestDetails = ref(false);
const guestToShow = ref<Guest | null>(null);
const showImportModal = ref(false);

const handleDeleteGuest = (guest: Guest) => {
  guestToDelete.value = guest;
  showDeleteConfirm.value = true;
};

const handleImport = () => {
  showImportModal.value = true;
};

const handleShare = (guest: Guest) => {
  const link = `${window.location.origin}?code=${guest.code}`;
  const firstName = guest.name.split(" ")[0] || "Estimado/a";
  const message = `¡Hola! *${firstName}*. Queremos invitarte a nuestra boda que será el *25 de abril*. En el siguiente link hay más información y puedes confirmar tu asistencia: ${link}`;
  if (!guest.phone) window.open(`https://wa.me/?text=${message}`, "_blank");
  else
    window.open(
      `https://wa.me/${guest.phone.replace(/ /g, "").slice(1)}?text=${message}`,
      "_blank"
    );
  addToast(message, "success");
};

const handleReminder = (guest: Guest) => {
  const link = `${window.location.origin}/confirmar/${guest.code}`;
  const firstName = guest.name.split(" ")[0] || "Estimado/a";
  const message = `¡Hola! *${firstName}*. Queremos *_Recordarte_* que nuestra boda que será el *25 de abril*. Y necesitamos que puedas confirmar tu asistencia en: ${link}`;
  if (!guest.phone) window.open(`https://wa.me/?text=${message}`, "_blank");
  else
    window.open(
      `https://wa.me/${guest.phone.replace(/ /g, "").slice(1)}?text=${message}`,
      "_blank"
    );
  addToast(message, "success");
};

const confirmDelete = async () => {
  if (!guestToDelete.value) return;

  try {
    await guestsStore.deleteGuest(guestToDelete.value._id);
    addToast("Invitado eliminado correctamente", "success");
    await guestsStore.fetchGuests();
  } catch (error) {
    addToast("Error al eliminar invitado", "error");
  } finally {
    showDeleteConfirm.value = false;
    guestToDelete.value = null;
  }
};

const handleExport = () => {
  const data = JSON.stringify(guestsStore.guests, null, 2);
  const blob = new Blob([data], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "invitados.json";
  a.click();
  URL.revokeObjectURL(url);
  addToast("Lista de invitados exportada correctamente", "success");
};

const handleShowData = (guest: Guest) => {
  guestToShow.value = guest;
  showGuestDetails.value = true;
};

const closeGuestDetails = () => {
  showGuestDetails.value = false;
  guestToShow.value = null;
};
</script>

<template>
  <div class="min-h-screen bg-background">
    <AdminHeader />

    <main class="py-10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Breadcrumbs -->
        <div class="mb-6 wid">
          <AdminBreadcrumbs />
        </div>
        <!-- Actions -->
        <GuestActions
          @export="handleExport"
          @import="handleImport"
          @showData="handleShowData"
        />

        <!-- Filters -->
        <GuestFilters
          v-model:search="searchQuery"
          v-model:status="selectedStatus"
          v-model:type="selectedType"
        />

        <!-- Guest Table -->
        <GuestTable
          :search-query="searchQuery"
          :selected-status="selectedStatus"
          :selected-type="selectedType"
          @share="handleShare"
          @showData="handleShowData"
          @reminder="handleReminder"
          @delete="handleDeleteGuest"
        />

        <!-- Delete Confirmation Dialog -->
        <ConfirmDialog
          v-if="showDeleteConfirm"
          title="Eliminar Invitado"
          :message="`¿Estás seguro de eliminar a ${guestToDelete?.name}?`"
          @confirm="confirmDelete"
          @cancel="showDeleteConfirm = false"
        />
      </div>
    </main>

    <GuestDetailsModal
      :show="showGuestDetails"
      :guest="guestToShow"
      @close="closeGuestDetails"
    />
    <GuestImportModal v-if="showImportModal" @close="showImportModal = false" />
  </div>
</template>
