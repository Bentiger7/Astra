import { DatabaseState, UserPreferences, Chat, Message, Project, Task, Note, AppFile, Memory, ResearchResult, VoiceSession } from './types';

const DEFAULT_PREFERENCES: UserPreferences = {
  theme: 'dark',
  voiceEngineEnabled: true,
  voiceName: 'default',
  voicePitch: 1.0,
  voiceRate: 1.0,
  aiProvider: 'gemini',
  offlineMode: false,
  ocrEnabled: true,
  semanticSearchEnabled: true,
  longTermMemoryEnabled: true,
  customSystemInstructions: 'You are Astra, a highly modular, privacy-first, and helpful assistant. Keep responses concise, supportive, and extremely precise.'
};

const SAMPLE_CHATS: Chat[] = [
  {
    id: 'chat_1',
    title: 'Astra System Diagnostics & Welcome',
    createdAt: '2026-07-13T10:00:00Z',
    updatedAt: '2026-07-13T10:15:00Z',
    model: 'Gemini 2.5 Flash',
  },
  {
    id: 'chat_2',
    title: 'Project Artemis Greenhouse Planning',
    createdAt: '2026-07-14T01:30:00Z',
    updatedAt: '2026-07-14T02:10:00Z',
    model: 'Gemini 2.5 Flash',
  }
];

const SAMPLE_MESSAGES: Message[] = [
  {
    id: 'msg_1_1',
    chatId: 'chat_1',
    sender: 'ada',
    text: 'Astra core initialized successfully.\n\nHello, I am Astra, your intelligent digital assistant. I operate directly with local memory stores and privacy-first protocols. How can I assist you in your local sandbox today?',
    timestamp: '2026-07-13T10:00:00Z'
  },
  {
    id: 'msg_1_2',
    chatId: 'chat_1',
    sender: 'user',
    text: 'What are your core capabilities?',
    timestamp: '2026-07-13T10:05:00Z'
  },
  {
    id: 'msg_1_3',
    chatId: 'chat_1',
    sender: 'ada',
    text: 'I possess eight core functional quadrants:\n1. **Chat Sandbox**: Interactive communication with multiple AI provider overrides.\n2. **Projects & Task Architect**: Keep tasks and files categorized by project scopes.\n3. **Volatile & Episodic Memory**: Long-term memory storage tracking your habits and declarations.\n4. **Secure Sandbox Files**: Upload and cache files, perform client-side analysis and mock OCR.\n5. **Deep Research Node**: Compile multi-step, structured internet summaries and outlines.\n6. **Speech Core**: Real-time browser speech synthesizers (TTS) and recognition (Voice Control).\n7. **Dashboard HUD**: Visual overview of system health, active items, and database weights.\n8. **Modular Settings**: Fine-tune themes, voice rates, and system priorities.\n\nAll components operate offline-ready, writing to local index keys.',
    timestamp: '2026-07-13T10:06:00Z'
  },
  {
    id: 'msg_2_1',
    chatId: 'chat_2',
    sender: 'user',
    text: 'Let us start brainstorming tasks for Project Artemis. We need to deploy the hydroponic dômes.',
    timestamp: '2026-07-14T01:30:00Z'
  },
  {
    id: 'msg_2_2',
    chatId: 'chat_2',
    sender: 'ada',
    text: 'Acknowledged. I have indexed **Project Artemis** in our sandbox registry.\n\nI recommend structuring this phase into three primary avenues:\n1. **Geothermal water access drilling** (Pre-requisite for nutrient misting loops).\n2. **Regolith radiation shields** (Sintering local dust to shelter the seedlings).\n3. **Aeroponic loops testing** (Calibrating the nutrient dosing frequencies).\n\nI have automatically generated a draft task list in your **Projects Panel** under Artemis. Would you like me to refine the water filtration formulas too?',
    timestamp: '2026-07-14T01:32:00Z'
  }
];

const SAMPLE_PROJECTS: Project[] = [
  {
    id: 'proj_artemis',
    name: 'Project Artemis (Mars Greenhouses)',
    description: 'A self-sustaining bio-dome project focused on cultivating root crops, spirulina, and generating closed-loop oxygen on Martian soil.',
    status: 'active',
    progress: 45,
    createdAt: '2026-07-12T08:00:00Z',
    dueDate: '2026-12-31'
  },
  {
    id: 'proj_cyber',
    name: 'Project CyberShield Core',
    description: 'Isolating local server arrays and deploying encrypted Mutual TLS relays following the recent sandbox penetration test.',
    status: 'planning',
    progress: 15,
    createdAt: '2026-07-14T03:00:00Z',
    dueDate: '2026-08-15'
  }
];

