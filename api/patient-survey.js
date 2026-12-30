import { createSupabaseProxy } from "../server/edge-proxy.js";
export default createSupabaseProxy("patient-survey", "POST");
