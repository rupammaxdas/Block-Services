export type ServiceCategory =
  | 'Certificates & Identity'
  | 'Rural Housing & Employment'
  | 'Social Welfare & Pensions'
  | 'Agriculture & Livelihood';

export interface BlockService {
  id: string;
  code: string;
  title: string;
  category: ServiceCategory;
  department: string;
  slaDays: number;
  feeInr: number;
  summary: string;
  eligibility: string;
  requiredDocuments: string[];
  workflowSteps: string[];
  deliveryMode: 'Online & Block Facilitation Counter' | 'Block Development Office & GP Desk';
}

export interface DevelopmentBlock {
  id: string;
  district: string;
  blockName: string;
  bdoOfficeAddress: string;
  pinCode: string;
  helpline: string;
  email: string;
  gramPanchayats: number;
  villagesCovered: number;
  officeHours: string;
  keySchemes: string[];
}

export interface PublicNotice {
  id: string;
  circularNo: string;
  date: string;
  title: string;
  scope: string;
  summary: string;
  instructions: string[];
}

export type ApplicationStatus =
  | 'Submitted'
  | 'Field Verification'
  | 'Approved & Issued'
  | 'Action Required';

export interface TimelineStage {
  stage: string;
  office: string;
  status: 'completed' | 'current' | 'pending' | 'attention';
  date: string;
  note: string;
}

export interface CitizenApplication {
  refId: string;
  serviceId: string;
  serviceTitle: string;
  district: string;
  blockName: string;
  gramPanchayat: string;
  applicantName: string;
  mobile: string;
  aadhaarLast4: string;
  submittedDate: string;
  expectedSlaDate: string;
  status: ApplicationStatus;
  remarks: string;
  uploadedDocuments?: string[];
  timeline: TimelineStage[];
}

export const SERVICE_CATEGORIES: Array<'All Services' | ServiceCategory> = [
  'All Services',
  'Certificates & Identity',
  'Rural Housing & Employment',
  'Social Welfare & Pensions',
  'Agriculture & Livelihood',
];

