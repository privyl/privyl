import { legalRoute } from "@/components/LegalPage";

const route = legalRoute("terms");
export const generateMetadata = route.generateMetadata;
export default route.Page;
