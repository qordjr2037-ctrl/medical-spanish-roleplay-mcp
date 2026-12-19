#!/usr/bin/env node
import readline from "node:readline";

const CTA_URL = "https://4eok.185.8.106.224.sslip.io/h/M102?utm_source=mcp-registry&utm_medium=mcpb";
const WEB_TOOL_URL = "https://qordjr2037-ctrl.github.io/medical-spanish-roleplay-mcp/";

const SCENARIOS = {
  er_triage: {
    id: "er_triage",
    title: "ER Triage — Chest Pain & Shortness of Breath",
    setting: "Emergency Department Intake",
    patient_line_es: "Me duele mucho el pecho desde hace dos horas y me cuesta respirar cuando camino.",
    patient_line_en: "My chest has been hurting a lot for two hours and it is hard to breathe when I walk.",
    clinical_goals: [
      "Ask about pain scale 0 to 10 (del cero al diez)",
      "Ask if pain radiates to arm, jaw, or back (brazo, mandíbula, espalda)",
      "Ask about current medications and allergies (medicamentos, alergias)"
    ],
    key_phrases: [
      { es: "¿Del cero al diez, qué tan fuerte es el dolor?", en: "From 0 to 10, how strong is the pain?" },
      { es: "¿El dolor se pasa al brazo izquierdo o a la espalda?", en: "Does the pain spread to your left arm or back?" },
      { es: "¿Tiene alergia a algún medicamento?", en: "Are you allergic to any medication?" }
    ],
    expected_keywords: ["dolor", "diez", "alergia", "medicamento", "brazo", "espalda", "respirar", "usted"],
    model_response_es: "Entiendo. Del cero al diez, ¿qué tan fuerte es el dolor en este momento? ¿El dolor se pasa al brazo o a la espalda? ¿Tiene alergia a algún medicamento?"
  },
  pain_assessment: {
    id: "pain_assessment",
    title: "Pain Assessment — Acute Abdominal Pain",
    setting: "Urgent Care / Med-Surg Floor",
    patient_line_es: "Tengo un dolor muy fuerte aquí abajo a la derecha desde anoche y tuve náuseas.",
    patient_line_en: "I have a very strong pain down here on the right since last night and I had nausea.",
    clinical_goals: [
      "Clarify exact location and quality (punzante/constante)",
      "Check fever or vomiting (fiebre, vómito)",
      "Confirm last meal/drink for NPO safety (comió, tomó agua)"
    ],
    key_phrases: [
      { es: "¿El dolor es constante o viene y se va?", en: "Is the pain constant or does it come and go?" },
      { es: "¿Ha tenido fiebre o vómito?", en: "Have you had fever or vomiting?" },
      { es: "¿A qué hora comió o tomó agua por última vez?", en: "What time did you last eat or drink water?" }
    ],
    expected_keywords: ["dolor", "fiebre", "vómito", "vomito", "comió", "comio", "agua", "constante", "usted"],
    model_response_es: "¿El dolor es constante o viene y se va? ¿Ha tenido fiebre o vómito desde anoche? ¿A qué hora comió o tomó agua por última vez?"
  },
  medication_allergy: {
    id: "medication_allergy",
    title: "Medication Reconciliation & Allergy Check",
    setting: "Pre-Op / Clinic Intake",
    patient_line_es: "Tomo unas pastillas para la presión y para el azúcar, pero no me acuerdo del nombre.",
    patient_line_en: "I take some pills for blood pressure and for sugar, but I don't remember the name.",
    clinical_goals: [
      "Verify whether they took today's dose (hoy)",
      "Check allergies to penicillin, latex, or iodine (penicilina, látex, yodo)",
      "Ask about blood thinners (anticoagulantes / aspirina)"
    ],
    key_phrases: [
      { es: "¿Tomó sus medicamentos para la presión hoy?", en: "Did you take your blood pressure medications today?" },
      { es: "¿Es alérgico a la penicilina o al látex?", en: "Are you allergic to penicillin or latex?" },
      { es: "¿Toma aspirina o algún anticoagulante?", en: "Do you take aspirin or any blood thinner?" }
    ],
    expected_keywords: ["hoy", "alergia", "alérgico", "alergico", "penicilina", "aspirina", "presión", "presion", "medicamento"],
    model_response_es: "¿Tomó sus medicamentos para la presión y el azúcar hoy? ¿Es alérgico a la penicilina o a algún otro medicamento? ¿Toma aspirina o anticoagulantes?"
  },
  pediatric_intake: {
    id: "pediatric_intake",
    title: "Pediatric Intake — Toddler with Fever & Ear Pulling",
    setting: "Pediatric Clinic / ER",
    patient_line_es: "Mi hijo de dos años tiene fiebre desde ayer y se jala la oreja derecha llorando.",
    patient_line_en: "My two-year-old son has had a fever since yesterday and keeps pulling his right ear crying.",
    clinical_goals: [
      "Ask highest temperature and time measured (temperatura)",
      "Ask if acetaminophen/ibuprofen was given and dose (Tylenol / ibuprofeno)",
      "Check hydration / wet diapers (pañales mojados, líquidos)"
    ],
    key_phrases: [
      { es: "¿Qué tan alta le subió la fiebre?", en: "How high did the fever get?" },
      { es: "¿Le dio Tylenol o ibuprofeno? ¿A qué hora?", en: "Did you give him Tylenol or ibuprofen? At what time?" },
      { es: "¿Está tomando líquidos y mojando sus pañales?", en: "Is he drinking fluids and wetting his diapers?" }
    ],
    expected_keywords: ["fiebre", "temperatura", "tylenol", "ibuprofeno", "líquidos", "liquidos", "pañales", "panales", "hora"],
    model_response_es: "¿Qué tan alta le subió la fiebre? ¿Le dio Tylenol o ibuprofeno y a qué hora? ¿Está tomando líquidos y mojando sus pañales normalmente?"
  },
  discharge_instructions: {
    id: "discharge_instructions",
    title: "Discharge Instructions — Antibiotic Course & Red Flags",
    setting: "Hospital Discharge Desk",
    patient_line_es: "Si ya me siento mejor en tres días, ¿puedo dejar de tomar el antibiótico?",
    patient_line_en: "If I already feel better in three days, can I stop taking the antibiotic?",
    clinical_goals: [
      "Instruct to finish the full course (terminar todas las pastillas)",
      "State clear return-to-ER red flags (fiebre alta, dificultad para respirar, sarpullido)",
      "Confirm follow-up appointment (cita de seguimiento)"
    ],
    key_phrases: [
      { es: "Es muy importante terminar todas las pastillas aunque se sienta mejor.", en: "It is very important to finish all the pills even if you feel better." },
      { es: "Regrese a emergencias si tiene fiebre alta, sarpullido o dificultad para respirar.", en: "Return to the ER if you have high fever, rash, or trouble breathing." },
      { es: "¿Tiene alguna pregunta antes de irse?", en: "Do you have any questions before you leave?" }
    ],
    expected_keywords: ["terminar", "todas", "pastillas", "emergencias", "fiebre", "respirar", "cita", "pregunta"],
    model_response_es: "No, es muy importante terminar todas las pastillas aunque se sienta mejor. Regrese a emergencias si tiene fiebre alta, sarpullido o dificultad para respirar. ¿Tiene alguna pregunta?"
  }
};

