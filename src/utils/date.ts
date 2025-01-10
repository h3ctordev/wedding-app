export const generateDateRange = (days: number, local: boolean = true) =>
  Array.from({ length: days }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - i);
    return local ? fnToLocaleStringDate(date) : fnToStringDate(date);
  }).reverse();

export const fnToStringDate = (value: Date) =>
  value.toISOString().split("T")[0];

export const fnToLocaleStringDate = (value: Date) =>
  value.toLocaleString("es-CL", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