const SAMPLE_TASKS: Task[] = [
  {
    id: 'task_1',
    projectId: 'proj_artemis',
    title: 'Verify hydroponic greywater purifiers',
    description: 'Ensure wastewater recyclers reach 98% purity to prevent nitrate buildup in aeroponic root sprays.',
    isCompleted: false,
    priority: 'high',
    dueDate: '2026-07-20'
  },
  {
    id: 'task_2',
    projectId: 'proj_artemis',
    title: 'Sinter regolith block samples',
    description: 'Test solar microwave sintering density. Ensure blocks withstand structural load of the soil dome.',
    isCompleted: true,
    priority: 'medium',
    dueDate: '2026-07-10'
  },
  {
    id: 'task_3',
    projectId: 'proj_cyber',
    title: 'Acquire system log backups',
    description: 'Pull immutable journal files from security endpoints prior to rebuilding database routing blocks.',
    isCompleted: true,
    priority: 'high',
    dueDate: '2026-07-14'
  },
  {
    id: 'task_4',
    projectId: 'proj_cyber',
    title: 'Configure TLS certificate handshakes',
    description: 'Generate fresh wildcard certificates for the sandboxed reverse proxies and enforce strictly isolated ports.',
    isCompleted: false,
    priority: 'medium',
    dueDate: '2026-07-25'
  }
];

const SAMPLE_NOTES: Note[] = [
  {
    id: 'note_1',
    projectId: 'proj_artemis',
    title: 'Optimal Aeroponic Nutrient Ratios',
    content: 'Spirulina growth peaks in high bicarbonate media with a pH range of 9.0 to 11.0. Root vegetables require slightly acidic pH (5.5 - 6.5) with rich nitrogen feed loops pulsing every 450 seconds.',
    updatedAt: '2026-07-14T02:00:00Z'
  },
  {
    id: 'note_2',
    projectId: 'proj_cyber',
    title: 'Kernel Firewall Command Triggers',
    content: 'iptables -A INPUT -p tcp --dport 3000 -j ACCEPT\niptables -A INPUT -p tcp --syn -j DROP (Enforce strict packet inspection triggers to block network noise)',
    updatedAt: '2026-07-14T03:10:00Z'
  }
];

const SAMPLE_FILES: AppFile[] = [
  {
    id: 'file_1',
    name: 'mars_soil_composition_log.txt',
    size: 26040,
    type: 'text/plain',
    createdAt: '2026-07-13T12:00:00Z',
    content: 'REGOLITH SAMPLE ID: MARS-PRIME-09\nSilicon Dioxide: 44.3%\nIron Oxides: 18.2%\nAluminum Oxide: 9.1%\nCalcium Oxide: 6.8%\nPerchlorates Detected: 0.85% (Warning: Highly toxic to biological crops without extensive flushing).',
    analysisResult: 'Analysis complete: Soil sample contains 0.85% Perchlorates. Recommendation is to employ an anaerobic bio-reduction reactor step prior to utilizing this material for food bio-domes.'
  },
  {
    id: 'file_2',
    name: 'firewall_security_audits.csv',
    size: 8120,
    type: 'text/csv',
    createdAt: '2026-07-14T05:22:00Z',
    content: 'Port,Protocol,ThreatLevel,Action\n22,TCP,High,RateLimitEnforced\n80,TCP,Medium,RedirectToTLS\n443,TCP,Low,None\n3000,TCP,Critical,SandboxProxyRestricted',
    analysisResult: 'Analysis complete: Unprotected standard listening ports detected. Critical vulnerability exists on raw sandbox port overrides. System security is rate-limiting.'
  }
];

const SAMPLE_MEMORIES: Memory[] = [
  {
    id: 'mem_1',
    content: 'User prefers concise technical documentation over conversational summaries.',
    importance: 5,
    category: 'preference',
    createdAt: '2026-07-13T10:05:00Z',
    decayRate: 1.0
  },
  {
    id: 'mem_2',
    content: 'The user is currently coordinating Project Artemis (Martian bio-dome greenhouses) and Project CyberShield (secure proxy segmentations).',
    importance: 4,
    category: 'context',
    createdAt: '2026-07-14T02:05:00Z',
    decayRate: 0.8
  },
  {
    id: 'mem_3',
    content: 'User responds positively to technical terms like "feedback loop", "closed-loop systems", and "latency optimization".',
    importance: 3,
    category: 'user_profile',
    createdAt: '2026-07-13T10:10:00Z',
    decayRate: 0.5
  }
];

