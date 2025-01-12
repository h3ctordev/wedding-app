import moment from "moment-timezone";

const timeZone = import.meta.env?.VITE_TIMEZONE || "America/Santiago";

moment.tz.setDefault(timeZone);
moment.locale("es");

export const generateDateRange = (
  days: number,
  format: string = "YYYY-MM-DD"
) =>
  Array.from({ length: days }, (_, i) => {
    return moment().endOf("day").subtract(i, "days").format(format);
  }).reverse();
