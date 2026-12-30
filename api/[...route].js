import adminData from "../SAHHA_NET_Repaired/api/admin-data.js";
import contact from "../SAHHA_NET_Repaired/api/contact.js";
import doctorSurvey from "../SAHHA_NET_Repaired/api/doctor-survey.js";
import patientSurvey from "../SAHHA_NET_Repaired/api/patient-survey.js";
import pilotRegister from "../SAHHA_NET_Repaired/api/pilot-register.js";
import stats from "../SAHHA_NET_Repaired/api/stats.js";

const handlers = {
  "admin-data": adminData,
  contact,
  "doctor-survey": doctorSurvey,
  "patient-survey": patientSurvey,
  "pilot-register": pilotRegister,
  stats,
};

export default async function handler(req, res) {
  const pathname = String(req.url || "").split("?")[0];
  const routeName = pathname.split("/").filter(Boolean).at(-1);
  const routeHandler = handlers[routeName];

  if (!routeHandler) {
    return res.status(404).json({ error: "API route not found" });
  }

  return routeHandler(req, res);
}
