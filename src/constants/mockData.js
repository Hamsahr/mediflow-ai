// MEDIFLOW AI - Realistic Indian Healthcare Database

export const DOCTOR_PROFILE_DATA = {
  name: "Dr. Ananya Rao",
  specialty: "General Physician",
  qualification: "MBBS, MD (Internal Medicine)",
  experience: "12 Years",
  licenseNo: "KMC-58492",
  email: "dr.ananya@mediflow.ai",
  phone: "+91-9876543210",
  clinicName: "Rao Health Care Clinic",
  clinicAddress: "102, 100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038",
  languages: ["English", "Kannada", "Hindi"],
  avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300",
  themeMode: "light"
};

export const INITIAL_PATIENTS = [
  {
    id: "PT-1001",
    name: "Rahul Sharma",
    age: 38,
    gender: "Male",
    phone: "+91 98450 12345",
    email: "rahul.sharma@example.com",
    bloodGroup: "O+",
    address: "Indiranagar, Bengaluru",
    medicalHistory: ["Essential Hypertension (Stage 1)", "Seasonal Allergies"],
    allergies: ["Penicillin"],
    currentMedications: ["Telmisartan 40mg daily", "Dolo 650mg PRN"],
    emergencyContact: "Sunita Sharma (Wife) - +91 98450 99887",
    lastVisit: "2026-07-25",
    nextFollowUp: "2026-08-25",
    status: "Active",
    vitals: { bp: "138/88 mmHg", pulse: "74 bpm", temp: "98.4 °F", weight: "72 kg", height: "174 cm", bmi: "23.8", oxygen: "98%" },
    notes: "Patient compliance is high. Monitors blood pressure regularly at home."
  },
  {
    id: "PT-1002",
    name: "Priya Nair",
    age: 29,
    gender: "Female",
    phone: "+91 97312 84720",
    email: "priya.nair@example.com",
    bloodGroup: "B+",
    address: "Koramangala, Bengaluru",
    medicalHistory: ["Primary Hypothyroidism", "Vitamin D Deficiency"],
    allergies: ["Sulfa drugs"],
    currentMedications: ["Thyronorm 50mcg daily", "Calcirol 60k IU weekly"],
    emergencyContact: "Ramesh Nair (Father) - +91 97312 00112",
    lastVisit: "2026-07-24",
    nextFollowUp: "2026-08-24",
    status: "Active",
    vitals: { bp: "116/76 mmHg", pulse: "70 bpm", temp: "98.6 °F", weight: "58 kg", height: "162 cm", bmi: "22.1", oxygen: "99%" },
    notes: "TSH levels stabilizing. Advised morning empty stomach dose."
  },
  {
    id: "PT-1003",
    name: "Arjun Reddy",
    age: 52,
    gender: "Male",
    phone: "+91 99001 55432",
    email: "arjun.reddy@example.com",
    bloodGroup: "A+",
    address: "Jayanagar, Bengaluru",
    medicalHistory: ["Type 2 Diabetes Mellitus", "Dyslipidemia"],
    allergies: ["None known"],
    currentMedications: ["Metformin SR 500mg BID", "Glimepiride 1mg daily"],
    emergencyContact: "Kavitha Reddy (Wife) - +91 99001 88990",
    lastVisit: "2026-07-22",
    nextFollowUp: "2026-08-22",
    status: "Active",
    vitals: { bp: "132/84 mmHg", pulse: "76 bpm", temp: "98.2 °F", weight: "81 kg", height: "176 cm", bmi: "26.1", oxygen: "97%" },
    notes: "Fasting blood sugar 142 mg/dL. Strict low glycemic diet advised."
  },
  {
    id: "PT-1004",
    name: "Sneha Kulkarni",
    age: 34,
    gender: "Female",
    phone: "+91 98860 99887",
    email: "sneha.kulkarni@example.com",
    bloodGroup: "AB+",
    address: "Whitefield, Bengaluru",
    medicalHistory: ["Migraine with Aura", "Iron Deficiency Anemia"],
    allergies: ["NSAIDs (Severe GI distress)"],
    currentMedications: ["Paracetamol 650mg PRN", "Autrin Iron Capsules daily"],
    emergencyContact: "Vikram Kulkarni (Husband) - +91 98860 11223",
    lastVisit: "2026-07-20",
    nextFollowUp: "2026-08-20",
    status: "Active",
    vitals: { bp: "110/72 mmHg", pulse: "68 bpm", temp: "98.5 °F", weight: "56 kg", height: "160 cm", bmi: "21.9", oxygen: "99%" },
    notes: "Migraine frequency reduced. Hemoglobin improving."
  },
  {
    id: "PT-1005",
    name: "Rohan Patel",
    age: 45,
    gender: "Male",
    phone: "+91 96112 43210",
    email: "rohan.patel@example.com",
    bloodGroup: "O-",
    address: "HSR Layout, Bengaluru",
    medicalHistory: ["Dyslipidemia", "Non-Alcoholic Fatty Liver (NAFLD)"],
    allergies: ["Dust allergy"],
    currentMedications: ["Atorvastatin 10mg daily", "Ursodeoxycholic acid 300mg"],
    emergencyContact: "Neha Patel (Wife) - +91 96112 99001",
    lastVisit: "2026-07-25",
    nextFollowUp: "2026-08-25",
    status: "Active",
    vitals: { bp: "126/80 mmHg", pulse: "72 bpm", temp: "98.6 °F", weight: "79 kg", height: "172 cm", bmi: "26.7", oxygen: "98%" },
    notes: "Lipid panel showing steady improvement with low fat diet."
  },
  {
    id: "PT-1006",
    name: "Meera Iyer",
    age: 62,
    gender: "Female",
    phone: "+91 94480 33211",
    email: "meera.iyer@example.com",
    bloodGroup: "B-",
    address: "Malleshwaram, Bengaluru",
    medicalHistory: ["Bilateral Knee Osteoarthritis", "Essential Hypertension"],
    allergies: ["Aspirin"],
    currentMedications: ["Amlodipine 5mg daily", "Shelcal 500mg daily"],
    emergencyContact: "Srinivasan Iyer (Husband) - +91 94480 44556",
    lastVisit: "2026-07-18",
    nextFollowUp: "2026-08-18",
    status: "Active",
    vitals: { bp: "134/82 mmHg", pulse: "66 bpm", temp: "98.1 °F", weight: "67 kg", height: "158 cm", bmi: "26.8", oxygen: "96%" },
    notes: "Physiotherapy recommended for quadriceps strengthening."
  },
  {
    id: "PT-1007",
    name: "Karthik Gowda",
    age: 27,
    gender: "Male",
    phone: "+91 97400 11223",
    email: "karthik.gowda@example.com",
    bloodGroup: "A-",
    address: "Rajajinagar, Bengaluru",
    medicalHistory: ["Bronchial Asthma", "Allergic Rhinitis"],
    allergies: ["Pollen", "Dust Mites"],
    currentMedications: ["Foracort 200 Inhaler BID", "Montair-LC daily"],
    emergencyContact: "Suresh Gowda (Father) - +91 97400 88776",
    lastVisit: "2026-07-25",
    nextFollowUp: "2026-08-10",
    status: "Active",
    vitals: { bp: "118/74 mmHg", pulse: "78 bpm", temp: "98.6 °F", weight: "68 kg", height: "178 cm", bmi: "21.5", oxygen: "99%" },
    notes: "Peak flow readings satisfactory. Inhaler technique verified."
  },
  {
    id: "PT-1008",
    name: "Anjali Verma",
    age: 41,
    gender: "Female",
    phone: "+91 98100 66778",
    email: "anjali.verma@example.com",
    bloodGroup: "O+",
    address: "JP Nagar, Bengaluru",
    medicalHistory: ["Gastroesophageal Reflux Disease (GERD)", "Chronic Gastritis"],
    allergies: ["None known"],
    currentMedications: ["Pan-D daily", "Gelusil Syrup PRN"],
    emergencyContact: "Rajesh Verma (Husband) - +91 98100 33445",
    lastVisit: "2026-07-21",
    nextFollowUp: "2026-08-21",
    status: "Active",
    vitals: { bp: "120/78 mmHg", pulse: "72 bpm", temp: "98.4 °F", weight: "61 kg", height: "163 cm", bmi: "23.0", oxygen: "98%" },
    notes: "Acidity under control. Diet modifications working well."
  },
  {
    id: "PT-1009",
    name: "Vikram Singh",
    age: 58,
    gender: "Male",
    phone: "+91 99452 77889",
    email: "vikram.singh@example.com",
    bloodGroup: "AB-",
    address: "Electronic City, Bengaluru",
    medicalHistory: ["Coronary Artery Disease (Stent 2021)", "Hypertension"],
    allergies: ["Contrast Dye"],
    currentMedications: ["Clopidogrel 75mg daily", "Metoprolol 25mg daily", "Rosuvastatin 20mg"],
    emergencyContact: "Harpreet Singh (Brother) - +91 99452 11223",
    lastVisit: "2026-07-25",
    nextFollowUp: "2026-08-25",
    status: "Active",
    vitals: { bp: "124/76 mmHg", pulse: "62 bpm", temp: "98.3 °F", weight: "76 kg", height: "173 cm", bmi: "25.4", oxygen: "97%" },
    notes: "2D Echo normal EF 60%. Cardiac parameters stable."
  },
  {
    id: "PT-1010",
    name: "Lakshmi Narayan",
    age: 67,
    gender: "Female",
    phone: "+91 94801 22334",
    email: "lakshmi.n@example.com",
    bloodGroup: "A+",
    address: "Basavanagudi, Bengaluru",
    medicalHistory: ["Postmenopausal Osteoporosis", "Hypertension"],
    allergies: ["Codeine"],
    currentMedications: ["Losartan 50mg daily", "Calcirol Sachets weekly"],
    emergencyContact: "Narayanan Swamy (Son) - +91 94801 99887",
    lastVisit: "2026-07-15",
    nextFollowUp: "2026-08-15",
    status: "Active",
    vitals: { bp: "130/80 mmHg", pulse: "68 bpm", temp: "98.2 °F", weight: "54 kg", height: "155 cm", bmi: "22.5", oxygen: "97%" },
    notes: "Calcium intake adequate. Fall prevention measures advised."
  },
  {
    id: "PT-1011",
    name: "Neha Joshi",
    age: 31,
    gender: "Female",
    phone: "+91 98200 44556",
    email: "neha.joshi@example.com",
    bloodGroup: "B+",
    address: "Banashankari, Bengaluru",
    medicalHistory: ["Polycystic Ovary Syndrome (PCOS)", "Vitamin D Deficiency"],
    allergies: ["Erythromycin"],
    currentMedications: ["Metformin 500mg daily", "Vitamin D3 60,000 IU weekly"],
    emergencyContact: "Amit Joshi (Husband) - +91 98200 11223",
    lastVisit: "2026-07-23",
    nextFollowUp: "2026-08-23",
    status: "Active",
    vitals: { bp: "114/74 mmHg", pulse: "74 bpm", temp: "98.6 °F", weight: "64 kg", height: "164 cm", bmi: "23.8", oxygen: "99%" },
    notes: "Ultrasound reports reviewed. Weight management ongoing."
  },
  {
    id: "PT-1012",
    name: "Amit Desai",
    age: 50,
    gender: "Male",
    phone: "+91 98701 99112",
    email: "amit.desai@example.com",
    bloodGroup: "O+",
    address: "Sadashivanagar, Bengaluru",
    medicalHistory: ["Hyperuricemia (Gout)", "Mild Fatty Liver"],
    allergies: ["Allopurinol"],
    currentMedications: ["Febuxostat 40mg daily", "Liv 52 DS BID"],
    emergencyContact: "Deepa Desai (Wife) - +91 98701 44556",
    lastVisit: "2026-07-25",
    nextFollowUp: "2026-08-25",
    status: "Active",
    vitals: { bp: "128/82 mmHg", pulse: "76 bpm", temp: "98.4 °F", weight: "82 kg", height: "175 cm", bmi: "26.8", oxygen: "98%" },
    notes: "Uric acid 5.8 mg/dL. No recent gout flares."
  }
];

