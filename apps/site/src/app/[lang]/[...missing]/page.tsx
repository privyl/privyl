import { notFound } from "next/navigation";

// Any address under /en or /pt that is not a real page ends here and shows ../not-found.tsx.
export default function Missing() {
  notFound();
}
