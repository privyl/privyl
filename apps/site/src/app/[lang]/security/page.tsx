import { legalRoute } from "@/components/LegalPage";

const route = legalRoute("security");
export const generateMetadata = route.generateMetadata;
export default route.Page;