export const INITIAL_APPOINTMENTS = [
  {
    id: "APT-801",
    patientId: "PT-1001",
    patientName: "Rahul Sharma",
    doctorName: "Dr. Ananya Rao",
    date: "2026-07-25",
    time: "09:30 AM",
    reason: "Hypertension follow-up & Blood Pressure log review",
    status: "Completed",
    room: "Consultation Room 1",
    type: "Follow-up"
  },
  {
    id: "APT-802",
    patientId: "PT-1003",
    patientName: "Arjun Reddy",
    doctorName: "Dr. Ananya Rao",
    date: "2026-07-25",
    time: "10:15 AM",
    reason: "Fasting Blood Sugar check & Metformin dosage review",
    status: "In-Progress",
    room: "Consultation Room 1",
    type: "Routine Checkup"
  },
  {
    id: "APT-803",
    patientId: "PT-1005",
    patientName: "Rohan Patel",
    doctorName: "Dr. Ananya Rao",
    date: "2026-07-25",
    time: "11:00 AM",
    reason: "Lipid profile review & Liver Function Test evaluation",
    status: "Confirmed",
    room: "Consultation Room 2",
    type: "Results Review"
  },
  {
    id: "APT-804",
    patientId: "PT-1007",
    patientName: "Karthik Gowda",
    doctorName: "Dr. Ananya Rao",
    date: "2026-07-25",
    time: "11:45 AM",
    reason: "Asthma peak flow check & inhaler technique review",
    status: "Confirmed",
    room: "Consultation Room 1",
    type: "Follow-up"
  },
  {
    id: "APT-805",
    patientId: "PT-1009",
    patientName: "Vikram Singh",
    doctorName: "Dr. Ananya Rao",
    date: "2026-07-25",
    time: "04:00 PM",
    reason: "Post-stent ECG review & Cardiac risk assessment",
    status: "Confirmed",
    room: "Consultation Room 2",
    type: "Specialist Consultation"
  },
  {
    id: "APT-806",
    patientId: "PT-1002",
    patientName: "Priya Nair",
    doctorName: "Dr. Ananya Rao",
    date: "2026-07-25",
    time: "05:00 PM",
    reason: "Thyroid panel (TSH) report evaluation",
    status: "Confirmed",
    room: "Consultation Room 1",
    type: "Results Review"
  },
  {
    id: "APT-807",
    patientId: "PT-1011",
    patientName: "Neha Joshi",
    doctorName: "Dr. Ananya Rao",
    date: "2026-07-26",
    time: "10:00 AM",
    reason: "PCOS ultrasound follow-up & Vitamin D check",
    status: "Pending",
    room: "Consultation Room 1",
    type: "Follow-up"
  },
  {
    id: "APT-808",
    patientId: "PT-1012",
    patientName: "Amit Desai",
    doctorName: "Dr. Ananya Rao",
    date: "2026-07-26",
    time: "11:30 AM",
    reason: "Uric acid level check & Gout flare prevention",
    status: "Confirmed",
    room: "Consultation Room 2",
    type: "Routine Checkup"
  },
  {
    id: "APT-809",
    patientId: "PT-1008",
    patientName: "Anjali Verma",
    doctorName: "Dr. Ananya Rao",
    date: "2026-07-24",
    time: "03:30 PM",
    reason: "Acute GERD acidity consult",
    status: "Cancelled",
    room: "Consultation Room 1",
    type: "Follow-up"
  }
];

