const GUEST_CODE_MIN_LENGTH = 6;
const GUEST_CODE_MAX_LENGTH = 12;

export const validateGuestCode = (code: string): boolean => {
  const codeRegex = new RegExp(
    `^[A-Z0-9]{${GUEST_CODE_MIN_LENGTH},${GUEST_CODE_MAX_LENGTH}}$`
  );
  return codeRegex.test(code);
};

export const formatGuestType = (type: string): string => {
  const types = {
    individual: "Individual",
    family: "Familia",
    friend: "Amigo",
  };
  return types[type as keyof typeof types] || type;
};

export const formatGuestStatus = (status: string): string => {
  const statuses = {
    pending: "Pendiente",
    confirmed: "Confirmado",
    declined: "Declinado",
  };
  return statuses[status as keyof typeof statuses] || status;
};