const SAMPLE_RESEARCH: ResearchResult[] = [
  {
    id: 'research_1',
    topic: 'Hadopelagic Geothermal Energy Capture',
    summary: 'An exploration of operating high-efficiency Stirling turbines 6,500m underwater in deep thermal vents, managing extreme pressure and material corrosion.',
    sources: [
      { title: 'Subsea Hydro-Thermal Dynamics', url: 'https://science.ocean.example/vent-stirling', snippet: 'Stirling engines with insulated helium pressure chambers show up to 34% thermal efficiency when anchored to volcanic vent outflows.' },
      { title: 'Hadopelagic Metallurgy Protocols', url: 'https://materialscience.example/abyssal-titanium', snippet: 'Titanium-Yttrium alloys maintain structural seal cohesion up to 800 bar hydrostatic loads with zero stress micro-fractures.' }
    ],
    deepOutline: '# Feasibility Study: Hadopelagic Power Generators\n\n## 1. Thermodynamic Profiles\n* **Vent Exhaust Temp:** 380°C - 410°C\n* **Ambient Abyssal Temp:** 1.5°C\n* **Thermal Delta (ΔT):** ~390°C. Ideal for thermodynamic Stirling engines.\n\n## 2. Pressure Barrier Seals\n* Deep vent operations are situated under hydrostatic pressures of 650 to 800 bar. Seals must use magnetic-coupling drives to bypass rotating structural shafts.\n\n## 3. High-Voltage Transmission Core\n* Dual-insulated subsea copper cabling (Grade-A armor shield) routes up to 45kV to surface conversion vessels. System experiences less than 2.5% resistive loss per 10km.',
    createdAt: '2026-07-13T18:30:00Z'
  }
];

const SAMPLE_VOICE: VoiceSession[] = [
  {
    id: 'voice_1',
    title: 'Late Night Brainstorming on Shielding',
    durationSeconds: 42,
    transcription: 'Let us align the solar panels with the sintered regolith brick production line to prevent dust-storm battery blackouts.',
    summary: 'Coordinating energy collection during high-draw sintering blocks tasks.',
    createdAt: '2026-07-13T22:45:00Z'
  }
];

const STORAGE_KEY = 'astra_db_state_v2';

export function getDatabaseState(): DatabaseState {
  if (typeof window === 'undefined') {
    return createEmptyState();
  }
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    const defaultState: DatabaseState = {
      chats: SAMPLE_CHATS,
      messages: SAMPLE_MESSAGES,
      projects: SAMPLE_PROJECTS,
      tasks: SAMPLE_TASKS,
      notes: SAMPLE_NOTES,
      files: SAMPLE_FILES,
      memories: SAMPLE_MEMORIES,
      researchResults: SAMPLE_RESEARCH,
      voiceSessions: SAMPLE_VOICE,
      preferences: DEFAULT_PREFERENCES
    };
    saveDatabaseState(defaultState);
    return defaultState;
  }
  try {
    const parsed = JSON.parse(raw);
    // Ensure all keys exist
    return {
      chats: parsed.chats || [],
      messages: parsed.messages || [],
      projects: parsed.projects || [],
      tasks: parsed.tasks || [],
      notes: parsed.notes || [],
      files: parsed.files || [],
      memories: parsed.memories || [],
      researchResults: parsed.researchResults || [],
      voiceSessions: parsed.voiceSessions || [],
      preferences: { ...DEFAULT_PREFERENCES, ...parsed.preferences }
    };
  } catch (e) {
    console.error('Failed to parse database state from localStorage, creating empty', e);
    return createEmptyState();
  }
}

export function saveDatabaseState(state: DatabaseState): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }
}

export function clearDatabase(): DatabaseState {
  const freshState: DatabaseState = {
    chats: [
      {
        id: `chat_init_${Date.now()}`,
        title: 'Fresh Conversation with Astra',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        model: 'Gemini 2.5 Flash',
      }
    ],
    messages: [
      {
        id: `msg_init_${Date.now()}`,
        chatId: `chat_init_${Date.now()}`,
        sender: 'ada',
        text: 'Astra core successfully recalibrated. All system caches and local logs have been flushed.\n\nHow can I help you start fresh today?',
        timestamp: new Date().toISOString()
      }
    ],
    projects: [],
    tasks: [],
    notes: [],
    files: [],
    memories: [],
    researchResults: [],
    voiceSessions: [],
    preferences: DEFAULT_PREFERENCES
  };
  saveDatabaseState(freshState);
  return freshState;
}

function createEmptyState(): DatabaseState {
  return {
    chats: [],
    messages: [],
    projects: [],
    tasks: [],
    notes: [],
    files: [],
    memories: [],
    researchResults: [],
    voiceSessions: [],
    preferences: DEFAULT_PREFERENCES
  };
}