export const INITIAL_PRESCRIPTIONS = [
  {
    id: "RX-9001",
    patientId: "PT-1001",
    patientName: "Rahul Sharma",
    doctorName: "Dr. Ananya Rao",
    clinicName: "Rao Health Care Clinic",
    clinicAddress: "102, 100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038",
    clinicPhone: "+91-9876543210",
    licenseNo: "KMC-58492",
    date: "2026-07-25",
    symptoms: "Mild morning headache, elevated BP (138/88 mmHg).",
    diagnosis: "Essential Hypertension (Stage 1)",
    medicines: [
      { name: "Telmisartan", dosage: "40mg", frequency: "1-0-0 (Morning after breakfast)", duration: "30 Days", notes: "Monitor BP weekly" },
      { name: "Dolo 650", dosage: "650mg", frequency: "1-0-0 (PRN for headache)", duration: "5 Days", notes: "Take after meals" }
    ],
    instructions: "Reduce salt intake (< 5g/day). 30 mins morning walk daily. Avoid fried and junk foods.",
    followUpDate: "2026-08-25"
  },
  {
    id: "RX-9002",
    patientId: "PT-1003",
    patientName: "Arjun Reddy",
    doctorName: "Dr. Ananya Rao",
    clinicName: "Rao Health Care Clinic",
    clinicAddress: "102, 100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038",
    clinicPhone: "+91-9876543210",
    licenseNo: "KMC-58492",
    date: "2026-07-22",
    symptoms: "Postprandial lethargy, FBS 142 mg/dL.",
    diagnosis: "Type 2 Diabetes Mellitus - Uncontrolled Glycemia",
    medicines: [
      { name: "Metformin SR", dosage: "500mg", frequency: "1-0-1 (With meals)", duration: "30 Days", notes: "Do not crush tablet" },
      { name: "Glimepiride", dosage: "1mg", frequency: "1-0-0 (Before breakfast)", duration: "30 Days", notes: "Watch for hypoglycemia symptoms" }
    ],
    instructions: "Check fasting blood sugar 3x weekly. Strictly avoid refined sugars and soft drinks.",
    followUpDate: "2026-08-22"
  },
  {
    id: "RX-9003",
    patientId: "PT-1007",
    patientName: "Karthik Gowda",
    doctorName: "Dr. Ananya Rao",
    clinicName: "Rao Health Care Clinic",
    clinicAddress: "102, 100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038",
    clinicPhone: "+91-9876543210",
    licenseNo: "KMC-58492",
    date: "2026-07-25",
    symptoms: "Nocturnal dry cough, mild wheezing on exertion.",
    diagnosis: "Moderate Persistent Bronchial Asthma",
    medicines: [
      { name: "Foracort 200 Inhaler", dosage: "200mcg", frequency: "2 puffs BID (Morning & Night)", duration: "30 Days", notes: "Rinse mouth thoroughly after use" },
      { name: "Montair-LC", dosage: "10mg", frequency: "0-0-1 (At bedtime)", duration: "15 Days", notes: "Anti-allergic support" }
    ],
    instructions: "Avoid exposure to dust, smoke, and cold food/beverages. Keep inhaler accessible.",
    followUpDate: "2026-08-10"
  },
  {
    id: "RX-9004",
    patientId: "PT-1002",
    patientName: "Priya Nair",
    doctorName: "Dr. Ananya Rao",
    clinicName: "Rao Health Care Clinic",
    clinicAddress: "102, 100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038",
    clinicPhone: "+91-9876543210",
    licenseNo: "KMC-58492",
    date: "2026-07-24",
    symptoms: "Fatigue, dry skin, cold intolerance.",
    diagnosis: "Primary Hypothyroidism",
    medicines: [
      { name: "Thyronorm", dosage: "50mcg", frequency: "1-0-0 (Early morning empty stomach)", duration: "60 Days", notes: "Take 1 hour before tea or breakfast" }
    ],
    instructions: "Repeat serum TSH and Free T4 in 6 weeks.",
    followUpDate: "2026-08-24"
  },
  {
    id: "RX-9005",
    patientId: "PT-1008",
    patientName: "Anjali Verma",
    doctorName: "Dr. Ananya Rao",
    clinicName: "Rao Health Care Clinic",
    clinicAddress: "102, 100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038",
    clinicPhone: "+91-9876543210",
    licenseNo: "KMC-58492",
    date: "2026-07-21",
    symptoms: "Epigastric burning sensation, post-meal acidity.",
    diagnosis: "Gastroesophageal Reflux Disease (GERD)",
    medicines: [
      { name: "Pan-D", dosage: "40mg/30mg", frequency: "1-0-0 (30 mins before breakfast)", duration: "14 Days", notes: "Empty stomach" },
      { name: "Gelusil Syrup", dosage: "10ml", frequency: "1-1-1 (Post meals PRN)", duration: "10 Days", notes: "Shake well before use" }
    ],
    instructions: "Avoid oily, spicy foods and late-night dinners. Elevate head of bed by 15 degrees.",
    followUpDate: "2026-08-21"
  }
];

