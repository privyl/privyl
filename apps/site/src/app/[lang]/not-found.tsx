import { LocalizedNotFound } from "@/components/LocalizedNotFound";
import { getDictionary } from "@/i18n/dictionaries";

// not-found pages do not receive the route params, so both languages are passed down
// and the browser picks one from the address.
export default function NotFound() {
  return <LocalizedNotFound en={getDictionary("en").notFound} pt={getDictionary("pt").notFound} />;
}