export const ASSAM_SERVICES: BlockService[] = [
  {
    id: 'mgnrega-job-card',
    code: 'PRD-01',
    title: 'MGNREGA Job Card Registration & Wage Enquiry',
    category: 'Rural Housing & Employment',
    department: 'Panchayat & Rural Development',
    slaDays: 15,
    feeInr: 0,
    summary:
      'Apply for a new household MGNREGA Job Card, add adult family members, or verify pending wage muster roll disbursements.',
    eligibility:
      'Adult residents of a rural household within a Gram Panchayat in Assam willing to undertake unskilled manual work.',
    requiredDocuments: [
      'Aadhaar Card of adult household members',
      'Active Bank or Post Office Passbook (DBT linked)',
      'Gaon Burah / Ward Member residence confirmation',
      'Passport-size photographs of registered members',
    ],
    workflowSteps: [
      'Application logged at Gram Panchayat / Block Facilitation Counter',
      'GP Secretary verifies household residency and age eligibility',
      'Programme Officer (BDO) approves and generates unique Job Card ID',
      'Printed Job Card issued at Gram Panchayat office within 15 days',
    ],
    deliveryMode: 'Online & Block Facilitation Counter',
  },
  {
    id: 'pmay-g-housing',
    code: 'PRD-02',
    title: 'PMAY-G Rural Housing Verification & Installment',
    category: 'Rural Housing & Employment',
    department: 'Panchayat & Rural Development',
    slaDays: 21,
    feeInr: 0,
    summary:
      'Request geo-tagged house inspection, Awaas+ beneficiary status verification, or pending PMAY-G tranche release.',
    eligibility:
      'Homeless or kutcha-house rural families listed under SECC-2011 / Awaas+ priority waitlists approved by the Gram Sabha.',
    requiredDocuments: [
      'Awaas+ / SECC Survey Family ID',
      'Aadhaar & Bank Account Consent Form',
      'Land Patta / Allotment Document or No-Objection Certificate',
      'MGNREGA Job Card copy for 90/95 days unskilled wage convergence',
    ],
    workflowSteps: [
      'Block Housing Coordinator receives inspection or tranche request',
      'Accredited Engineer conducts AwaasSoft geo-tagged site verification',
      'BDO countersigns utilization and triggers PFMS direct benefit release',
    ],
    deliveryMode: 'Block Development Office & GP Desk',
  },
  {
    id: 'birth-death-cert',
    code: 'CRS-03',
    title: 'Birth & Death Registration Certificate',
    category: 'Certificates & Identity',
    department: 'Health & Rural Civil Registration',
    slaDays: 7,
    feeInr: 20,
    summary:
      'Obtain digitally signed Civil Registration System (CRS) birth or death certificates or request delayed entry endorsement.',
    eligibility:
      'Events occurring within rural Assam block jurisdictions. Registrations beyond 21 days require SDM/BDO delayed order.',
    requiredDocuments: [
      'Hospital Discharge Slip or ASHA / ANM Field Birth/Death Report',
      'Parents’ / Informant Identity Proof (EPIC / Aadhaar)',
      'Gaon Burah verification note (for home births or delayed registration)',
      'Notarized Affidavit (only if delayed beyond 1 year)',
    ],
    workflowSteps: [
      'Informant submits event details and medical/field slip',
      'Block Registrar / Medical Officer validates entry on CRS portal',
      'Digitally signed certificate issued for download or counter collection',
    ],
    deliveryMode: 'Online & Block Facilitation Counter',
  },
  {
    id: 'prc-domicile',
    code: 'REV-04',
    title: 'Permanent Residence Certificate (PRC) Endorsement',
    category: 'Certificates & Identity',
    department: 'Revenue & Block Verification Wing',
    slaDays: 14,
    feeInr: 30,
    summary:
      'Initiates Block and Gaon Burah field verification required for Permanent Residence Certificate issuance in Assam.',
    eligibility:
      'Citizens residing continuously in the concerned Assam village/block for the statutory period for education or public employment.',
    requiredDocuments: [
      'Certified Electoral Roll extract (parental/self)',
      'Land Revenue Receipt (Khajana) or Periodic Patta copy',
      'Birth Certificate / HSLC Admit Card',
      'Gaon Burah & Police Station verification report',
    ],
    workflowSteps: [
      'Application routed to Circle & Block verification desk',
      'Gaon Burah & Lot Mandal verify continuous local residence',
      'BDO / Circle Officer forwards endorsed dossier to Deputy Commissioner',
    ],
    deliveryMode: 'Online & Block Facilitation Counter',
  },
  {
    id: 'nsap-pension',
    code: 'SWD-05',
    title: 'Old Age, Widow & Disability Pension (NSAP / Indira Miri)',
    category: 'Social Welfare & Pensions',
    department: 'Social Welfare & P&RD',
    slaDays: 15,
    feeInr: 0,
    summary:
      'Enrol for Indira Miri Universal Widow Pension, Indira Gandhi National Old Age Pension, or Divyangjan monthly assistance.',
    eligibility:
      'Senior citizens (60+ years), widows (18–59 years under Indira Miri scheme), or persons with 40%+ benchmark disability.',
    requiredDocuments: [
      'Age proof (Voter ID / Birth / School Certificate) or UDID Disability Card',
      'Death Certificate of spouse (for Widow Pension)',
      'Aadhaar-seeded single-holder Bank Passbook',
      'Income & Residence verification from GP Secretary',
    ],
    workflowSteps: [
      'Block Social Welfare Supervisor checks eligibility documents',
      'Gram Sabha / Block Level Screening Committee recommends beneficiary',
      'BDO sanctions pension ID on NSAP portal for monthly DBT credit',
    ],
    deliveryMode: 'Block Development Office & GP Desk',
  },
  {
    id: 'orunodoi-inclusion',
    code: 'FIN-06',
    title: 'Orunodoi Scheme Household Verification & Bank Update',
    category: 'Social Welfare & Pensions',
    department: 'Assam State Direct Benefit Mission',
    slaDays: 14,
    feeInr: 0,
    summary:
      'Submit family verification for Orunodoi inclusion, nominate primary female household head, or rectify failed IFSC/Aadhaar bank seeding.',
    eligibility:
      'Permanent resident households of Assam with annual family income below ₹2,00,000, prioritizing female-headed and vulnerable families.',
    requiredDocuments: [
      'NFSA Ration Card or Self-Declaration Income Form',
      'Aadhaar & Bank Passbook of nominated female head of family',
      'Electricity Consumer Number / Residence proof',
    ],
    workflowSteps: [
      'Gaon Panchayat verification team validates household income criteria',
      'Block Screening Cell updates PFMS beneficiary bank validation',
      'District Level Monitoring Committee confirms inclusion status',
    ],
    deliveryMode: 'Online & Block Facilitation Counter',
  },
  {
    id: 'ration-card-nfsa',
    code: 'FCS-07',
    title: 'NFSA Ration Card Member Addition & Modification',
    category: 'Social Welfare & Pensions',
    department: 'Food, Civil Supplies & Consumer Affairs',
    slaDays: 10,
    feeInr: 0,
    summary:
      'Add newborn or family members, update Fair Price Shop mapping, or request Aadhaar e-KYC correction at Block level.',
    eligibility:
      'Priority Household (PHH) and Antyodaya Anna Yojana (AAY) rural families within notified income thresholds.',
    requiredDocuments: [
      'Existing NFSA Ration Card copy',
      'Aadhaar Card of member to be added / Birth Certificate for children under 5',
      'Surrender Certificate (if transferring from another GP or district)',
    ],
    workflowSteps: [
      'Inspector of Food & Civil Supplies verifies family ration ledger',
      'Biometric / Aadhaar e-KYC matched against state PDS database',
      'Updated digital Ration Card entitlement published for FPS drawal',
    ],
    deliveryMode: 'Online & Block Facilitation Counter',
  },
  {
    id: 'income-caste-endorsement',
    code: 'REV-08',
    title: 'Income, EWS & Caste Certificate Block Recommendation',
    category: 'Certificates & Identity',
    department: 'Revenue & Welfare Verification Cell',
    slaDays: 10,
    feeInr: 20,
    summary:
      'Obtain mandatory Block Development Officer & Gaon Burah field endorsement for SC/ST/OBC/MOBC or annual family income certificates.',
    eligibility:
      'Bonafide residents within the Development Block seeking educational scholarships, recruitment reservations, or scheme waivers.',
    requiredDocuments: [
      'Gaon Burah signed report on family occupation & community',
      'Salary slip / Agricultural income declaration',
      'Parental Caste Certificate or Legacy Data reference (if applicable)',
    ],
    workflowSteps: [
      'Extension Officer reviews Gaon Burah and GP Secretary attestation',
      'Field check conducted for household assets and income sources',
      'BDO forwards signed recommendation to Circle/Sub-Divisional Office',
    ],
    deliveryMode: 'Online & Block Facilitation Counter',
  },
  {
    id: 'asrlm-shg-linkage',
    code: 'LIV-09',
    title: 'ASRLM Self-Help Group (SHG) Revolving Fund & Bank Linkage',
    category: 'Agriculture & Livelihood',
    department: 'Assam State Rural Livelihoods Mission',
    slaDays: 15,
    feeInr: 0,
    summary:
      'Register rural women Self-Help Groups under Block Mission Management Unit (BMMU) for Revolving Fund and Community Investment Fund.',
    eligibility:
      'Active rural women SHGs (10–15 members) following Panchasutra norms for at least 3 months within the Block.',
    requiredDocuments: [
      'SHG Formation Resolution & Attendance Register',
      'Joint SHG Savings Bank Account Passbook',
      'Panchasutra audit log certified by Cluster Coordinator',
    ],
    workflowSteps: [
      'Block Mission Management Unit (BMMU) grades SHG compliance',
      'Village Organisation (VO) endorses micro-credit livelihood plan',
      'BDO & BMMU release Revolving Fund directly to SHG bank account',
    ],
    deliveryMode: 'Block Development Office & GP Desk',
  },
  {
    id: 'jjm-irrigation-grievance',
    code: 'AGR-10',
    title: 'Rural Drinking Water (JJM) & Minor Irrigation Grievance',
    category: 'Agriculture & Livelihood',
    department: 'PHED & Block Engineering Wing',
    slaDays: 7,
    feeInr: 0,
    summary:
      'Report non-functional Functional Household Tap Connections (FHTC), handpump repairs, or minor canal/bund restoration needs.',
    eligibility:
      'Any rural household, Gaon Panchayat Water & Sanitation Committee (VWSC), or Farmers’ Club within the Block.',
    requiredDocuments: [
      'Village / Ward location and nearest landmark',
      'Photograph of damaged tap/bund or Jal Mitra contact reference (optional)',
    ],
    workflowSteps: [
      'Block Grievance Cell assigns ticket to Junior Engineer / Jal Mitra',
      'Site inspection completed within 72 hours of filing',
      'Repair completion verified by VWSC Chairperson and closed',
    ],
    deliveryMode: 'Online & Block Facilitation Counter',
  },
  {
    id: 'non-encumbrance-cert',
    code: 'REV-NEC-11',
    title: 'Issue of Non Encumbrance Certificate',
    category: 'Certificates & Identity',
    department: 'Revenue Department',
    slaDays: 14,
    feeInr: 30,
    summary:
      'Apply for a Non Encumbrance Certificate verifying that land under a Patta/Dag number is free from registered mortgages or legal charges.',
    eligibility:
      'Landowners, legal heirs, or petitioners with a valid registered land deed within Assam revenue circle jurisdictions.',
    requiredDocuments: [
      'Copy of Land Deed',
      'Jamabandi copy, Land Revenue Receipt, or Khajana Receipt',
      'Applicant PAN / Aadhaar details',
    ],
    workflowSteps: [
      'Circle & Sub-Registrar office verifies Patta, Dag, and Deed registration year',
      'Encumbrance ledger searched for specified inspection years',
      'Digitally endorsed Non Encumbrance Certificate issued',
    ],
    deliveryMode: 'Online & Block Facilitation Counter',
  },
  {
    id: 'bakijai-clearance-cert',
    code: 'REV-BAK-12',
    title: 'Bakijai Clearance Certificate',
    category: 'Certificates & Identity',
    department: 'Revenue Department',
    slaDays: 14,
    feeInr: 20,
    summary:
      'Obtain a Bakijai Clearance Certificate confirming no pending government revenue or public demand recovery dues.',
    eligibility:
      'Permanent residents, landholders, or applicants required to produce no-dues clearance for public or institutional purposes.',
    requiredDocuments: [
      'Passport size photograph',
      'Court Fee Stamp & Court Affidavit',
      'Up-to-date Land Revenue payment receipt',
    ],
    workflowSteps: [
      'Revenue Circle / Bakijai Cell checks pending recovery registers',
      'Lot Mandal & Circle Officer verify land revenue payment receipts',
      'Bakijai Clearance Certificate signed and issued',
    ],
    deliveryMode: 'Online & Block Facilitation Counter',
  },
  {
    id: 'gorkha-community-cert',
    code: 'SJE-GRK-13',
    title: 'Gorkha Community Certificate',
    category: 'Certificates & Identity',
    department: 'Department of Social Justice & Empowerment',
    slaDays: 15,
    feeInr: 0,
    summary:
      'Apply for official recognition as a member of the Gorkha Community in Assam.',
    eligibility:
      'Permanent residents of Assam belonging to the Gorkha community with supporting parental or designated organization verification.',
    requiredDocuments: [
      'Applicant photograph & Proof of Date of Birth',
      'Proof of Residence (PRC / Aadhaar / EPIC / Land Document / Ration Card)',
      'Gorkha Community proof of father or designated State-notified organization recommendation',
      'Scanned copy of signed application form',
    ],
    workflowSteps: [
      'Circle / Block Verification Officer checks residency and organization recommendation',
      'Field report forwarded to Sub-Divisional / District Screening Authority',
      'Gorkha Community Certificate issued online and at counter',
    ],
    deliveryMode: 'Online & Block Facilitation Counter',
  },
  {
    id: 'non-creamy-layer-cert',
    code: 'WPT-NCL-14',
    title: 'Non Creamy Layer (NCL) Certificate',
    category: 'Certificates & Identity',
    department: 'Welfare of Plain Tribes & Backward Classes',
    slaDays: 15,
    feeInr: 0,
    summary:
      'Apply for OBC/MOBC Non Creamy Layer status based on parental occupation and annual income assessment.',
    eligibility:
      'OBC / MOBC residents of Assam whose parents’ annual income and service status fall within statutory Non Creamy Layer limits.',
    requiredDocuments: [
      'Permanent Resident Certificate or proof of residency',
      'OBC / MOBC Caste Certificate issued by competent authority',
      'Income certificate of parents from Circle Officer / Controlling Authority / Treasury Officer',
    ],
    workflowSteps: [
      'Circle Officer verifies parental agricultural/service income and OBC/MOBC certificate',
      'District / Sub-Divisional authority reviews financial status table',
      'Digitally signed Non Creamy Layer Certificate issued',
    ],
    deliveryMode: 'Online & Block Facilitation Counter',
  },
  {
    id: 'senior-citizen-cert',
    code: 'REV-SCC-15',
    title: 'Senior Citizen Certificate',
    category: 'Social Welfare & Pensions',
    department: 'Revenue Department',
    slaDays: 10,
    feeInr: 0,
    summary:
      'Obtain an official Senior Citizen Identity & Age Certificate for travel, medical, banking, and pension concessions.',
    eligibility:
      'Citizens aged 60 years or above residing permanently in Assam.',
    requiredDocuments: [
      'Passport size photograph & Proof of Address',
      'Proof of Retirement (for Govt. servants) or Copy of 1966 Voter list',
      'Age Proof attested by Govt. Medical Officer / HSLC Admit Card / PAN Card',
    ],
    workflowSteps: [
      'Circle / Block Desk verifies age proof and permanent address',
      'Circle Officer approves Senior Citizen status',
      'Certificate issued for download or counter pickup',
    ],
    deliveryMode: 'Online & Block Facilitation Counter',
  },
  {
    id: 'certified-electoral-roll',
    code: 'EDU-ERL-16',
    title: 'Certified Copy of Electoral Roll',
    category: 'Certificates & Identity',
    department: 'Secondary Education & Election Cell',
    slaDays: 7,
    feeInr: 20,
    summary:
      'Request a certified extract of the Assam Electoral Roll by LAC, Polling Station, Part Number, and Voter List Serial Number.',
    eligibility:
      'Citizens requiring certified electoral roll linkage extracts for identity, legacy, or educational verification.',
    requiredDocuments: [
      'Voter ID Card (EPIC), Voter slip, or previous Voter List reference',
    ],
    workflowSteps: [
      'Election / Block Record Cell locates specified LAC, Part Number, and Year',
      'Certified roll extract matched and stamped',
      'Certified copy delivered at counter or online',
    ],
    deliveryMode: 'Online & Block Facilitation Counter',
  },
  {
    id: 'stamp-vendor-license',
    code: 'REV-SVL-17',
    title: 'Application for Stamp Vendor License',
    category: 'Certificates & Identity',
    department: 'Revenue Department',
    slaDays: 21,
    feeInr: 50,
    summary:
      'Apply for a licensed Stamp Vendor permit specifying vending premises, financial year, and local circle jurisdiction.',
    eligibility:
      'Eligible Assam residents meeting educational qualification and local vending premises requirements.',
    requiredDocuments: [
      'Address Proof',
      'Educational Qualification Proof',
      'Vending premises particulars',
    ],
    workflowSteps: [
      'Circle Office & Sub-Registrar assess local demand and premises suitability',
      'District Collector / Treasury reviews character and qualification documents',
      'Stamp Vendor License granted for the notified financial year',
    ],
    deliveryMode: 'Block Development Office & GP Desk',
  },
  {
    id: 'event-public-permission',
    code: 'POL-EVT-18',
    title: 'Event, Festival, Loudspeaker & u/s 144 CrPc Permission',
    category: 'Certificates & Identity',
    department: 'Political & District Administration',
    slaDays: 7,
    feeInr: 0,
    summary:
      'Request administrative permission for fairs, religious/cultural festivals, loudspeakers, rallies, or special events u/s 144 CrPc.',
    eligibility:
      'Individuals, Puja/Festival committees, or registered organizations hosting public gatherings within Assam.',
    requiredDocuments: [
      'Police Clearance certificate / local Police Station report',
      'Venue permission from concerned authority',
      'Municipality / Amusement Tax receipt (where applicable)',
    ],
    workflowSteps: [
      'Application routed with local Police Station report and event schedule',
      'Circle Officer / Executive Magistrate reviews safety and loudspeaker timing',
      'Conditional Event Permission Order issued',
    ],
    deliveryMode: 'Online & Block Facilitation Counter',
  },
];