export const MOCK_REPORTS = {
  monthlyPatients: [
    { month: "Feb", count: 180, growth: "+8%" },
    { month: "Mar", count: 210, growth: "+16%" },
    { month: "Apr", count: 240, growth: "+14%" },
    { month: "May", count: 290, growth: "+20%" },
    { month: "Jun", count: 320, growth: "+10%" },
    { month: "Jul", count: 365, growth: "+14%" }
  ],
  revenueData: [
    { month: "Feb", revenue: 125000 },
    { month: "Mar", revenue: 140000 },
    { month: "Apr", revenue: 155000 },
    { month: "May", revenue: 168000 },
    { month: "Jun", revenue: 172000 },
    { month: "Jul", revenue: 185000 }
  ],
  commonDiseases: [
    { name: "Hypertension", percentage: 32, count: 116, color: "#0284C7" },
    { name: "Type 2 Diabetes", percentage: 24, count: 87, color: "#0F172A" },
    { name: "Asthma / Respiratory", percentage: 16, count: 58, color: "#14B8A6" },
    { name: "Thyroid Disorders", percentage: 12, count: 43, color: "#6366F1" },
    { name: "GERD / Acidity", percentage: 10, count: 36, color: "#F59E0B" },
    { name: "Others", percentage: 6, count: 25, color: "#64748B" }
  ],
  metrics: {
    totalPatients: 12,
    todayAppointments: 6,
    pendingFollowUps: 4,
    monthlyRevenue: "₹1,85,000",
    followUpRate: "94.2%",
    avgConsultationTime: "12 mins",
    patientSatisfaction: "98%"
  }
};