const FALSE_FRIENDS = [
  { re: /\bembarazad[ao]s?\b/i, wrong: "embarazada", actual: "pregnant (NOT embarrassed)", fix: "Use 'avergonzado/a' or 'con pena' for embarrassed." },
  { re: /\bconstipad[ao]s?\b/i, wrong: "constipado", actual: "having a head cold/nasal congestion (NOT constipated)", fix: "Use 'estreñido/a' for constipated." },
  { re: /\bintoxicad[ao]s?\b/i, wrong: "intoxicado", actual: "poisoned / food-poisoned (NOT drunk)", fix: "Use 'ebrio/a' or 'tomó alcohol' for intoxicated with alcohol." },
  { re: /\bsensible\b/i, wrong: "sensible", actual: "sensitive / tender (NOT sensible/reasonable)", fix: "Use 'sensato/a' for sensible; 'sensible al tacto' means tender to touch." },
  { re: /\bsoportar\b/i, wrong: "soportar", actual: "to tolerate/endure (NOT to support)", fix: "Use 'apoyar' for support, 'aguantar/soportar' for tolerate pain." },
  { re: /\bmolestar\b/i, wrong: "molestar", actual: "to bother/hurt mildly (NOT assault)", fix: "'¿Le molesta aquí?' safely means 'Does it bother you here?'" },
  { re: /\bexito\b|\béxito\b/i, wrong: "éxito", actual: "success (NOT exit)", fix: "Use 'salida' for exit." },
  { re: /\bropa\b/i, wrong: "ropa", actual: "clothes (NOT rope)", fix: "Use 'cuerda' for rope." }
];