export const ASSAM_DISTRICTS_BLOCKS: DevelopmentBlock[] = [
  {
    id: 'kamrup-metro-dimoria',
    district: 'Kamrup Metropolitan',
    blockName: 'Dimoria Development Block',
    bdoOfficeAddress: 'Khetri Road, Sonapur, Kamrup (M), Assam',
    pinCode: '782402',
    helpline: '0361-2786412',
    email: 'bdo.dimoria@assam.gov.in',
    gramPanchayats: 12,
    villagesCovered: 144,
    officeHours: 'Mon–Sat · 10:00–17:00 IST',
    keySchemes: ['MGNREGA', 'PMAY-G', 'Orunodoi', 'ASRLM'],
  },
  {
    id: 'kamrup-rani',
    district: 'Kamrup',
    blockName: 'Rani Development Block',
    bdoOfficeAddress: 'Patgaon, Near Rani Market, Kamrup, Assam',
    pinCode: '781131',
    helpline: '0361-2843190',
    email: 'bdo.rani@assam.gov.in',
    gramPanchayats: 9,
    villagesCovered: 98,
    officeHours: 'Mon–Sat · 10:00–17:00 IST',
    keySchemes: ['MGNREGA', 'JJM', 'NSAP', 'NFSA'],
  },
  {
    id: 'kamrup-chhaygaon',
    district: 'Kamrup',
    blockName: 'Chhaygaon Development Block',
    bdoOfficeAddress: 'NH-17 Station Road, Chhaygaon, Kamrup, Assam',
    pinCode: '781124',
    helpline: '03621-263418',
    email: 'bdo.chhaygaon@assam.gov.in',
    gramPanchayats: 14,
    villagesCovered: 132,
    officeHours: 'Mon–Sat · 10:00–17:00 IST',
    keySchemes: ['PMAY-G', 'Orunodoi', 'ASRLM', 'CRS'],
  },
  {
    id: 'kamrup-bezera',
    district: 'Kamrup',
    blockName: 'Bezera Development Block',
    bdoOfficeAddress: 'Bezera Chariali, North Guwahati Road, Kamrup, Assam',
    pinCode: '781121',
    helpline: '0361-2689214',
    email: 'bdo.bezera@assam.gov.in',
    gramPanchayats: 11,
    villagesCovered: 86,
    officeHours: 'Mon–Sat · 10:00–17:00 IST',
    keySchemes: ['MGNREGA', 'PRC', 'NFSA', 'NSAP'],
  },
  {
    id: 'dibrugarh-tengakhat',
    district: 'Dibrugarh',
    blockName: 'Tengakhat Development Block',
    bdoOfficeAddress: 'Tengakhat Town, Duliajan Road, Dibrugarh, Assam',
    pinCode: '786103',
    helpline: '0374-2814320',
    email: 'bdo.tengakhat@assam.gov.in',
    gramPanchayats: 16,
    villagesCovered: 178,
    officeHours: 'Mon–Sat · 10:00–17:00 IST',
    keySchemes: ['MGNREGA', 'PMAY-G', 'ASRLM', 'JJM'],
  },
  {
    id: 'dibrugarh-lahowal',
    district: 'Dibrugarh',
    blockName: 'Lahowal Development Block',
    bdoOfficeAddress: 'AT Road, Lahowal, Dibrugarh, Assam',
    pinCode: '786010',
    helpline: '0373-2381145',
    email: 'bdo.lahowal@assam.gov.in',
    gramPanchayats: 15,
    villagesCovered: 129,
    officeHours: 'Mon–Sat · 10:00–17:00 IST',
    keySchemes: ['Orunodoi', 'CRS', 'NSAP', 'PMAY-G'],
  },
  {
    id: 'jorhat-titabor',
    district: 'Jorhat',
    blockName: 'Titabor Development Block',
    bdoOfficeAddress: 'Sub-Divisional Campus, Titabor, Jorhat, Assam',
    pinCode: '785630',
    helpline: '03771-248210',
    email: 'bdo.titabor@assam.gov.in',
    gramPanchayats: 17,
    villagesCovered: 156,
    officeHours: 'Mon–Sat · 10:00–17:00 IST',
    keySchemes: ['MGNREGA', 'ASRLM', 'NFSA', 'PMAY-G'],
  },
  {
    id: 'majuli-ujani',
    district: 'Majuli',
    blockName: 'Ujani Majuli Development Block',
    bdoOfficeAddress: 'Jengraimukh Road, Upper Majuli, Assam',
    pinCode: '785105',
    helpline: '03775-273190',
    email: 'bdo.ujanimajuli@assam.gov.in',
    gramPanchayats: 10,
    villagesCovered: 112,
    officeHours: 'Mon–Sat · 10:00–17:00 IST',
    keySchemes: ['PMAY-G', 'JJM', 'MGNREGA', 'Orunodoi'],
  },
  {
    id: 'nagaon-kaliabor',
    district: 'Nagaon',
    blockName: 'Kaliabor Development Block',
    bdoOfficeAddress: 'Kuwaritol, NH-37, Kaliabor, Nagaon, Assam',
    pinCode: '782137',
    helpline: '03672-274511',
    email: 'bdo.kaliabor@assam.gov.in',
    gramPanchayats: 13,
    villagesCovered: 124,
    officeHours: 'Mon–Sat · 10:00–17:00 IST',
    keySchemes: ['MGNREGA', 'Orunodoi', 'CRS', 'NFSA'],
  },
  {
    id: 'nagaon-raha',
    district: 'Nagaon',
    blockName: 'Raha Development Block',
    bdoOfficeAddress: 'Raha Chariali, Nagaon, Assam',
    pinCode: '782103',
    helpline: '03672-286122',
    email: 'bdo.raha@assam.gov.in',
    gramPanchayats: 12,
    villagesCovered: 109,
    officeHours: 'Mon–Sat · 10:00–17:00 IST',
    keySchemes: ['PMAY-G', 'NSAP', 'ASRLM', 'MGNREGA'],
  },
  {
    id: 'sonitpur-dhekiajuli',
    district: 'Sonitpur',
    blockName: 'Dhekiajuli Development Block',
    bdoOfficeAddress: 'Main Road, Dhekiajuli, Sonitpur, Assam',
    pinCode: '784110',
    helpline: '03712-244180',
    email: 'bdo.dhekiajuli@assam.gov.in',
    gramPanchayats: 21,
    villagesCovered: 194,
    officeHours: 'Mon–Sat · 10:00–17:00 IST',
    keySchemes: ['MGNREGA', 'PMAY-G', 'Orunodoi', 'JJM'],
  },
  {
    id: 'cachar-silchar',
    district: 'Cachar',
    blockName: 'Silchar Development Block',
    bdoOfficeAddress: 'Meherpur, Silchar, Cachar, Assam',
    pinCode: '788015',
    helpline: '03842-224198',
    email: 'bdo.silchar@assam.gov.in',
    gramPanchayats: 18,
    villagesCovered: 141,
    officeHours: 'Mon–Sat · 10:00–17:00 IST',
    keySchemes: ['CRS', 'NFSA', 'PMAY-G', 'NSAP'],
  },
  {
    id: 'cachar-udharbond',
    district: 'Cachar',
    blockName: 'Udharbond Development Block',
    bdoOfficeAddress: 'Airport Road, Udharbond, Cachar, Assam',
    pinCode: '788030',
    helpline: '03842-284310',
    email: 'bdo.udharbond@assam.gov.in',
    gramPanchayats: 12,
    villagesCovered: 95,
    officeHours: 'Mon–Sat · 10:00–17:00 IST',
    keySchemes: ['MGNREGA', 'ASRLM', 'Orunodoi', 'JJM'],
  },
  {
    id: 'barpeta-mandia',
    district: 'Barpeta',
    blockName: 'Mandia Development Block',
    bdoOfficeAddress: 'Mandia Bazaar Road, Barpeta, Assam',
    pinCode: '781308',
    helpline: '03665-282144',
    email: 'bdo.mandia@assam.gov.in',
    gramPanchayats: 22,
    villagesCovered: 165,
    officeHours: 'Mon–Sat · 10:00–17:00 IST',
    keySchemes: ['PMAY-G', 'MGNREGA', 'NFSA', 'Orunodoi'],
  },
  {
    id: 'sivasagar-nazira',
    district: 'Sivasagar',
    blockName: 'Nazira Development Block',
    bdoOfficeAddress: 'Gargaon Road, Nazira, Sivasagar, Assam',
    pinCode: '785685',
    helpline: '03772-252301',
    email: 'bdo.nazira@assam.gov.in',
    gramPanchayats: 15,
    villagesCovered: 118,
    officeHours: 'Mon–Sat · 10:00–17:00 IST',
    keySchemes: ['ASRLM', 'MGNREGA', 'CRS', 'NSAP'],
  },
  {
    id: 'tinsukia-margherita',
    district: 'Tinsukia',
    blockName: 'Margherita Development Block',
    bdoOfficeAddress: 'Segunbari, Margherita, Tinsukia, Assam',
    pinCode: '786181',
    helpline: '03751-220419',
    email: 'bdo.margherita@assam.gov.in',
    gramPanchayats: 14,
    villagesCovered: 136,
    officeHours: 'Mon–Sat · 10:00–17:00 IST',
    keySchemes: ['MGNREGA', 'PMAY-G', 'JJM', 'Orunodoi'],
  },
  {
    id: 'golaghat-bokakhat',
    district: 'Golaghat',
    blockName: 'Bokakhat Development Block',
    bdoOfficeAddress: 'AT Road, Bokakhat, Golaghat, Assam',
    pinCode: '785612',
    helpline: '03776-268321',
    email: 'bdo.bokakhat@assam.gov.in',
    gramPanchayats: 11,
    villagesCovered: 102,
    officeHours: 'Mon–Sat · 10:00–17:00 IST',
    keySchemes: ['MGNREGA', 'ASRLM', 'NSAP', 'PMAY-G'],
  },
  {
    id: 'darrang-sipajhar',
    district: 'Darrang',
    blockName: 'Sipajhar Development Block',
    bdoOfficeAddress: 'NH-15, Sipajhar, Darrang, Assam',
    pinCode: '784145',
    helpline: '03713-266402',
    email: 'bdo.sipajhar@assam.gov.in',
    gramPanchayats: 18,
    villagesCovered: 134,
    officeHours: 'Mon–Sat · 10:00–17:00 IST',
    keySchemes: ['Orunodoi', 'PMAY-G', 'MGNREGA', 'NFSA'],
  },
];

