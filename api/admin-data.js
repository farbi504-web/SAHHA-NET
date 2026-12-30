import { createSupabaseProxy } from "../server/edge-proxy.js";
export default createSupabaseProxy("admin-data", "GET");