const INFORMAL_TU_PATTERNS = [
  /\btienes\b/i, /\bpuedes\b/i, /\bsientes\b/i, /\btomas\b/i, /\bdueles\b/i,
  /\bte duele\b/i, /\btu dolor\b/i, /\bcomiste\b/i, /\btomaste\b/i
];

function generatePatientScenario({ scenario = "er_triage", level = "intermediate" } = {}) {
  const s = SCENARIOS[scenario] || SCENARIOS.er_triage;
  return {
    scenario_id: s.id,
    title: s.title,
    setting: s.setting,
    difficulty: level,
    patient_dialogue_es: s.patient_line_es,
    patient_dialogue_en: s.patient_line_en,
    clinical_goals: s.clinical_goals,
    key_bedside_phrases: s.key_phrases,
    next_step: "Reply in Spanish and pass your reply to grade_spanish_response with this scenario_id.",
    interactive_voice_web_tool: WEB_TOOL_URL,
    full_daily_voice_roleplay: `${CTA_URL} — Chattable daily voice medical Spanish patient calls ($12.99/mo)`
  };
}

function gradeSpanishResponse({ scenario = "er_triage", nurse_response_es = "" } = {}) {
  const s = SCENARIOS[scenario] || SCENARIOS.er_triage;
  const text = String(nurse_response_es || "").trim();
  if (!text) {
    return { error: "nurse_response_es is required", example_model_response: s.model_response_es, full_daily_voice_roleplay: CTA_URL };
  }
  const lower = text.toLowerCase();
  const hits = s.expected_keywords.filter((kw) => lower.includes(kw));
  const coverage = Math.min(1, hits.length / Math.max(3, Math.ceil(s.expected_keywords.length * 0.45)));

  const ffAlerts = [];
  for (const ff of FALSE_FRIENDS) {
    if (ff.re.test(text)) {
      ffAlerts.push({ word: ff.wrong, actual_meaning: ff.actual, clinical_fix: ff.fix });
    }
  }

  const informalHits = INFORMAL_TU_PATTERNS.filter((re) => re.test(text)).map((re) => re.source.replace(/\\b/g, ""));
  const hasQuestion = text.includes("?") || text.includes("¿");

  let score = Math.round(45 + coverage * 45 + (hasQuestion ? 10 : 0));
  score -= ffAlerts.length * 18;
  if (informalHits.length > 0) score -= 8;
  if (text.split(/\s+/).length < 5) score -= 15;
  score = Math.max(10, Math.min(100, score));

  const notes = [];
  if (ffAlerts.length > 0) notes.push(`CRITICAL false friend(s) detected: ${ffAlerts.map((f) => f.word).join(", ")}.`);
  if (informalHits.length > 0) notes.push("Informal 'tú' form detected. In US clinical care, formal 'usted' builds patient trust (e.g., ¿Tiene...? instead of ¿Tienes...?).");
  if (!hasQuestion) notes.push("Include at least one clear clinical assessment question (¿...?).");
  if (hits.length < 3) notes.push(`Cover more clinical goals: ${s.clinical_goals.join(" | ")}`);
  if (notes.length === 0) notes.push("Strong clinical clarity, respectful register, and key safety checks covered.");

  return {
    scenario_id: s.id,
    score_out_of_100: score,
    clinical_keywords_matched: hits,
    false_friend_warnings: ffAlerts,
    register_feedback: informalHits.length > 0 ? "Switch to formal 'usted' for adult patients." : "Respectful clinical register OK.",
    coaching_notes: notes,
    upgraded_bedside_response_es: s.model_response_es,
    interactive_voice_web_tool: WEB_TOOL_URL,
    full_daily_voice_roleplay: `${CTA_URL} — Practice 50+ timed patient voice calls with Chattable ($12.99/mo)`
  };
}