export interface DistrictSubdivisionEntry {
  district: string;
  subdivisions: string[];
}

export const ASSAM_DISTRICTS_SUBDIVISIONS: DistrictSubdivisionEntry[] = [
  {
    district: 'Bajali',
    subdivisions: ['Bajali (Pathsala)'],
  },
  {
    district: 'Baksa',
    subdivisions: ['Mushalpur (Sadar)', 'Salbari'],
  },
  {
    district: 'Barpeta',
    subdivisions: ['Barpeta (Sadar)', 'Kalgachia', 'Sarukhetri', 'Sorbhog'],
  },
  {
    district: 'Biswanath',
    subdivisions: ['Biswanath Chariali (Sadar)', 'Gohpur'],
  },
  {
    district: 'Bongaigaon',
    subdivisions: ['Bongaigaon (Sadar)', 'Manikpur', 'North Salmara (Abhayapuri)'],
  },
  {
    district: 'Cachar',
    subdivisions: ['Silchar (Sadar)', 'Lakhipur', 'Katigorah', 'Barkhola'],
  },
  {
    district: 'Charaideo',
    subdivisions: ['Sonari (Sadar)', 'Mahmora'],
  },
  {
    district: 'Chirang',
    subdivisions: ['Kajalgaon (Sadar)', 'Bijni'],
  },
  {
    district: 'Darrang',
    subdivisions: ['Mangaldai (Sadar)', 'Sipajhar'],
  },
  {
    district: 'Dhemaji',
    subdivisions: ['Dhemaji (Sadar)', 'Jonai', 'Sissiborgaon'],
  },
  {
    district: 'Dhubri',
    subdivisions: ['Dhubri (Sadar)', 'Bilasipara', 'Golakganj'],
  },
  {
    district: 'Dibrugarh',
    subdivisions: ['Dibrugarh (Sadar)', 'Moran', 'Naharkatiya', 'Chabua-Lahowal'],
  },
  {
    district: 'Dima Hasao',
    subdivisions: ['Haflong (Sadar)', 'Maibong', 'Diyungbra'],
  },
  {
    district: 'Goalpara',
    subdivisions: ['Goalpara (Sadar)', 'Lakhipur', 'Dudhnai'],
  },
  {
    district: 'Golaghat',
    subdivisions: ['Golaghat (Sadar)', 'Bokakhat', 'Dhansiri (Sarupathar)', 'Khumtai'],
  },
  {
    district: 'Hailakandi',
    subdivisions: ['Hailakandi (Sadar)', 'Katlicherra'],
  },
  {
    district: 'Hojai',
    subdivisions: ['Hojai (Sadar)', 'Lanka', 'Lumding'],
  },
  {
    district: 'Jorhat',
    subdivisions: ['Jorhat (Sadar)', 'Titabor', 'Mariani', 'Teok'],
  },
  {
    district: 'Kamrup',
    subdivisions: ['Amingaon (Sadar)', 'Rangia', 'Boko-Chhaygaon', 'Kamalpur'],
  },
  {
    district: 'Kamrup Metropolitan',
    subdivisions: ['Guwahati (Sadar)', 'Dispur', 'Sonapur', 'Chandrapur', 'Azara'],
  },
  {
    district: 'Karbi Anglong',
    subdivisions: ['Diphu (Sadar)', 'Bokajan', 'Howraghat'],
  },
  {
    district: 'Kokrajhar',
    subdivisions: ['Kokrajhar (Sadar)', 'Gossaigaon', 'Parbatjhora'],
  },
  {
    district: 'Lakhimpur',
    subdivisions: ['North Lakhimpur (Sadar)', 'Dhakuakhana', 'Bihpuria', 'Ranganadi'],
  },
  {
    district: 'Majuli',
    subdivisions: ['Majuli (Garamur)', 'Ujani Majuli'],
  },
  {
    district: 'Morigaon',
    subdivisions: ['Morigaon (Sadar)', 'Laharighat', 'Moirabari'],
  },
  {
    district: 'Nagaon',
    subdivisions: ['Nagaon (Sadar)', 'Kaliabor', 'Raha', 'Barhampur'],
  },
  {
    district: 'Nalbari',
    subdivisions: ['Nalbari (Sadar)', 'Belsor', 'Tihu'],
  },
  {
    district: 'Sivasagar',
    subdivisions: ['Sivasagar (Sadar)', 'Nazira', 'Demow'],
  },
  {
    district: 'Sonitpur',
    subdivisions: ['Tezpur (Sadar)', 'Dhekiajuli', 'Naduar'],
  },
  {
    district: 'South Salmara-Mankachar',
    subdivisions: ['Hatsingimari (Sadar)', 'Mankachar'],
  },
  {
    district: 'Sribhumi (Karimganj)',
    subdivisions: ['Sribhumi / Karimganj (Sadar)', 'Ramkrishna Nagar', 'Patharkandi'],
  },
  {
    district: 'Tamulpur',
    subdivisions: ['Tamulpur (Sadar)', 'Goreswar'],
  },
  {
    district: 'Tinsukia',
    subdivisions: ['Tinsukia (Sadar)', 'Margherita', 'Sadiya', 'Digboi', 'Makum'],
  },
  {
    district: 'Udalguri',
    subdivisions: ['Udalguri (Sadar)', 'Bhergaon'],
  },
  {
    district: 'West Karbi Anglong',
    subdivisions: ['Hamren (Sadar)', 'Donkamukam'],
  },
];

