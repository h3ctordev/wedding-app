import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { GuestService } from "@/services/guests";
import { generateGuestCode } from "@/utils/guest";
import type { Guest, GuestStatus } from "@/types/guest";

export const useGuestsStore = defineStore("guests", () => {
  const guests = ref<Guest[]>([]);
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  // Getters
  const totalGuests = computed(() => guests.value.length);
  // const guestCompanionsCount = computed(() => guests.value.filter((guest) => guest.companions && guest).length);
  const confirmedCount = computed(
    () => guests.value.filter((guest) => guest.status === "confirmed").length
  );
  const pendingCount = computed(
    () => guests.value.filter((guest) => guest.status === "pending").length
  );
  const declinedCount = computed(
    () => guests.value.filter((guest) => guest.status === "declined").length
  );
  const dietaryRestrictionsCount = computed(
    () => guests.value.filter((guest) => guest.dietaryRestrictions).length
  );

  const guestsByTypeCount = computed(() => {
    const types = ["family", "friend"];
    const result = types.reduce(
      (acc: { [key: string]: number }, type: string) => {
        acc[type] = guests.value.filter((guest) => guest.type === type).length;
        return acc;
      },
      {}
    );
    return `${result.family}   /   ${result.friend} `;
  });

  // Actions
  const fetchGuests = async () => {
    isLoading.value = true;
    error.value = null;

    try {
      const data = await GuestService.getAll();
      guests.value = data;
    } catch (err) {
      error.value = "Error fetching guests";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  const findGuestByCode = async (code: string): Promise<Guest | null> => {
    isLoading.value = true;
    error.value = null;

    try {
      const guest = await GuestService.getByCode(code);
      return guest;
    } catch (err) {
      error.value = "Error finding guest";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  const addGuest = async (
    guestData: Omit<Guest, "id" | "code" | "createdAt" | "updatedAt">
  ) => {
    isLoading.value = true;
    error.value = null;

    try {
      const now = new Date().toISOString();
      const newGuest: Guest = {
        id: crypto.randomUUID(),
        code: generateGuestCode(),
        createdAt: now,
        updatedAt: now,
        ...guestData,
      };

      const createdGuest = await GuestService.create(newGuest);
      guests.value.push(createdGuest);
      return createdGuest;
    } catch (err) {
      error.value = "Error adding guest";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  const updateGuest = async (code: string, data: Partial<Guest>) => {
    isLoading.value = true;
    error.value = null;

    try {
      const updatedGuest = await GuestService.update(code, data);

      const index = guests.value.findIndex((g) => g.code === code);
      if (index !== -1) {
        guests.value[index] = updatedGuest;
      }

      return updatedGuest;
    } catch (err) {
      error.value = "Error al actualizar el invitado";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  const updateGuestStatus = async (code: string, status: GuestStatus) => {
    return updateGuest(code, { status });
  };

  const removeGuest = async (code: string) => {
    isLoading.value = true;
    error.value = null;

    try {
      await GuestService.delete(code);
      guests.value = guests.value.filter((g) => g.code !== code);
      return true;
    } catch (err) {
      error.value = "Error removing guest";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  return {
    // State
    guests,
    isLoading,
    error,

    // Getters
    totalGuests,
    confirmedCount,
    pendingCount,
    declinedCount,
    dietaryRestrictionsCount,
    guestsByTypeCount,

    // Actions
    fetchGuests,
    findGuestByCode,
    addGuest,
    updateGuest,
    updateGuestStatus,
    removeGuest,
  };
});
