import { legalRoute } from "@/components/LegalPage";

const route = legalRoute("privacy");
export const generateMetadata = route.generateMetadata;
export default route.Page;