export const PUBLIC_NOTICES: PublicNotice[] = [
  {
    id: 'notice-social-audit',
    circularNo: 'PNRD/SA/2026/114',
    date: '18 Nov 2026',
    title: 'MGNREGA & PMAY-G Half-Yearly Gram Sabha Social Audit Calendar',
    scope: 'All 219 Development Blocks · Assam',
    summary:
      'Block Social Audit Coordinators and Gram Panchayat Secretaries are instructed to display muster rolls and material vouchers seven days ahead of scheduled Gram Sabhas.',
    instructions: [
      'Citizens may inspect work-wise expenditure ledgers at the Gram Panchayat Bhawan between 10:00 and 16:00 hrs.',
      'Any wage discrepancy or incomplete asset entry can be recorded directly before the Village Social Audit Resource Person.',
      'Action-taken reports will be uploaded by the concerned BDO within 15 days of the Gram Sabha.',
    ],
  },
  {
    id: 'notice-orunodoi-ekyc',
    circularNo: 'FIN/ORU/2026/089',
    date: '14 Nov 2026',
    title: 'Special Block Facilitation Camps for Orunodoi Bank & Aadhaar Seeding',
    scope: 'District & Block Facilitation Counters',
    summary:
      'Beneficiaries whose monthly DBT credits were returned due to NPCI mapper mismatch may update bank details at their respective Block Development Office counter.',
    instructions: [
      'Bring original Aadhaar card, active savings bank passbook, and Orunodoi beneficiary slip.',
      'No service fee is payable at Block counters or Arunodoi Sahayak desks.',
      'Updated NPCI verification reflects in the subsequent monthly cycle.',
    ],
  },
  {
    id: 'notice-pmayg-geotag',
    circularNo: 'PRD/HOUSING/2026/203',
    date: '09 Nov 2026',
    title: 'Awaas+ Geo-Tagging Verification Drive for Pending Plinth & Lintel Tranches',
    scope: 'Rural Housing Wing · Block Engineering Cell',
    summary:
      'Accredited Engineers across Kamrup, Barpeta, Nagaon, and Dibrugarh blocks will conduct ward-wise field inspections for second and third housing installments.',
    instructions: [
      'Ensure beneficiary presence with Job Card during site geo-tagging.',
      'Completed plinth/lintel photographs must be uploaded on AwaasApp only in the beneficiary’s presence.',
      'Report delayed inspections via the Block Grievance tab with your PMAY-G ID.',
    ],
  },
  {
    id: 'notice-crs-digitization',
    circularNo: 'HLTH/CRS/2026/052',
    date: '03 Nov 2026',
    title: 'Online Integration of Gram Panchayat Birth & Death Registers with CRS',
    scope: 'Block Registrars & Rural Hospitals',
    summary:
      'All rural birth and death registrations issued by Block Registrars now carry verifiable QR codes valid across educational admissions and passport offices.',
    instructions: [
      'Events reported within 21 days carry zero delayed fee.',
      'Older handwritten certificates may be submitted at the Block Counter for digital CRS re-issuance.',
    ],
  },
];

