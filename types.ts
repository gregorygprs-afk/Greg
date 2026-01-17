
export enum AppView {
  Dashboard = 'Resumo Geral',
  Phase1 = 'Identidade & Estilo',
  Phase2 = 'Produção Audiovisual',
  Phase3 = 'Estratégia de Marca',
  PerformanceAnalysis = 'Análise de Show',
  Analysis = 'Resultados (The King\'s View)',
  MyBlock = 'Meu Bloco de Ideias',
}

export interface User {
  name: string;
  email: string;
  picture: string;
}

export interface SevenPillars {
  emocionabilidade: number;
  sociabilidade: number;
  fisicalidade: number;
  intelectualidade: number;
  personalidade: number;
  moralidade: number;
  performance: number;
}

export interface BehavioralAnswers {
  [key: string]: string;
}

export interface Phase1Data {
  artistName: string;
  careerStage?: string;
  uniqueTrait: string; 
  archetypes: { [key: string]: number };
  pillars: SevenPillars;
  history: string;
  behavioralAnswers?: BehavioralAnswers;
  personalityAnalysis?: string;
  aestheticPerception: {
    preferredPhotoSide: string;
    favoredColors: string;
    metalPreference?: string;
    visualVibe?: string;
    preferredFabrics?: string;
    signatureItem?: string;
    eccentricityLevel?: number;
    topSize: string;
    bottomSize: string;
    shoeSize: string;
    accessoriesUsage: string;
  };
}

export interface ProductionLogistics {
  allergies: string;
  dietaryRestrictions: string;
  transportType: string;
  dressingRoomReqs: string;
  scoutingDone: boolean;
  permitsRequired: boolean;
  insuranceActive: boolean;
}

export interface WardrobeDetail {
  artistAcervo: string;
  stylistAcervo: string;
  rentals: string;
}

export interface Phase2Data {
  projectName: string;
  budget: string;
  location: {
    name: string;
    address: string;
    contact: string;
    callTime: string;
  };
  scenarioType: string[]; 
  wardrobe: WardrobeDetail;
  logistics: ProductionLogistics;
  team: {
    director: string;
    dp: string;
    artDirector: string;
    stylist: string;
    beauty: string;
    producer: string;
    artistTeam: string;
  };
  tech: {
    camera: string;
    lenses: string;
    lighting: string;
  };
  creative: {
    scriptFinalized: boolean;
    briefing: string;
    synopsis: string;
    visualGuideRefs: string;
    objectives: string[];
  };
  financial: {
    contingencyMargin: string;
    executionDeadlines: string;
    businessPlanUrl: string;
  };
  legal: {
    ancineRegistry: boolean;
    rightsContracts: boolean;
    musicLicenses: boolean;
    imageRelease: boolean;
    corporateStructure: string;
  };
  strategic: {
    audienceChannels: string[];
  };
  narrative: string;
  odResult?: string;
}

export interface Phase3Data {
  strategicQuestions: BehavioralAnswers;
  brandAnalysis?: string;
  targetAudience: {
    age: string;
    interests: string;
    archetype: string;
  };
}

export interface SongPerformance {
  id: string;
  title: string;
  // Técnica & Interpretação
  vocalStability: number;
  posturePrecision: number;
  micManagement: number;
  textMemory: number;
  visualConnection: number;
  rhythmTiming: number; // NOVO
  stagePresence: number; // NOVO
  spaceUsage: number;    // NOVO
  // Impacto Comportamental
  audienceSinging: number;
  phoneUsage: number;
  euphoriaPeaks: number;
  absoluteSilence: number;
  musicReaction: number;      // NOVO (dança, gritos)
  emotionalEngagement: number; // NOVO (aplausos, silêncio contemplativo)
  genreAcceptance: string;
  // Atmosfera & Efeitos (NOVO)
  lightingType: string[]; // Wash, Spot, Beam, etc
  vjStyle: string;        // Abstrato, Narrativo, etc
  fxEffects: string[];    // Fumaça, CO2, Pyro
  lightingEnergy: number; // 1-5
  mainColors: string[];
  // Demografia
  audienceStructure: 'Solo' | 'Casais' | 'Grupos' | string;
  stagePosition: string;
}

export interface ProjectData {
  id: string;
  projectName: string;
  mainConcept?: string;
  phase1: Phase1Data;
  phase2: Phase2Data;
  phase3: Phase3Data;
  performanceAnalyses: SongPerformance[];
}