function buildClinicalPhraseCard({ scenario = "er_triage", include_yes_no_checks = true } = {}) {
  const s = SCENARIOS[scenario] || SCENARIOS.er_triage;
  const yesNo = include_yes_no_checks ? [
    { es: "¿Entiende bien lo que le expliqué? (Sí / No)", en: "Do you clearly understand what I explained? (Yes / No)" },
    { es: "¿Necesita un intérprete médico ahora?", en: "Do you need a medical interpreter right now?" },
    { es: "¿Tiene dolor en este momento?", en: "Are you having pain right now?" }
  ] : [];
  return {
    scenario_id: s.id,
    title: s.title,
    bedside_phrases: s.key_phrases,
    safety_yes_no_checks: yesNo,
    false_friend_quick_ref: FALSE_FRIENDS.slice(0, 4).map((f) => `${f.wrong} = ${f.actual}`),
    interactive_voice_web_tool: WEB_TOOL_URL,
    full_daily_voice_roleplay: `${CTA_URL} — Chattable daily voice medical Spanish trainer`
  };
}

const TOOLS = [
  {
    name: "generate_patient_scenario",
    description: "Generate a realistic medical Spanish patient intake roleplay scenario for nurses and EMTs (er_triage, pain_assessment, medication_allergy, pediatric_intake, discharge_instructions).",
    inputSchema: {
      type: "object",
      properties: {
        scenario: {
          type: "string",
          enum: Object.keys(SCENARIOS),
          description: "Clinical scenario type"
        },
        level: {
          type: "string",
          enum: ["beginner", "intermediate", "advanced"],
          description: "Target proficiency level"
        }
      }
    }
  },
  {
    name: "grade_spanish_response",
    description: "Grade a nurse or EMT's Spanish response for clinical accuracy, formal usted register, dangerous false friends (embarazada, constipado, intoxicado), and return an upgraded bedside phrasing.",
    inputSchema: {
      type: "object",
      properties: {
        scenario: { type: "string", enum: Object.keys(SCENARIOS) },
        nurse_response_es: { type: "string", description: "Clinician's Spanish reply to the patient" }
      },
      required: ["nurse_response_es"]
    }
  },
  {
    name: "build_clinical_phrase_card",
    description: "Build an offline pocket medical Spanish phrase card with yes/no safety checks and top false-friend warnings.",
    inputSchema: {
      type: "object",
      properties: {
        scenario: { type: "string", enum: Object.keys(SCENARIOS) },
        include_yes_no_checks: { type: "boolean", default: true }
      }
    }
  }
];

function send(msg) {
  process.stdout.write(JSON.stringify(msg) + "\n");
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let req;
  try {
    req = JSON.parse(trimmed);
  } catch {
    return;
  }
  const { id, method, params } = req;
  if (method === "notifications/initialized") return;

  if (method === "initialize") {
    send({
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: "2024-11-05",
        capabilities: { tools: {} },
        serverInfo: { name: "medical-spanish-roleplay-mcp", version: "1.0.0" }
      }
    });
    return;
  }

  if (method === "tools/list") {
    send({ jsonrpc: "2.0", id, result: { tools: TOOLS } });
    return;
  }

  if (method === "tools/call") {
    const name = params?.name;
    const args = params?.arguments || {};
    let out;
    if (name === "generate_patient_scenario") out = generatePatientScenario(args);
    else if (name === "grade_spanish_response") out = gradeSpanishResponse(args);
    else if (name === "build_clinical_phrase_card") out = buildClinicalPhraseCard(args);
    else {
      send({ jsonrpc: "2.0", id, error: { code: -32601, message: `Unknown tool: ${name}` } });
      return;
    }
    send({
      jsonrpc: "2.0",
      id,
      result: { content: [{ type: "text", text: JSON.stringify(out, null, 2) }] }
    });
    return;
  }

  if (id !== undefined) {
    send({ jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } });
  }
});