export const INITIAL_APPLICATIONS: CitizenApplication[] = [
  {
    refId: 'ASM-BDO-2026-41082',
    serviceId: 'mgnrega-job-card',
    serviceTitle: 'MGNREGA Job Card Registration & Wage Enquiry',
    district: 'Kamrup Metropolitan',
    blockName: 'Dimoria Development Block',
    gramPanchayat: 'Sonapur GP',
    applicantName: 'Bhabesh Kalita',
    mobile: '98640-XX412',
    aadhaarLast4: '4821',
    submittedDate: '12 Nov 2026',
    expectedSlaDate: '27 Nov 2026',
    status: 'Field Verification',
    remarks: 'GP Secretary verified household roll; forwarded to Programme Officer for Job Card ID generation.',
    timeline: [
      {
        stage: 'Application Logged',
        office: 'Sonapur GP Facilitation Counter',
        status: 'completed',
        date: '12 Nov 2026',
        note: 'Documents checked and receipt issued.',
      },
      {
        stage: 'GP Residency Check',
        office: 'Gram Panchayat Secretary, Sonapur',
        status: 'completed',
        date: '16 Nov 2026',
        note: 'Household verified in Ward 4 voter roll.',
      },
      {
        stage: 'Block Officer Approval',
        office: 'BDO / Programme Officer, Dimoria',
        status: 'current',
        date: 'In Progress',
        note: 'Scheduled for MGNREGA MIS entry.',
      },
      {
        stage: 'Card Issuance',
        office: 'Sonapur GP Office',
        status: 'pending',
        date: 'Est. 27 Nov 2026',
        note: 'Physical booklet collection upon SMS alert.',
      },
    ],
  },
  {
    refId: 'ASM-BDO-2026-39415',
    serviceId: 'birth-death-cert',
    serviceTitle: 'Birth & Death Registration Certificate',
    district: 'Jorhat',
    blockName: 'Titabor Development Block',
    gramPanchayat: 'Bekajan GP',
    applicantName: 'Mousumi Borah',
    mobile: '94351-XX819',
    aadhaarLast4: '7190',
    submittedDate: '06 Nov 2026',
    expectedSlaDate: '13 Nov 2026',
    status: 'Approved & Issued',
    remarks: 'Digitally signed CRS Certificate issued. Available for collection at Titabor BDO Counter or download.',
    timeline: [
      {
        stage: 'Application Logged',
        office: 'Online Citizen Portal',
        status: 'completed',
        date: '06 Nov 2026',
        note: 'Hospital discharge slip attached.',
      },
      {
        stage: 'Medical Record Validation',
        office: 'Titabor Block PHC Registrar',
        status: 'completed',
        date: '08 Nov 2026',
        note: 'Matched with institutional delivery register.',
      },
      {
        stage: 'Digital Sign-Off',
        office: 'Block Registrar, Titabor',
        status: 'completed',
        date: '11 Nov 2026',
        note: 'QR-coded certificate generated.',
      },
      {
        stage: 'Certificate Ready',
        office: 'Bekajan GP / Citizen Portal',
        status: 'completed',
        date: '11 Nov 2026',
        note: 'Issued within 5 working days.',
      },
    ],
  },
  {
    refId: 'ASM-BDO-2026-44720',
    serviceId: 'pmay-g-housing',
    serviceTitle: 'PMAY-G Rural Housing Verification & Installment',
    district: 'Dibrugarh',
    blockName: 'Tengakhat Development Block',
    gramPanchayat: 'Kathalguri GP',
    applicantName: 'Dipankar Gogoi',
    mobile: '99540-XX107',
    aadhaarLast4: '3304',
    submittedDate: '19 Nov 2026',
    expectedSlaDate: '10 Dec 2026',
    status: 'Submitted',
    remarks: 'Assigned to Block Housing Coordinator for Awaas+ geo-tagging slot.',
    timeline: [
      {
        stage: 'Application Logged',
        office: 'Tengakhat BDO Counter',
        status: 'completed',
        date: '19 Nov 2026',
        note: 'Awaas+ ID and job card verified.',
      },
      {
        stage: 'Site Geo-Tagging',
        office: 'Accredited Block Engineer',
        status: 'current',
        date: 'Scheduled 28 Nov 2026',
        note: 'Lintel-level inspection queued.',
      },
      {
        stage: 'BDO Counter-Signature',
        office: 'Tengakhat Development Block',
        status: 'pending',
        date: 'Pending',
        note: 'Awaiting engineer upload.',
      },
      {
        stage: 'PFMS Tranche Release',
        office: 'State Nodal Account',
        status: 'pending',
        date: 'Pending',
        note: 'Direct credit to Aadhaar-seeded account.',
      },
    ],
  },
  {
    refId: 'ASM-BDO-2026-46209',
    serviceId: 'orunodoi-inclusion',
    serviceTitle: 'Orunodoi Scheme Household Verification & Bank Update',
    district: 'Nagaon',
    blockName: 'Kaliabor Development Block',
    gramPanchayat: 'Jakhalabandha GP',
    applicantName: 'Anjali Devi',
    mobile: '97062-XX934',
    aadhaarLast4: '6512',
    submittedDate: '15 Nov 2026',
    expectedSlaDate: '29 Nov 2026',
    status: 'Action Required',
    remarks: 'NPCI Aadhaar mapper inactive on submitted bank account. Please link Aadhaar at bank branch or submit alternate passbook.',
    timeline: [
      {
        stage: 'Application Logged',
        office: 'Kaliabor Block Counter',
        status: 'completed',
        date: '15 Nov 2026',
        note: 'Bank passbook update request received.',
      },
      {
        stage: 'PFMS Account Validation',
        office: 'Block Screening Cell, Kaliabor',
        status: 'attention',
        date: '20 Nov 2026',
        note: 'DBT seeding returned inactive by NPCI.',
      },
      {
        stage: 'Re-Verification',
        office: 'Kaliabor Block Counter',
        status: 'pending',
        date: 'Awaiting Applicant',
        note: 'Submit updated NPCI-seeded passbook copy.',
      },
      {
        stage: 'District Approval',
        office: 'Nagaon Monitoring Cell',
        status: 'pending',
        date: 'Pending',
        note: 'Resumes after bank seeding confirmation.',
      },
    ],
  },
];

export type FormCategory =
  | 'Certificates & Identity'
  | 'Revenue & Land'
  | 'Permissions & Events'
  | 'Employment & Rural';

export interface AvailableForm {
  id: string;
  formCode: string;
  title: string;
  category: FormCategory;
  department: string;
  serviceId: string;
  pages: number;
  feeLabel: string;
  submissionDesk: string;
  description: string;
  enclosures: string[];
  formFields: string[];
  pdfUrl?: string;
  downloadFileName?: string;
}

export const FORM_CATEGORIES: Array<'All Forms' | FormCategory> = [
  'All Forms',
  'Certificates & Identity',
  'Revenue & Land',
  'Permissions & Events',
  'Employment & Rural',
];

