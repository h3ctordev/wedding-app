export interface Guest {
  _id?: string;
  id: string;
  code: string;
  name: string;
  type: "individual" | "family" | "friend";
  maxGuests: number;
  hasCompanion?: boolean;
  allowedCompanion: boolean;
  civilCeremony?: boolean;
  status?: "pending" | "confirmed" | "declined";
  email?: string;
  phone: string;
  companions?: string[];
  companionName?: string;
  dietaryRestrictions?: string;
  additionalNotes?: string;
  createdAt: string;
  updatedAt: string;
  confirmedAt?: string;
  declinedAt?: string;
}

export type GuestStatus = "pending" | "confirmed" | "declined";
export type GuestType = "individual" | "family" | "friend";
