export interface Chat {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  systemPrompt?: string;
  model: string;
}

export interface Message {
  id: string;
  chatId: string;
  sender: 'user' | 'ada';
  text: string;
  timestamp: string;
  isAudio?: boolean;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: 'planning' | 'active' | 'paused' | 'completed';
  progress: number; // 0 to 100
  createdAt: string;
  dueDate?: string;
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description?: string;
  isCompleted: boolean;
  priority: 'low' | 'medium' | 'high';
  dueDate?: string;
}

export interface Note {
  id: string;
  projectId?: string;
  title: string;
  content: string;
  updatedAt: string;
}

export interface AppFile {
  id: string;
  name: string;
  size: number; // in bytes
  type: string; // mime-type
  createdAt: string;
  content?: string; // cached or uploaded raw content text
  analysisResult?: string; // OCR or Gemini analysis result cache
}

export interface Memory {
  id: string;
  content: string;
  importance: number; // 1 to 5
  category: 'user_profile' | 'context' | 'preference' | 'historical_fact';
  createdAt: string;
  decayRate: number; // multiplier for long term retention (0.1 to 1.0)
}

export interface ResearchResult {
  id: string;
  topic: string;
  summary: string;
  sources: { title: string; url: string; snippet: string }[];
  deepOutline: string; // Markdown generated breakdown
  createdAt: string;
}

export interface VoiceSession {
  id: string;
  title: string;
  durationSeconds: number;
  transcription: string;
  summary?: string;
  createdAt: string;
}

export interface UserPreferences {
  theme: 'light' | 'dark';
  voiceEngineEnabled: boolean;
  voiceName: string; // Selected SpeechSynthesis voice
  voicePitch: number; // 0.5 to 2
  voiceRate: number; // 0.5 to 2
  aiProvider: 'gemini' | 'local_mock' | 'openai_placeholder' | 'custom_plugin';
  offlineMode: boolean;
  ocrEnabled: boolean;
  semanticSearchEnabled: boolean;
  longTermMemoryEnabled: boolean;
  customSystemInstructions: string;
}

export interface DatabaseState {
  chats: Chat[];
  messages: Message[];
  projects: Project[];
  tasks: Task[];
  notes: Note[];
  files: AppFile[];
  memories: Memory[];
  researchResults: ResearchResult[];
  voiceSessions: VoiceSession[];
  preferences: UserPreferences;
}
