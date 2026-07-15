import { NotebookText, Pencil, Backpack, Paperclip, Gift, StickyNote, type LucideIcon } from "lucide-react";
import type { Category } from "./types";

export const CATEGORY_ICONS: Record<Category, LucideIcon> = {
  cuadernos: NotebookText,
  lapices: Pencil,
  mochilas: Backpack,
  oficina: Paperclip,
  regalos: Gift,
  papeleria: StickyNote,
};