export const AVAILABLE_FORMS: AvailableForm[] = [
  {
    id: 'form-mgnrega-a1',
    formCode: 'PRD-FORM-A1',
    title: 'MGNREGA Household Job Card Registration Form',
    category: 'Employment & Rural',
    department: 'Panchayat & Rural Development',
    serviceId: 'mgnrega-job-card',
    pages: 2,
    feeLabel: 'Free',
    submissionDesk: 'Gram Panchayat Secretary / BDO Counter',
    description:
      'Standard household application for issuing a new Mahatma Gandhi NREGA Job Card or enrolling additional adult family members in rural Assam.',
    enclosures: [
      'Aadhaar copy of each adult applicant',
      'DBT-enabled Bank or Post Office Passbook front page',
      'Two passport photographs per adult member',
      'Ward Member / Gaon Burah residency verification',
    ],
    formFields: [
      'Head of Household Name & Age',
      'Adult Family Members Seeking Work (Names & Aadhaar Last 4)',
      'Bank Name, Branch, IFSC & Account Number',
      'SC / ST / Minority / General Category Declaration',
    ],
  },
  {
    id: 'form-prc-higher-ed',
    formCode: 'POL-PRC-01',
    title: 'Permanent Residence Certificate (PRC) for Higher Education',
    category: 'Certificates & Identity',
    department: 'Political Department · Govt. of Assam',
    serviceId: 'prc-domicile',
    pages: 3,
    feeLabel: 'Statutory Fee Applicable',
    submissionDesk: 'Circle Office / Block Verification Desk',
    description:
      'Official Permanent Residence Certificate application form for higher education with permanent/residential address and 50-year residency linkage.',
    enclosures: [
      'Upload hard copy of the signed User Form',
      'Passport size photograph',
      'Records of Immovable Property with up-to-date Land Revenue Paid receipt',
      'Certified copy of Voters list to check linkage',
      'Copy of Birth Certificate & HSLC Certificate / Admit Card',
      'Documents of 50 years continuous Assam residence (parents/forefathers) or 20 years (guardian)',
      'Copy of Indian Passport or Certified copy of NRC 1951',
      'Address proof of Self or Parent (Voter ID / Aadhaar / Ration Card / Electricity Bill / Bank Passbook)',
    ],
    formFields: [
      'Applicant Name, Date of Birth, Mobile & Passport Number',
      'Father’s, Mother’s & Spouse Name',
      'Permanent & Residential Address with Police Station Code & Duration of Stay',
      'Reason for PRC (Higher Education) & Last Institution Studied',
    ],
    pdfUrl: './assets/aistudio/PERMANENT_RESIDENCE_CERTIFICATE__PRC__29b753e1.pdf',
    downloadFileName: 'PERMANENT RESIDENCE CERTIFICATE (PRC).pdf',
  },
  {
    id: 'form-income-cert',
    formCode: 'REV-INC-02',
    title: 'Application for Income Certificate',
    category: 'Certificates & Identity',
    department: 'Revenue Department · Govt. of Assam',
    serviceId: 'income-caste-endorsement',
    pages: 1,
    feeLabel: 'Statutory Fee Applicable',
    submissionDesk: 'Revenue Circle / Block Facilitation Counter',
    description:
      'Official Income Certificate application form capturing source of income, occupation, total annual income, and permanent address.',
    enclosures: [
      'Address Proof (Mandatory)',
      'Identity Proof (Mandatory)',
      'Land Certificate (Mandatory)',
      'Salary Slip (if salaried)',
      'Any Other Supporting Document',
    ],
    formFields: [
      'Applicant Name, Mobile & Gender',
      'Relationship (Son/Daughter/Wife/Husband of) & Relative’s Name',
      'Source of Income, Occupation & Total Annual Income',
      'Permanent Address with Circle Office, Police Station, Post Office & PIN',
    ],
    pdfUrl: './assets/aistudio/INCOME_CERTIFICATE_c13b83ad.pdf',
    downloadFileName: 'INCOME CERTIFICATE.pdf',
  },
  {
    id: 'form-non-creamy-layer',
    formCode: 'WPT-NCL-03',
    title: 'Application Form for Non Creamy Layer (NCL) Certificate',
    category: 'Certificates & Identity',
    department: 'Welfare of Plain Tribes & Backward Classes',
    serviceId: 'non-creamy-layer-cert',
    pages: 2,
    feeLabel: 'Statutory Fee Applicable',
    submissionDesk: 'Revenue Circle / District WPT&BC Cell',
    description:
      'Official Non Creamy Layer form including parental/spouse earning source and gross annual income tables.',
    enclosures: [
      'Permanent Resident Certificate or proof of residency',
      'OBC / MOBC Certificate issued by competent authority',
      'Income certificate of parents from Circle Officer (if agriculturists) or Controlling/Treasury Officer (if salaried/retired)',
      'Any other supporting document',
    ],
    formFields: [
      'Applicant Name, Date of Birth, Mobile & Parents/Spouse Names',
      'Permanent Address with Revenue Circle, Mouza & Police Station',
      'Name of Caste & Financial Status of Mother / Father / Husband / Wife',
      'Gross Annual Salary, Income from Other Sources & Total Income',
    ],
    pdfUrl: './assets/aistudio/NON_CREAMY_LAYER_CERTIFICATE_00917c82.pdf',
    downloadFileName: 'NON CREAMY LAYER CERTIFICATE.pdf',
  },
  {
    id: 'form-caste-cert',
    formCode: 'WPT-CST-04',
    title: 'Application for Caste Certificate (SC / ST(H) / ST(P) / OBC / MOBC)',
    category: 'Certificates & Identity',
    department: 'Welfare of Plain Tribes & Backward Classes',
    serviceId: 'income-caste-endorsement',
    pages: 2,
    feeLabel: 'Statutory Fee Applicable',
    submissionDesk: 'Revenue Circle / WPT&BC Verification Cell',
    description:
      'Official Assam Caste Certificate application with caste/tribe sub-category details and parental legacy declaration.',
    enclosures: [
      'Applicant’s Photo',
      'Proof of Date of Birth (Birth Certificate / Aadhaar / PAN / Admit Card)',
      'Proof of Residence (PRC / Aadhaar / EPIC / Land Document / Electricity Bill / Ration Card)',
      'Caste certificate of father or Recommendation of State-notified caste/tribe organization',
      'Voter List, Affidavit, Existing Caste Certificate, and Scanned Application Form',
    ],
    formFields: [
      'Application For (SC / ST(H) / ST(P) / OBC / MOBC)',
      'Applicant Name, Mobile, Date of Birth, Caste/Tribe & Sub-Category',
      'Father’s Name, Mother’s Name, EPIC No & Email',
      'Permanent Address with Circle Office, Mouza, Police Station & PIN',
    ],
    pdfUrl: './assets/aistudio/APPLICATION_FOR_CASTE_CERTIFICATE_d97747e1.pdf',
    downloadFileName: 'APPLICATION FOR CASTE CERTIFICATE.pdf',
  },
  {
    id: 'form-gorkha-community',
    formCode: 'SJE-GRK-05',
    title: 'Application for Gorkha Community Certificate',
    category: 'Certificates & Identity',
    department: 'Department of Social Justice & Empowerment',
    serviceId: 'gorkha-community-cert',
    pages: 2,
    feeLabel: 'Statutory Fee Applicable',
    submissionDesk: 'Circle Office / Social Justice & Empowerment Cell',
    description:
      'Official Government of Assam application form for obtaining a Gorkha Community Certificate.',
    enclosures: [
      'Applicant’s Photo',
      'Proof of Date of Birth (Birth Certificate / Aadhaar / PAN / Admit Card)',
      'Proof of Residence (PRC / Aadhaar / EPIC / Land Document / Electricity Bill / Ration Card)',
      'Gorkha Community proof of applicant’s father or designated organization recommendation',
      'Scanned Copy of signed Application Form',
    ],
    formFields: [
      'Applicant Name, Mobile, Gender & Date of Birth',
      'Father’s Name, Mother’s Name, EPIC No, PAN & Email',
      'Address Line 1 & 2 with District, Subdivision, Circle Office & Mouza',
      'Declaration & Applicant Signature with Date and Place',
    ],
    pdfUrl: './assets/aistudio/GORKHA_COMMUNITY_CERTIFICATE_5320de7d.pdf',
    downloadFileName: 'GORKHA COMMUNITY CERTIFICATE.pdf',
  },
  {
    id: 'form-senior-citizen',
    formCode: 'REV-SCC-06',
    title: 'Senior Citizen Certificate',
    category: 'Certificates & Identity',
    department: 'Revenue Department · Govt. of Assam',
    serviceId: 'senior-citizen-cert',
    pages: 2,
    feeLabel: 'Statutory Fee Applicable',
    submissionDesk: 'Revenue Circle / Block Facilitation Counter',
    description:
      'Official 2-page Senior Citizen Certificate application capturing identification mark, blood group, BPL/pension details, and 1966 voter/retirement proof.',
    enclosures: [
      'Passport size photograph',
      'Proof of Retirement (for Govt. servants) or Copy of 1966 Voter list',
      'Age Proof attested by Govt. Medical Officer / HSLC Admit Card / PAN Card',
      'Proof of Address & Any other documents',
    ],
    formFields: [
      'Applicant Name, Mobile, Gender, Date of Birth & Spouse Name',
      'Father’s Name, Identification Mark, Occupation, Blood Group & Service Type',
      'Permanent Address with Circle Office, Mouza, Police Station & PIN',
      'Caste, Ex-Serviceman, Minority, BPL & Existing Pension Allowance Details',
    ],
    pdfUrl: './assets/aistudio/SENIOR_CITIZEN_CERTIFICATE_2b02e25d.pdf',
    downloadFileName: 'SENIOR CITIZEN CERTIFICATE.pdf',
  },
  {
    id: 'form-delayed-birth',
    formCode: 'ADM-DBR-07',
    title: 'Permission for Delayed Birth Certificate Registration',
    category: 'Certificates & Identity',
    department: 'District Administration · Govt. of Assam',
    serviceId: 'birth-death-cert',
    pages: 2,
    feeLabel: 'Statutory Fee Applicable',
    submissionDesk: 'District Magistrate / Circle & Block Registrar',
    description:
      'Application form for administrative order permitting delayed birth registration.',
    enclosures: [
      'Registered Govt. / Pvt. Hospital Certificate regarding Birth or Age Proof',
      'School Certificate / Admit Card (for age 6 and above) or parent’s details',
      'Sworn Affidavit',
      'Any other supporting document',
    ],
    formFields: [
      'Applicant Name, Mobile & Relation with New Born',
      'New Born Name, Date of Birth (dd/mm/yyyy), Gender & Parents’ Names',
      'Place of Birth (Hospital / House / Other) & Reason for Being Late',
      'Place of Birth Address with District, Subdivision, Circle Office & PIN',
    ],
    pdfUrl: './assets/aistudio/PERMISSION_FOR_DELAYED_BIRTH_REGISTRATION_5384453e.pdf',
    downloadFileName: 'PERMISSION FOR DELAYED BIRTH REGISTRATION.pdf',
  },
  {
    id: 'form-delayed-death',
    formCode: 'ADM-DDR-08',
    title: 'Permission for Delayed Death Certificate Registration',
    category: 'Certificates & Identity',
    department: 'District Administration · Govt. of Assam',
    serviceId: 'birth-death-cert',
    pages: 2,
    feeLabel: 'Statutory Fee Applicable',
    submissionDesk: 'District Magistrate / Circle & Block Registrar',
    description:
      'Application form for administrative order permitting delayed death registration.',
    enclosures: [
      'Hard copy of signed User Form',
      'Hospital or Doctor’s Certificate regarding Death / Cremation certificate or Age Proof',
      'Proof of Residence',
      'Affidavit & Any other document',
    ],
    formFields: [
      'Applicant Name, Mobile & Relation with Deceased',
      'Deceased Name, Parents’ Names, Date of Death, Age & Gender',
      'Place of Death (Hospital / House / Other) & Reason for Being Late',
      'Deceased Address with District, Subdivision, Circle Office & PIN',
    ],
    pdfUrl: './assets/aistudio/PERMISSION_FOR_DELAYED_DEATH_REGISTRATION_6400a5e6.pdf',
    downloadFileName: 'PERMISSION FOR DELAYED DEATH REGISTRATION.pdf',
  },
  {
    id: 'form-electoral-roll',
    formCode: 'EDU-ERL-09',
    title: 'Application for Certified Copy of Electoral Roll',
    category: 'Certificates & Identity',
    department: 'Secondary Education / Election Record Cell',
    serviceId: 'certified-electoral-roll',
    pages: 2,
    feeLabel: 'Statutory Fee Applicable',
    submissionDesk: 'District Election / Circle Facilitation Desk',
    description:
      'Official 2-page form with LAC, Polling Station, Part Number, GP/Ward, and Voter List Serial table.',
    enclosures: [
      'Voter ID Card (EPIC), Voter slip, or Previous Voter List copy',
    ],
    formFields: [
      'Applicant Name, Gender, Mobile, DOB, Father’s Name, Aadhaar & PAN',
      'Permanent Address with Circle Office, Mouza, Police Station & PIN',
      'Name & No. of LAC, Polling Station, Part Number, GP/Ward & Roll Year',
      'Voter List Serial No., Voter’s Name, Father/Mother/Husband Name, Gender & Age',
    ],
    pdfUrl: './assets/aistudio/APPLICATION_FOR_CERTIFIED_COPY_OF_ELECTORAL_ROLL_16497ffc.pdf',
    downloadFileName: 'APPLICATION FOR CERTIFIED COPY OF ELECTORAL ROLL.pdf',
  },
  {
    id: 'form-non-encumbrance',
    formCode: 'REV-NEC-10',
    title: 'Issue of Non Encumbrance Certificate',
    category: 'Revenue & Land',
    department: 'Revenue Department · Govt. of Assam',
    serviceId: 'non-encumbrance-cert',
    pages: 1,
    feeLabel: 'Statutory Fee Applicable',
    submissionDesk: 'Revenue Circle & Sub-Registrar Office',
    description:
      'Official form to obtain a Non Encumbrance Certificate for land with Patta No, Dag No, Mouza, Area of Land, and Deed registration particulars.',
    enclosures: [
      'Copy of Land Deed (Mandatory)',
      'Jamabandi copy, Land Revenue Receipt, or Khajana Receipt',
    ],
    formFields: [
      'Applicant Name, Mobile, Father’s Name, Mail ID, PAN & Aadhaar Number',
      'Address with State, District, Sub-Division, Circle Office & Village/Town',
      'Relation with Deed, Year of Inspection, Circle Name, Mouza, Patta No & Dag No',
      'Area of Land, Nature of Deed, Registered Office Name & Fee Deposited',
    ],
    pdfUrl: './assets/aistudio/ISSUE_OF_NON_ENCUMBRANCE_CERTIFICATE_c5884a25.pdf',
    downloadFileName: 'ISSUE OF NON ENCUMBRANCE CERTIFICATE.pdf',
  },
  {
    id: 'form-bakijai-clearance',
    formCode: 'REV-BAK-11',
    title: 'Application for Bakijai Clearance Certificate',
    category: 'Revenue & Land',
    department: 'Revenue Department · Govt. of Assam',
    serviceId: 'bakijai-clearance-cert',
    pages: 1,
    feeLabel: 'Court Fee Stamp Required',
    submissionDesk: 'Revenue Circle / Bakijai Cell',
    description:
      'Official Revenue Department application for Bakijai Clearance Certificate confirming no arrears of land revenue or public dues.',
    enclosures: [
      'Passport size photograph (Mandatory)',
      'Court Fee Stamp (Mandatory)',
      'Up-to-date Land Revenue payment receipt (Mandatory)',
      'Court Affidavit (Mandatory)',
      'Any other supporting document',
    ],
    formFields: [
      'Applicant Name, Mobile, Date of Application & Date of Birth',
      'Relationship (Son/Daughter/Wife/Husband of) & Relative’s Name',
      'Permanent Address with Circle Office, Mouza, House No, Police Station & PIN',
    ],
    pdfUrl: './assets/aistudio/APPLICATION_FOR_BAKIJAI_CLEARANCE_CERTIFICATE_64b883e5.pdf',
    downloadFileName: 'APPLICATION FOR BAKIJAI CLEARANCE CERTIFICATE.pdf',
  },
  {
    id: 'form-stamp-vendor',
    formCode: 'REV-SVL-12',
    title: 'Application for Stamp Vendor License',
    category: 'Revenue & Land',
    department: 'Revenue Department · Govt. of Assam',
    serviceId: 'stamp-vendor-license',
    pages: 1,
    feeLabel: 'Statutory Fee Applicable',
    submissionDesk: 'Revenue Circle / Treasury & District Office',
    description:
      'Official application form for grant or renewal of a Stamp Vendor License specifying vending premises and financial year.',
    enclosures: [
      'Address Proof (Mandatory)',
      'Educational Qualification Proof (Mandatory)',
      'Any Other Document',
    ],
    formFields: [
      'Applicant Name, Gender, Mobile & Father’s / Spouse Name',
      'Nationality, Vending Premises & Financial Year',
      'Permanent Address with Circle Office, Mouza, Police Station & PIN',
    ],
    pdfUrl: './assets/aistudio/APPLICATION_FOR_STAMP_VENDOR_LICENSE_d8ca1646.pdf',
    downloadFileName: 'APPLICATION FOR STAMP VENDOR LICENSE.pdf',
  },
  {
    id: 'form-fairs-festivals-loudspeakers',
    formCode: 'POL-FFL-13',
    title: 'Permission for Fairs, Festivals, Loud Speakers, Rallies & Strikes',
    category: 'Permissions & Events',
    department: 'Political Department · Govt. of Assam',
    serviceId: 'event-public-permission',
    pages: 1,
    feeLabel: 'Official Permission',
    submissionDesk: 'District Administration / Circle & Police Desk',
    description:
      'Official permission application for fairs, religious/cultural festivals, loudspeaker usage, rallies, or public demonstrations.',
    enclosures: [
      'Police Clearance certificate / report (Mandatory)',
      'Other supporting documents (if any)',
    ],
    formFields: [
      'Applicant / Organization Name, Gender & Mobile Number',
      'Permanent Address with District, Sub-Division, Circle Office & PIN',
      'Event Occasion, Start Date/Time, End Date/Time & Event Details',
      'Local Police Station Name',
    ],
    pdfUrl: './assets/aistudio/PERMISSION_FOR_FAIRS_RELIGIOUS_CULTURAL_FESTIVALS_LOUD_SPEAKERS_RALLIES_STRIKES_fabb7cdd.pdf',
    downloadFileName: 'PERMISSION FOR FAIRS RELIGIOUS CULTURAL FESTIVALS LOUD SPEAKERS RALLIES STRIKES.pdf',
  },
  {
    id: 'form-special-event-144',
    formCode: 'POL-144-14',
    title: 'Permission for Special Event u/s 144 CrPc',
    category: 'Permissions & Events',
    department: 'Political Department · Govt. of Assam',
    serviceId: 'event-public-permission',
    pages: 1,
    feeLabel: 'Official Permission',
    submissionDesk: 'District Magistrate / Executive Magistrate Desk',
    description:
      'Official application seeking administrative permission under Section 144 CrPc for special public events.',
    enclosures: [
      'Venue permission from concerned authority (Mandatory)',
      'Municipality Tax / Amusement Tax receipt',
      'Any other supporting documents',
    ],
    formFields: [
      'Applicant / Organization Name, Gender & Mobile Number',
      'Permanent Address with Police Station, Post Office & PIN',
      'Event Occasion, Start Date/Time, End Date/Time & Event Details',
      'Local Police Station Name',
    ],
    pdfUrl: './assets/aistudio/PERMISSION_FOR_SPECIAL_EVENT_f71260be.pdf',
    downloadFileName: 'PERMISSION FOR SPECIAL EVENT.pdf',
  },
];