export const AI_PROMPT_PRESETS = [
  {
    category: "Consultation Summary",
    prompt: "Summarize today's consultations",
    description: "Generates an executive medical overview of today's patient visits."
  },
  {
    category: "Discharge Instructions",
    prompt: "Generate patient-friendly instructions",
    description: "Clear, empathetic instructions written in simple language for Indian patients."
  },
  {
    category: "Follow-up Communication",
    prompt: "Draft follow-up message",
    description: "Professional, warm patient engagement template via WhatsApp or SMS."
  },
  {
    category: "Medical Explanation",
    prompt: "Explain hypertension in simple language",
    description: "Translates high blood pressure concepts into non-technical language."
  },
  {
    category: "EHR Summary",
    prompt: "Summarize patient history",
    description: "Analyzes selected patient record, active conditions, and drug allergies."
  },
  {
    category: "Prescription Notes",
    prompt: "Generate prescription notes",
    description: "Creates dosage instructions and dietary precautions for active prescriptions."
  }
];

export const INITIAL_CHAT_SESSIONS = [
  {
    id: "session-1",
    title: "Today's Consultations Overview",
    date: "July 25, 2026",
    messages: [
      {
        id: 1,
        sender: 'ai',
        timestamp: '09:00 AM',
        content: `Namaste Dr. Ananya. I am your MediFlow AI Clinical Assistant. Select a patient record or choose a prompt template to generate SOAP notes, clinical summaries, or patient instructions.`
      },
      {
        id: 2,
        sender: 'user',
        timestamp: '09:05 AM',
        content: `Summarize today's consultations`
      },
      {
        id: 3,
        sender: 'ai',
        timestamp: '09:06 AM',
        content: `### Executive Summary of Today's Consultations (July 25, 2026)\n\n- **Total Scheduled:** 6 Consultations\n- **Completed:** 1 (Rahul Sharma - BP check)\n- **Active / Next:** Arjun Reddy (10:15 AM - Fasting Blood Sugar review)\n- **High-Priority Cases:**\n  1. Arjun Reddy - Fasting Blood Sugar 142 mg/dL (Metformin review).\n  2. Rohan Patel - Lipid profile & Liver Function Test review.\n  3. Vikram Singh - Post-cardiac stent routine ECG check.\n\n**Recommendation:** Ensure lab reports for Arjun Reddy are reviewed before consultation.`
      }
    ]
  },
  {
    id: "session-2",
    title: "Rahul Sharma (PT-1001) - SOAP Note",
    date: "July 25, 2026",
    patientId: "PT-1001",
    messages: [
      {
        id: 1,
        sender: 'user',
        timestamp: '09:45 AM',
        content: `Draft a clinical SOAP note for Rahul Sharma presenting with Stage 1 Hypertension.`,
        patientContext: "Rahul Sharma (PT-1001)"
      },
      {
        id: 2,
        sender: 'ai',
        timestamp: '09:46 AM',
        content: `### SOAP Clinical Consultation Note\n**Patient:** Rahul Sharma (PT-1001) | **Date:** July 25, 2026\n\n**S (Subjective):** Patient presents for routine blood pressure check. Reports mild morning headaches over past week. Denies chest pain or breathlessness. High compliance with Telmisartan 40mg.\n\n**O (Objective):** Alert & oriented. Vitals: BP 138/88 mmHg, Pulse 74 bpm, Temp 98.4°F, SpO2 98%. Cardiac: RRR, no murmurs. Lungs: Clear to auscultation bilaterally.\n\n**A (Assessment):** Essential Hypertension (Stage 1) - Sub-optimally controlled.\n\n**P (Plan):**\n1. Continue Telmisartan 40mg daily morning after breakfast.\n2. Prescribe Dolo 650mg PRN for headache relief.\n3. Low sodium diet (< 5g/day) and 30 mins daily walking.\n4. Re-evaluate in 30 days.`,
        patientContext: "Rahul Sharma (PT-1001)"
      }
    ]
  }
];
