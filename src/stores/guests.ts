import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { GuestService } from "@/services/guests";
import type { Guest, GuestStatus } from "@/types/guest";
import {
  fnToLocaleStringDate,
  generateDateRange,
  fnToStringDate,
} from "@/utils/date";

const days = import.meta.env?.VITE_DAYS_RANGE || 7;
const firstInvitationDate =
  import.meta.env?.VITE_FIRST_INVITATION_DATE || "2025-01-08";

const dateRange = generateDateRange(days, false);

export const useGuestsStore = defineStore("guests", () => {
  const guests = ref<Guest[]>([]);
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  // Getters
  const totalGuests = computed(() => guests.value.length);
  const guestCompanionsCount = computed(
    () =>
      guests.value.filter(
        (guest) =>
          guest.hasCompanion &&
          (guest.companionName?.length ?? 0) > 0 &&
          guest.allowedCompanion
      ).length
  );
  const guestsConfirmed = computed(() =>
    guests.value.filter((guest) => guest.status === "confirmed")
  );
  const guestsPending = computed(() =>
    guests.value.filter((guest) => guest.status === "pending")
  );
  const guestsDeclined = computed(() =>
    guests.value.filter((guest) => guest.status === "declined")
  );

  const howManyGuestsConfirmedByDay = computed(() => {
    return dateRange.map((date) => {
      const confirmedCountByD = guestsConfirmed.value.filter(
        (guest) =>
          guest.confirmedAt &&
          fnToStringDate(new Date(guest.confirmedAt)) ===
            fnToStringDate(new Date(date))
      ).length;
      return {
        date: fnToStringDate(new Date(date)),
        value: confirmedCountByD,
      };
    });
  });

  const howManyGuestsDeclinedByDay = computed(() => {
    return dateRange.map((date) => {
      const confirmedCountByD = guestsDeclined.value.filter(
        (guest) =>
          guest.declinedAt &&
          fnToStringDate(new Date(guest.declinedAt)) ===
            fnToStringDate(new Date(date))
      ).length;
      return {
        date: fnToStringDate(new Date(date)),
        value: confirmedCountByD,
      };
    });
  });

  const howManyGuestsPendingByDay = computed(() => {
    return dateRange.map((date) => {
      const pendingCountByD = guestsPending.value.filter(
        (guest) =>
          guest.createdAt && new Date(guest.createdAt) <= new Date(date)
      ).length;
      return {
        date: fnToStringDate(new Date(date)),
        value: pendingCountByD,
      };
    });
  });

  const howManyGuestsTotalByDay = computed(() => {
    return dateRange.map((date) => {
      const totalGuestsByD = guests.value.filter(
        (guest) =>
          guest.createdAt && new Date(guest.createdAt) <= new Date(date)
      ).length;
      return {
        date: fnToStringDate(new Date(date)),
        value: totalGuestsByD,
      };
    });
  });

  const confirmedCount = computed(() => guestsConfirmed.value.length);
  const pendingCount = computed(() => guestsPending.value.length);
  const declinedCount = computed(() => guestsDeclined.value.length);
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

  const totalGuestsAndCompanions = computed(() => {
    return confirmedCount.value + guestCompanionsCount.value;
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
    const phone = guestData.phone.toString().includes("+")
      ? guestData.phone.toString()
      : `+${guestData.phone.toString()}`;
    try {
      const newGuest = await GuestService.create({ ...guestData, phone });
      guests.value.push(newGuest);
    } catch (err) {
      error.value = "Error adding guest";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  const updateGuest = async (code: string, guestData: Partial<Guest>) => {
    isLoading.value = true;
    error.value = null;

    try {
      const updatedGuest = await GuestService.update(code, guestData);
      const index = guests.value.findIndex((guest) => guest.code === code);
      if (index !== -1) {
        guests.value[index] = updatedGuest;
      }
    } catch (err) {
      error.value = "Error updating guest";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  const updateGuestRsvp = async (code: string, guestData: Partial<Guest>) => {
    isLoading.value = true;
    error.value = null;

    try {
      const updatedGuest = await GuestService.updateRsvp(code, guestData);
      const index = guests.value.findIndex((guest) => guest.code === code);
      if (index !== -1) {
        guests.value[index] = updatedGuest;
      }
    } catch (err) {
      error.value = "Error updating guest";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  const updateGuestStatus = async (code: string, status: GuestStatus) => {
    return updateGuest(code, { status });
  };

  const deleteGuest = async (code: string) => {
    isLoading.value = true;
    error.value = null;
    try {
      await GuestService.delete(code);
      guests.value = guests.value.filter((guest) => guest.code !== code);
    } catch (err) {
      error.value = "Error deleting guest";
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
    guestCompanionsCount,
    totalGuestsAndCompanions,
    guestsConfirmed,
    guestsPending,
    guestsDeclined,
    howManyGuestsConfirmedByDay,
    howManyGuestsDeclinedByDay,
    howManyGuestsPendingByDay,
    howManyGuestsTotalByDay,

    // Actions
    fetchGuests,
    findGuestByCode,
    addGuest,
    updateGuest,
    updateGuestStatus,
    deleteGuest,
    updateGuestRsvp,
  };
});
