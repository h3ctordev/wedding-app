import { useToast } from "@/composables/useToast";
export const copyToClipboard = async (text: string) => {
  try {
    const { addToast } = useToast();
    await navigator.clipboard.writeText(text);
    // You could add a toast notification here
    addToast("Copiado en papelera", "success");
  } catch (err) {
    console.error("Failed to copy text: ", err);
  }
};
