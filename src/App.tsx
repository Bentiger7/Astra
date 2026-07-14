import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MessageSquare,
  FolderGit2,
  Brain,
  FileText,
  Globe,
  Mic,
  Settings,
  LayoutDashboard,
  Wifi,
  Battery,
  Moon,
  Sun,
  Send,
  Plus,
  Trash2,
  Play,
  Volume2,
  VolumeX,
  FileCode,
  Activity,
  CheckSquare,
  Square,
  Search,
  Sparkles,
  Cpu,
  FilePlus,
  AlertCircle,
  ExternalLink,
  Eye,
  RefreshCw,
  Lock,
  User,
  ListPlus,
  Maximize2,
  Minimize2,
  FileUp,
  AlertTriangle,
  Radio,
  Sliders,
  CheckCircle2,
  Bookmark,
  ChevronRight,
  Database,
  Orbit,
  Star
} from 'lucide-react';
import {
  getDatabaseState,
  saveDatabaseState,
  clearDatabase
} from './db';
import {
  DatabaseState,
  Chat,
  Message,
  Project,
  Task,
  Note,
  AppFile,
  Memory,
  ResearchResult,
  VoiceSession,
  UserPreferences
} from './types';

export default function App() {
  // Database state
  const [db, setDb] = useState<DatabaseState>(getDatabaseState());
  const [activeTab, setActiveTab] = useState<'dashboard' | 'chat' | 'projects' | 'memory' | 'files' | 'research' | 'voice' | 'settings'>('dashboard');
  
  // Plymouth Boot System
  const [showBootScreen, setShowBootScreen] = useState<boolean>(true);
  const [bootProgress, setBootProgress] = useState<number>(0);
  const [bootLogs, setBootLogs] = useState<string[]>([]);
  const [bootDone, setBootDone] = useState<boolean>(false);
  
  // App UI Layout settings
  const [isMobileFrame, setIsMobileFrame] = useState<boolean>(true);
  const [currentTime, setCurrentTime] = useState<string>('00:00');
  const [batteryLevel] = useState<number>(88);
  const [backendStatus, setBackendStatus] = useState<{ configured: boolean; provider: string; engineName: string; message: string }>({
    configured: false,
    provider: 'local_sandbox',
    engineName: 'Loading Engine...',
    message: 'Initiating diagnostics...'
  });
  
  // Tab-specific form / navigation states
  const [activeChatId, setActiveChatId] = useState<string>('');
  const [chatInput, setChatInput] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);
  
  // Projects tab states
  const [selectedProjectId, setSelectedProjectId] = useState<string>('');
  const [newProjectName, setNewProjectName] = useState<string>('');
  const [newProjectDesc, setNewProjectDesc] = useState<string>('');
  const [newTaskTitle, setNewTaskTitle] = useState<string>('');
  const [newTaskPriority, setNewTaskPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [newNoteTitle, setNewNoteTitle] = useState<string>('');
  const [newNoteContent, setNewNoteContent] = useState<string>('');
  
  // Memories tab states
  const [memorySearch, setMemorySearch] = useState<string>('');
  const [newMemoryText, setNewMemoryText] = useState<string>('');
  const [newMemoryCategory, setNewMemoryCategory] = useState<'user_profile' | 'context' | 'preference' | 'historical_fact'>('context');
  const [newMemoryImportance, setNewMemoryImportance] = useState<number>(3);
  const [activeMemoryFilter, setActiveMemoryFilter] = useState<string>('all');
  
  // Files tab states
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [selectedFileId, setSelectedFileId] = useState<string>('');
  const [isAnalyzingFile, setIsAnalyzingFile] = useState<boolean>(false);
  
  // Research tab states
  const [researchTopic, setResearchTopic] = useState<string>('');
  const [researchSteps, setResearchSteps] = useState<{ label: string; status: 'pending' | 'active' | 'completed' }[]>([]);
  const [isResearching, setIsResearching] = useState<boolean>(false);
  const [selectedResearchId, setSelectedResearchId] = useState<string>('');
  
  // Voice tab states
  const [isRecordingVoice, setIsRecordingVoice] = useState<boolean>(false);
  const [voiceTranscript, setVoiceTranscript] = useState<string>('');
  const [voiceTimer, setVoiceTimer] = useState<number>(0);
  const voiceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const speechRecognitionRef = useRef<any>(null);
  const animationFrameRef = useRef<number | null>(null);

  // Sync state helpers
  const updateDb = (updater: (prev: DatabaseState) => DatabaseState) => {
    setDb((prev) => {
      const next = updater(prev);
      saveDatabaseState(next);
      return next;
    });
  };

  // Plymouth Boot Sequence Effect
  useEffect(() => {
    if (!showBootScreen) return;

    setBootProgress(0);
    setBootLogs(["[ SYSTEM_INIT ] Decrypting Secure Local Handshakes..."]);
    setBootDone(false);

    // Dynamic counts
    const dbSize = calculateDbSize();
    const chatsNum = db.chats.length;
    const memoriesNum = db.memories.length;
    const filesNum = db.files.length;
    const engine = backendStatus.engineName || "Offline Local Heuristics";

    const stages = [
      { prg: 8, log: "[ STATUS ] Kernel architecture: Node.js / React 19 Active" },
      { prg: 20, log: "[ OK ] Connected to localized secure indexedDb." },
      { prg: 32, log: `[ OK ] Decompressed state matrix. Volume: ${dbSize}` },
      { prg: 45, log: `[ INFO ] Restored ${chatsNum} historic conversation paths.` },
      { prg: 58, log: `[ INFO ] Loaded ${memoriesNum} episodic recall factoids.` },
      { prg: 68, log: `[ INFO ] Mounted ${filesNum} sandbox binary structures.` },
      { prg: 78, log: "[ OK ] Cyber Security firewall stack: ONLINE (SSLv3 bypassed)" },
      { prg: 88, log: `[ OK ] Synapsed with gateway: ${engine}` },
      { prg: 95, log: "[ STATUS ] All buffers pre-loaded. Calibrating HUD visuals..." },
      { prg: 100, log: "[ SUCCESS ] Astra Core ready. System parameters NOMINAL." }
    ];

    let currentStage = 0;
    let timerValue = 0;

    const runBoot = setInterval(() => {
      // Slower near the end for dramatic technical suspense
      const increment = timerValue > 80 ? (Math.random() > 0.6 ? 2 : 1) : Math.floor(Math.random() * 8) + 4;
      timerValue = Math.min(100, timerValue + increment);
      
      setBootProgress(timerValue);

      const logsToAdd: string[] = [];
      while (currentStage < stages.length && timerValue >= stages[currentStage].prg) {
        logsToAdd.push(stages[currentStage].log);
        currentStage++;
      }
      if (logsToAdd.length > 0) {
        setBootLogs(prev => [...prev, ...logsToAdd]);
      }

      if (timerValue === 100) {
        setBootDone(true);
        clearInterval(runBoot);
      }
    }, 120);

    return () => clearInterval(runBoot);
  }, [showBootScreen, db.chats.length, db.memories.length, db.files.length, backendStatus.engineName]);

  // 1. Load Initial and Backend States
  useEffect(() => {
    const loadedDb = getDatabaseState();
    setDb(loadedDb);
    
    if (loadedDb.chats.length > 0) {
      setActiveChatId(loadedDb.chats[0].id);
    }
    if (loadedDb.projects.length > 0) {
      setSelectedProjectId(loadedDb.projects[0].id);
    }
    if (loadedDb.researchResults.length > 0) {
      setSelectedResearchId(loadedDb.researchResults[0].id);
    }
    if (loadedDb.files.length > 0) {
      setSelectedFileId(loadedDb.files[0].id);
    }

    // Load theme class
    const html = document.documentElement;
    if (loadedDb.preferences.theme === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }

    // Fetch API status
    fetch('/api/status')
      .then((res) => res.json())
      .then((data) => {
        setBackendStatus(data);
      })
      .catch((err) => {
        console.error('Failed to contact backend status endpoint:', err);
        setBackendStatus({
          configured: false,
          provider: 'local_sandbox',
          engineName: 'Offline Static Hub',
          message: 'Backend server currently unreachable. Falling back to local offline-ready storage matrices.'
        });
      });

    // Local clock update for mobile phone mockup status bar
    const updateClock = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12; // conversion of 0 to 12
      setCurrentTime(`${hours}:${minutes} ${ampm}`);
    };
    updateClock();
    const clockInterval = setInterval(updateClock, 30000);

    return () => clearInterval(clockInterval);
  }, []);

  // 2. Browser Speech Recognition (Web Speech API) setup
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = 'en-US';

      rec.onstart = () => {
        setIsRecordingVoice(true);
        setVoiceTranscript('Listening...');
      };

      rec.onresult = (event: any) => {
        let interim = '';
        let final = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            final += event.results[i][0].transcript;
          } else {
            interim += event.results[i][0].transcript;
          }
        }
        setVoiceTranscript(final || interim || 'Analyzing voice frequencies...');
      };

      rec.onerror = (e: any) => {
        console.error('Speech recognition exception:', e);
        if (e.error !== 'no-speech') {
          setVoiceTranscript(`[Speech capture interruption: ${e.error}]`);
        }
      };

      rec.onend = () => {
        setIsRecordingVoice(false);
      };

      speechRecognitionRef.current = rec;
    }
  }, []);

  // Visual oscillator simulation for A.D.A. Voice Tab (using Canvas API)
  useEffect(() => {
    if (activeTab === 'voice' && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      let angle = 0;
      const render = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const center = canvas.height / 2;
        const width = canvas.width;

        // Draw multiple overlapping translucent waves
        const waveCount = 4;
        const colors = [
          'rgba(99, 102, 241, 0.6)',  // Indigo
          'rgba(244, 63, 94, 0.4)',   // Rose
          'rgba(16, 185, 129, 0.4)',  // Emerald
          'rgba(245, 158, 11, 0.3)'   // Amber
        ];

        for (let w = 0; w < waveCount; w++) {
          ctx.beginPath();
          ctx.lineWidth = w === 0 ? 3 : 1.5;
          ctx.strokeStyle = colors[w];

          const frequency = 0.01 + w * 0.005;
          const amplitude = isRecordingVoice 
            ? 35 + Math.sin(angle * 2) * 20 + Math.random() * 10
            : 15 + Math.sin(angle) * 8;
          
          const speed = 0.08 + w * 0.02;

          for (let x = 0; x < width; x++) {
            const y = center + Math.sin(x * frequency + angle * speed) * amplitude;
            if (x === 0) {
              ctx.moveTo(x, y);
            } else {
              ctx.lineTo(x, y);
            }
          }
          ctx.stroke();
        }

        angle += 0.5;
        animationFrameRef.current = requestAnimationFrame(render);
      };

      render();
    } else {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [activeTab, isRecordingVoice]);

  // Handle SpeechSynthesis speaking toggle
  const speakText = (text: string, messageId: string) => {
    if ('speechSynthesis' in window) {
      const synth = window.speechSynthesis;
      if (speakingMessageId === messageId) {
        synth.cancel();
        setSpeakingMessageId(null);
        return;
      }

      synth.cancel(); // Stop current speech
      const utterance = new SpeechSynthesisUtterance(text.replace(/[\*\#\`\_]/g, ''));
      
      // Load user customized voice presets
      const voices = synth.getVoices();
      const preferredVoice = voices.find(v => v.name === db.preferences.voiceName);
      if (preferredVoice) utterance.voice = preferredVoice;
      
      utterance.pitch = db.preferences.voicePitch;
      utterance.rate = db.preferences.voiceRate;

      utterance.onend = () => {
        setSpeakingMessageId(null);
      };
      utterance.onerror = () => {
        setSpeakingMessageId(null);
      };

      setSpeakingMessageId(messageId);
      synth.speak(utterance);
    } else {
      alert('Browser speech synthesis is not fully integrated on this client platform.');
    }
  };

  // Toggle Theme helper
  const handleToggleTheme = () => {
    const nextTheme = db.preferences.theme === 'dark' ? 'light' : 'dark';
    const html = document.documentElement;
    if (nextTheme === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }

    updateDb((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, theme: nextTheme }
    }));
  };

  // Reset to default sample set
  const handleResetDB = () => {
    if (confirm('Restore default factory metrics? All local chat logs, custom projects, research results, and files will be cleanly reset.')) {
      const fresh = clearDatabase();
      setDb(fresh);
      setActiveChatId(fresh.chats[0].id);
      setActiveTab('dashboard');
    }
  };

  // ----------------------------------------------------
  // CHAT ACTIONS
  // ----------------------------------------------------
  const handleStartNewChat = () => {
    const newChat: Chat = {
      id: `chat_${Date.now()}`,
      title: `Astra Brainwave Session #${db.chats.length + 1}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      model: db.preferences.aiProvider === 'gemini' ? 'Gemini 2.5 Flash' : 'Local Emulator'
    };
    
    updateDb((prev) => ({
      ...prev,
      chats: [newChat, ...prev.chats]
    }));
    setActiveChatId(newChat.id);
  };

  const handleDeleteChat = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (db.chats.length <= 1) {
      alert('Cannot delete the last active conversational node.');
      return;
    }
    updateDb((prev) => {
      const nextChats = prev.chats.filter(c => c.id !== id);
      const nextMessages = prev.messages.filter(m => m.chatId !== id);
      return { ...prev, chats: nextChats, messages: nextMessages };
    });
    // Set active chat to first remaining
    const remaining = db.chats.filter(c => c.id !== id);
    if (remaining.length > 0) {
      setActiveChatId(remaining[0].id);
    }
  };

  const handleSendMessage = async () => {
    if (!chatInput.trim() || !activeChatId) return;

    const userMessage: Message = {
      id: `msg_u_${Date.now()}`,
      chatId: activeChatId,
      sender: 'user',
      text: chatInput,
      timestamp: new Date().toISOString()
    };

    const currentInput = chatInput;
    setChatInput('');
    setIsTyping(true);

    // Update locally first
    updateDb((prev) => ({
      ...prev,
      messages: [...prev.messages, userMessage],
      chats: prev.chats.map(c => c.id === activeChatId ? { ...c, updatedAt: new Date().toISOString() } : c)
    }));

    // Generate conversational response from backend
    try {
      const activeHistory = db.messages.filter(m => m.chatId === activeChatId).slice(-10); // last 10 messages for context
      
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: currentInput,
          history: activeHistory,
          systemInstructions: db.preferences.customSystemInstructions
        })
      });

      const data = await res.json();
      
      const adaMessage: Message = {
        id: `msg_a_${Date.now()}`,
        chatId: activeChatId,
        sender: 'ada',
        text: data.text,
        timestamp: new Date().toISOString()
      };

      setIsTyping(false);
      updateDb((prev) => {
        // Prepare dynamic memory synthesis!
        // Future Integration preps: if a statement looks like a fact, we could store it as a memory
        let nextMemories = [...prev.memories];
        if (currentInput.toLowerCase().startsWith('remember that') || currentInput.toLowerCase().startsWith('my name is')) {
          const content = currentInput.replace(/remember that/i, '').trim();
          const newMem: Memory = {
            id: `mem_auto_${Date.now()}`,
            content: `User indicated: "${content}"`,
            importance: 4,
            category: 'user_profile',
            createdAt: new Date().toISOString(),
            decayRate: 0.9
          };
          nextMemories.push(newMem);
        }

        return {
          ...prev,
          messages: [...prev.messages, adaMessage],
          memories: nextMemories
        };
      });

      // Auto TTS if setting voice engine is fully enabled
      if (db.preferences.voiceEngineEnabled) {
        setTimeout(() => speakText(data.text, adaMessage.id), 200);
      }

    } catch (err) {
      console.error('Chat routing error:', err);
      setIsTyping(false);
    }
  };

  // ----------------------------------------------------
  // PROJECTS & TASK MANAGEMENT ACTIONS
  // ----------------------------------------------------
  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;

    const newProj: Project = {
      id: `proj_${Date.now()}`,
      name: newProjectName,
      description: newProjectDesc || 'No summary registered.',
      status: 'planning',
      progress: 0,
      createdAt: new Date().toISOString()
    };

    updateDb((prev) => ({
      ...prev,
      projects: [...prev.projects, newProj]
    }));

    setSelectedProjectId(newProj.id);
    setNewProjectName('');
    setNewProjectDesc('');
  };

  const handleDeleteProject = (id: string) => {
    if (confirm('Permanently purge this project and all affiliated checklists and notes?')) {
      updateDb((prev) => ({
        ...prev,
        projects: prev.projects.filter(p => p.id !== id),
        tasks: prev.tasks.filter(t => t.projectId !== id),
        notes: prev.notes.filter(n => n.projectId !== id)
      }));
      setSelectedProjectId('');
    }
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim() || !selectedProjectId) return;

    const newTask: Task = {
      id: `task_${Date.now()}`,
      projectId: selectedProjectId,
      title: newTaskTitle,
      isCompleted: false,
      priority: newTaskPriority
    };

    updateDb((prev) => {
      const nextTasks = [...prev.tasks, newTask];
      const projectTasks = nextTasks.filter(t => t.projectId === selectedProjectId);
      const completedCount = projectTasks.filter(t => t.isCompleted).length;
      const progress = projectTasks.length > 0 ? Math.round((completedCount / projectTasks.length) * 100) : 0;
      
      return {
        ...prev,
        tasks: nextTasks,
        projects: prev.projects.map(p => p.id === selectedProjectId ? { ...p, progress } : p)
      };
    });

    setNewTaskTitle('');
  };

  const handleToggleTask = (taskId: string) => {
    updateDb((prev) => {
      const nextTasks = prev.tasks.map(t => t.id === taskId ? { ...t, isCompleted: !t.isCompleted } : t);
      const projectTasks = nextTasks.filter(t => t.projectId === selectedProjectId);
      const completedCount = projectTasks.filter(t => t.isCompleted).length;
      const progress = projectTasks.length > 0 ? Math.round((completedCount / projectTasks.length) * 100) : 0;

      return {
        ...prev,
        tasks: nextTasks,
        projects: prev.projects.map(p => p.id === selectedProjectId ? { ...p, progress, status: progress === 100 ? 'completed' : 'active' } : p)
      };
    });
  };

  const handleDeleteTask = (taskId: string) => {
    updateDb((prev) => {
      const nextTasks = prev.tasks.filter(t => t.id !== taskId);
      const projectTasks = nextTasks.filter(t => t.projectId === selectedProjectId);
      const completedCount = projectTasks.filter(t => t.isCompleted).length;
      const progress = projectTasks.length > 0 ? Math.round((completedCount / projectTasks.length) * 100) : 0;

      return {
        ...prev,
        tasks: nextTasks,
        projects: prev.projects.map(p => p.id === selectedProjectId ? { ...p, progress } : p)
      };
    });
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteTitle.trim() || !newNoteContent.trim() || !selectedProjectId) return;

    const newNote: Note = {
      id: `note_${Date.now()}`,
      projectId: selectedProjectId,
      title: newNoteTitle,
      content: newNoteContent,
      updatedAt: new Date().toISOString()
    };

    updateDb((prev) => ({
      ...prev,
      notes: [...prev.notes, newNote]
    }));

    setNewNoteTitle('');
    setNewNoteContent('');
  };

  const handleDeleteNote = (noteId: string) => {
    updateDb((prev) => ({
      ...prev,
      notes: prev.notes.filter(n => n.id !== noteId)
    }));
  };

  // ----------------------------------------------------
  // LONG-TERM MEMORY ACTIONS
  // ----------------------------------------------------
  const handleAddMemory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMemoryText.trim()) return;

    const newMem: Memory = {
      id: `mem_user_${Date.now()}`,
      content: newMemoryText,
      importance: newMemoryImportance,
      category: newMemoryCategory,
      createdAt: new Date().toISOString(),
      decayRate: 0.8
    };

    updateDb((prev) => ({
      ...prev,
      memories: [newMem, ...prev.memories]
    }));

    setNewMemoryText('');
  };

  const handleDeleteMemory = (id: string) => {
    updateDb((prev) => ({
      ...prev,
      memories: prev.memories.filter(m => m.id !== id)
    }));
  };

  // ----------------------------------------------------
  // FILE SANDBOX ACTIONS
  // ----------------------------------------------------
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      readAndRegisterFile(file);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      readAndRegisterFile(e.target.files[0]);
    }
  };

  const readAndRegisterFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string || 'Binary Data (Encoded)';
      
      const appFile: AppFile = {
        id: `file_${Date.now()}`,
        name: file.name,
        size: file.size,
        type: file.type || 'text/plain',
        createdAt: new Date().toISOString(),
        content: text.substring(0, 5000) // keep first 5000 chars in database storage limits
      };

      updateDb((prev) => ({
        ...prev,
        files: [appFile, ...prev.files]
      }));
      setSelectedFileId(appFile.id);
    };

    if (file.type.startsWith('text/') || file.name.endsWith('.config') || file.name.endsWith('.csv') || file.name.endsWith('.json') || file.name.endsWith('.md')) {
      reader.readAsText(file);
    } else {
      reader.readAsDataURL(file); // fallback base64
    }
  };

  const handleTriggerOCRAnalysis = async (fileId: string) => {
    const targetFile = db.files.find(f => f.id === fileId);
    if (!targetFile) return;

    setIsAnalyzingFile(true);

    try {
      const response = await fetch('/api/ocr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fileName: targetFile.name,
          fileContent: targetFile.content
        })
      });

      const data = await response.json();
      
      updateDb((prev) => ({
        ...prev,
        files: prev.files.map(f => f.id === fileId ? { ...f, analysisResult: data.detectedText } : f)
      }));

    } catch (err) {
      console.error('OCR API trigger failed:', err);
    } finally {
      setIsAnalyzingFile(false);
    }
  };

  const handleDeleteFile = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    updateDb((prev) => ({
      ...prev,
      files: prev.files.filter(f => f.id !== id)
    }));
    if (selectedFileId === id) {
      setSelectedFileId('');
    }
  };

  // ----------------------------------------------------
  // DEEP RESEARCH ACTIONS
  // ----------------------------------------------------
  const handleTriggerDeepResearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!researchTopic.trim()) return;

    setIsResearching(true);
    setResearchSteps([
      { label: 'Initializing deep semantic nodes...', status: 'active' },
      { label: 'Scanning internet registries & sources...', status: 'pending' },
      { label: 'Decompressing structural facts...', status: 'pending' },
      { label: 'Compiling adaptive research blueprint...', status: 'pending' }
    ]);

    // Step-by-step animation
    const runStep = (stepIdx: number) => {
      return new Promise<void>((resolve) => {
        setTimeout(() => {
          setResearchSteps((prev) => 
            prev.map((step, idx) => {
              if (idx === stepIdx) return { ...step, status: 'completed' };
              if (idx === stepIdx + 1) return { ...step, status: 'active' };
              return step;
            })
          );
          resolve();
        }, 1200);
      });
    };

    await runStep(0);
    await runStep(1);
    await runStep(2);

    try {
      const res = await fetch('/api/research', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: researchTopic })
      });
      const data = await res.json();

      setResearchSteps((prev) => prev.map(s => ({ ...s, status: 'completed' })));
      
      updateDb((prev) => ({
        ...prev,
        researchResults: [data, ...prev.researchResults]
      }));
      
      setSelectedResearchId(data.id);
      setResearchTopic('');
    } catch (err) {
      console.error('Research failure:', err);
    } finally {
      setIsResearching(false);
    }
  };

  const handleDeleteResearch = (id: string) => {
    if (confirm('Delete this research report from local memory?')) {
      updateDb((prev) => ({
        ...prev,
        researchResults: prev.researchResults.filter(r => r.id !== id)
      }));
      setSelectedResearchId('');
    }
  };

  // ----------------------------------------------------
  // VOICE CONTROL ACTIONS
  // ----------------------------------------------------
  const handleToggleVoiceRecording = () => {
    if (isRecordingVoice) {
      // STOP recording
      if (speechRecognitionRef.current) {
        speechRecognitionRef.current.stop();
      }
      setIsRecordingVoice(false);
      
      // Save session
      if (voiceTranscript.trim() && voiceTranscript !== 'Listening...' && voiceTranscript !== 'Analyzing voice frequencies...') {
        const session: VoiceSession = {
          id: `voice_${Date.now()}`,
          title: `Voice capture: ${voiceTranscript.substring(0, 20)}...`,
          durationSeconds: voiceTimer,
          transcription: voiceTranscript,
          summary: `Captured via local webkitSpeechRecognition API.`,
          createdAt: new Date().toISOString()
        };

        updateDb((prev) => ({
          ...prev,
          voiceSessions: [session, ...prev.voiceSessions]
        }));
      }

      if (voiceTimerRef.current) {
        clearInterval(voiceTimerRef.current);
      }
      setVoiceTimer(0);
    } else {
      // START recording
      if (speechRecognitionRef.current) {
        setVoiceTranscript('Listening... Speak clearly.');
        speechRecognitionRef.current.start();
        setVoiceTimer(0);
        voiceTimerRef.current = setInterval(() => {
          setVoiceTimer(prev => prev + 1);
        }, 1000);
      } else {
        // Fallback for non-supported browsers
        alert('webkitSpeechRecognition is not supported natively in this browser client. Simulating offline typing audio input.');
        setIsRecordingVoice(true);
        setVoiceTranscript('Transcribing simulation: "Initialize all security protocols for Project CyberShield and flush DNS logs."');
        setTimeout(() => {
          setIsRecordingVoice(false);
          const session: VoiceSession = {
            id: `voice_mock_${Date.now()}`,
            title: 'Mocked Audio Input',
            durationSeconds: 12,
            transcription: 'Initialize all security protocols for Project CyberShield and flush DNS logs.',
            summary: 'Simulated high-contrast microphone audio input.',
            createdAt: new Date().toISOString()
          };
          updateDb((prev) => ({
            ...prev,
            voiceSessions: [session, ...prev.voiceSessions]
          }));
        }, 3000);
      }
    }
  };

  const handleDeleteVoiceSession = (id: string) => {
    updateDb((prev) => ({
      ...prev,
      voiceSessions: prev.voiceSessions.filter(v => v.id !== id)
    }));
  };

  // Helper to calculate total local storage byte footprint
  const calculateDbSize = () => {
    const raw = localStorage.getItem('ada_db_state');
    return raw ? (raw.length / 1024).toFixed(2) + ' KB' : '0 KB';
  };

  // Preloaded variables for Dashboard summary charts
  const activeProjectsCount = db.projects.filter(p => p.status === 'active').length;
  const pendingTasksCount = db.tasks.filter(t => !t.isCompleted).length;
  const finishedTasksCount = db.tasks.filter(t => t.isCompleted).length;
  const memoriesCount = db.memories.length;
  const filesCount = db.files.length;

  // Dynamic Real HUD metrics
  const memoriesCap = 50;
  const episodicRecallPercentage = Math.min(100, Math.round((memoriesCount / memoriesCap) * 100));
  const episodicRecallDetails = `${memoriesCount}/${memoriesCap} blocks`;

  const totalTasks = db.tasks.length;
  const completedTasks = db.tasks.filter(t => t.isCompleted).length;
  const checklistPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  const checklistDetails = `${completedTasks}/${totalTasks} tasks`;

  const totalFileBytes = db.files.reduce((sum, f) => sum + (f.size || 0), 0);
  const sandboxByteLimit = 1024 * 1024; // 1 MB limit
  const sandboxPercentage = Math.min(100, Math.round((totalFileBytes / sandboxByteLimit) * 100));
  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };
  const sandboxDetails = `${formatBytes(totalFileBytes)}/1 MB`;

  const totalVoiceSeconds = db.voiceSessions.reduce((acc, s) => acc + s.durationSeconds, 0);
  const voiceSessionsCount = db.voiceSessions.length;
  const voiceEngineMultiplier = db.preferences.voiceEngineEnabled ? 1 : 0.2;
  const coherencePercentage = Math.round((db.preferences.voicePitch / 2.0) * 50 + (db.preferences.voiceRate / 2.0) * 50 * voiceEngineMultiplier);
  const coherenceDetails = `${voiceSessionsCount} captures (${totalVoiceSeconds}s)`;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans transition-colors duration-300">
      
      {/* PLYMOUTH BOOT SPLASH SCREEN */}
      <AnimatePresence>
        {showBootScreen && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 bg-slate-950 flex flex-col justify-center items-center z-50 p-4 sm:p-6 select-none"
          >
            {/* Elegant glowing background radial effect */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.08)_0%,transparent_70%)] pointer-events-none" />
            
            {/* Decorative Grid Grid Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

            {/* The Main Plymount Panel */}
            <div className="w-full max-w-md bg-slate-900/60 border border-slate-800/80 backdrop-blur-xl rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-between shadow-2xl relative overflow-hidden ring-1 ring-slate-700/30">
              
              {/* Sci-Fi Corner Angles */}
              <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-cyan-500/50 rounded-tl-lg" />
              <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-cyan-500/50 rounded-tr-lg" />
              <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-cyan-500/50 rounded-bl-lg" />
              <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-cyan-500/50 rounded-br-lg" />
              
              {/* Header Titles */}
              <div className="text-center w-full mb-5">
                <div className="text-[10px] font-mono tracking-[0.25em] text-cyan-400 font-extrabold uppercase mb-1">
                  SYSTEM INITIALIZATION ENGINE
                </div>
                <h2 className="text-xl font-black tracking-tight text-white font-sans flex items-center justify-center gap-2">
                  <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse" />
                  <span>Astra Core Diagnostic</span>
                </h2>
                <p className="text-[9px] font-mono text-slate-500 mt-1">
                  PLYMOUTH BOOT PROTOCOL v3.2.1-sandbox
                </p>
              </div>

              {/* Glowing Interactive Concentric Radar Ring Scanner */}
              <div className="relative w-40 h-40 flex items-center justify-center my-4">
                {/* Outermost dotted spinning wheel */}
                <div className="absolute inset-0 rounded-full border border-dashed border-cyan-500/20 animate-spin [animation-duration:24s]" />
                
                {/* Middle fast reverse-direction spinning wheel */}
                <div className="absolute inset-2 rounded-full border-2 border-slate-950 border-t-indigo-500/80 border-b-indigo-500/80 animate-spin [animation-duration:3s] [animation-direction:reverse]" />
                
                {/* Innermost clean pulse scanner */}
                <div className="absolute inset-5 rounded-full border border-slate-800 bg-gradient-to-tr from-cyan-500/5 to-transparent animate-pulse" />

                {/* Percentage Display */}
                <div className="z-10 flex flex-col items-center justify-center text-center">
                  <span className="text-3xl font-black font-mono text-cyan-400 drop-shadow-[0_0_12px_rgba(34,211,238,0.5)]">
                    {bootProgress}%
                  </span>
                  <span className="text-[8px] font-mono tracking-widest text-slate-400 font-bold uppercase mt-1">
                    {bootProgress < 100 ? 'Calibrating' : 'Operational'}
                  </span>
                </div>
              </div>

              {/* Keep the Vibe custom glowing progress weight indicator */}
              <div className="w-full mt-4 space-y-1.5">
                <div className="flex justify-between items-center text-[9px] font-mono text-slate-500 font-bold">
                  <span>BOOT MATRIX BUFFER</span>
                  <span>{bootProgress}%</span>
                </div>
                <div className="w-full bg-slate-950 p-[2px] h-2.5 rounded-full border border-slate-800/80 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500 transition-all duration-150"
                    style={{ width: `${bootProgress}%` }}
                  />
                </div>
              </div>

              {/* Monospace System Telemetry log output terminal box */}
              <div className="w-full mt-5 bg-slate-950/90 border border-slate-800/60 rounded-xl p-3 h-32 overflow-y-auto font-mono text-[9px] leading-relaxed text-emerald-400/90 space-y-1 scrollbar-none flex flex-col">
                <div className="flex-1 flex flex-col-reverse justify-end">
                  <div className="flex flex-col">
                    {bootLogs.map((log, idx) => (
                      <div key={idx} className="truncate select-all text-left">
                        {log}
                      </div>
                    ))}
                    {bootProgress < 100 && (
                      <div className="text-[9px] text-cyan-400 animate-pulse flex items-center gap-1.5 mt-1">
                        <span>●</span>
                        <span className="font-bold">Parsing quantum telemetry nodes...</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="w-full mt-6">
                {bootDone ? (
                  <motion.button
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowBootScreen(false)}
                    className="w-full py-3 rounded-xl font-extrabold text-xs uppercase tracking-wider text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 border border-indigo-400/30 shadow-lg shadow-indigo-500/20 active:translate-y-px transition-all duration-300 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 text-white animate-spin [animation-duration:12s]" />
                    <span>Initiate Neural Link</span>
                  </motion.button>
                ) : (
                  <button
                    onClick={() => setShowBootScreen(false)}
                    className="w-full py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white bg-slate-900 hover:bg-slate-850 border border-slate-800/80 transition-all duration-300 cursor-pointer flex items-center justify-center"
                  >
                    <span>Bypass Diagnostics</span>
                  </button>
                )}
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HEADER HUD BAR */}
      <header className="bg-slate-900 border-b border-slate-800/80 px-4 py-3 flex items-center justify-between sticky top-0 z-30 shadow-lg backdrop-blur-md bg-opacity-95">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center shadow-md shadow-indigo-500/30 relative overflow-hidden">
              <Orbit className="w-6 h-6 text-cyan-200 animate-spin [animation-duration:10s] absolute" />
              <Star className="w-3.5 h-3.5 text-white fill-white absolute animate-pulse" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-slate-900 flex items-center justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <h1 className="text-base font-bold tracking-tight text-white">Astra</h1>
              <span className="text-[9px] bg-slate-800 text-cyan-400 font-mono px-1.5 py-0.5 rounded-md uppercase font-semibold">v3.2.1-sandbox</span>
            </div>
            <p className="text-[10px] text-slate-400 font-medium">Cognitive Space Companion</p>
          </div>
        </div>

        {/* TOP STATUS ROW */}
        <div className="flex items-center space-x-4">
          
          {/* AI CONNECTION STATUS BADGE */}
          <div className="hidden md:flex items-center space-x-2 bg-slate-950/80 border border-slate-800 px-3 py-1.5 rounded-lg">
            <Cpu className={`w-3.5 h-3.5 ${backendStatus.configured ? 'text-cyan-400' : 'text-amber-500 animate-pulse'}`} />
            <div className="text-left font-mono text-[9px]">
              <div className="text-slate-300 font-bold leading-none">{backendStatus.engineName}</div>
              <div className="text-slate-500 text-[8px] leading-tight mt-0.5 truncate max-w-[150px]">
                {backendStatus.configured ? 'Gemini 2.5 API Operational' : 'Offline Heuristics Active'}
              </div>
            </div>
          </div>

          {/* SIMULATOR SKIN TOGGLE */}
          <button
            onClick={() => setIsMobileFrame(!isMobileFrame)}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all text-xs flex items-center gap-1 cursor-pointer"
            title="Toggle Adaptive Mobile Screen Frame"
          >
            {isMobileFrame ? (
              <>
                <Maximize2 className="w-4 h-4" />
                <span className="hidden sm:inline font-medium">Full View</span>
              </>
            ) : (
              <>
                <Minimize2 className="w-4 h-4" />
                <span className="hidden sm:inline font-medium">Mobile View</span>
              </>
            )}
          </button>

          {/* MASTER RESET */}
          <button
            onClick={handleResetDB}
            className="p-2 rounded-lg bg-slate-800/80 hover:bg-red-950/30 hover:border-red-500/20 border border-transparent text-slate-400 hover:text-red-400 transition-all cursor-pointer"
            title="Wipe Local Data & Re-seed"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          {/* THEME TOGGLER */}
          <button
            onClick={handleToggleTheme}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all cursor-pointer"
          >
            {db.preferences.theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-400" />}
          </button>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <div className="flex-1 flex justify-center items-stretch py-4 px-2 sm:px-4 bg-slate-950">
        
        {/* VIEWPORT BODY (Supports beautiful Material Mobile skin frame or fluid responsive full-screen) */}
        <div className={`w-full transition-all duration-500 flex flex-col ${
          isMobileFrame 
            ? 'max-w-[420px] h-[820px] border-[12px] border-slate-900 rounded-[42px] overflow-hidden shadow-2xl relative bg-slate-950 flex flex-col self-center ring-4 ring-slate-800/40' 
            : 'max-w-7xl h-auto rounded-none border-none bg-slate-950 flex flex-col md:flex-row gap-4 py-2'
        }`}>
          
          {/* MOBILE PHONE MOCKUP SHELL ACCESSORIES */}
          {isMobileFrame && (
            <>
              {/* TOP SPEAKER & FRONT CAMERA NOTCH */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-6 bg-slate-900 rounded-b-2xl z-40 flex justify-center items-start pt-0.5 shadow-sm">
                <div className="w-16 h-1 bg-slate-800 rounded-full mb-1"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-slate-950 border border-slate-800 ml-2"></div>
              </div>

              {/* SIMULATED STATUS BAR (Time, Carrier, Wifi, Battery) */}
              <div className="bg-slate-900 px-6 pt-7 pb-2 flex justify-between items-center text-[10px] font-mono text-slate-400 font-bold select-none border-b border-slate-800/40 z-30">
                <div className="flex items-center gap-1">
                  <span>Astra Mobile</span>
                  <Radio className="w-3 h-3 text-cyan-400 animate-pulse" />
                </div>
                <div className="text-center font-bold font-sans text-[11px] text-white">
                  {currentTime}
                </div>
                <div className="flex items-center space-x-1.5">
                  <Wifi className="w-3.5 h-3.5 text-cyan-400" />
                  <Battery className="w-4 h-4 text-emerald-400" />
                  <span>{batteryLevel}%</span>
                </div>
              </div>
            </>
          )}

          {/* SIDEBAR NAVIGATION (For Desktop Full Mode) */}
          {!isMobileFrame && (
            <aside className="w-full md:w-64 bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 flex flex-col justify-between backdrop-blur-md">
              <div className="space-y-6">
                <div className="p-2 border-b border-slate-800/60">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-widest block mb-2">Workspace Hub</span>
                  <div className="flex items-center gap-2 p-1 bg-slate-950/60 rounded-xl border border-slate-800/40">
                    <Database className="w-4 h-4 text-cyan-400" />
                    <div className="font-mono text-[10px]">
                      <div className="text-slate-300 font-semibold">Indexed Volume</div>
                      <div className="text-slate-500">{calculateDbSize()} allocated</div>
                    </div>
                  </div>
                </div>

                <nav className="space-y-1" id="desktop-nav-menu">
                  <SidebarBtn active={activeTab === 'dashboard'} icon={<LayoutDashboard className="w-4 h-4" />} label="Dashboard HUD" onClick={() => setActiveTab('dashboard')} />
                  <SidebarBtn active={activeTab === 'chat'} icon={<MessageSquare className="w-4 h-4" />} label="Conversational Chat" onClick={() => setActiveTab('chat')} badge={db.chats.length} />
                  <SidebarBtn active={activeTab === 'projects'} icon={<FolderGit2 className="w-4 h-4" />} label="Projects & Checklist" onClick={() => setActiveTab('projects')} />
                  <SidebarBtn active={activeTab === 'memory'} icon={<Brain className="w-4 h-4" />} label="Episodic Memory" onClick={() => setActiveTab('memory')} badge={memoriesCount} />
                  <SidebarBtn active={activeTab === 'files'} icon={<FileText className="w-4 h-4" />} label="Secure Sandbox Files" onClick={() => setActiveTab('files')} badge={filesCount} />
                  <SidebarBtn active={activeTab === 'research'} icon={<Globe className="w-4 h-4" />} label="Deep Research Node" onClick={() => setActiveTab('research')} />
                  <SidebarBtn active={activeTab === 'voice'} icon={<Mic className="w-4 h-4" />} label="Audio & Synthesis" onClick={() => setActiveTab('voice')} />
                  <SidebarBtn active={activeTab === 'settings'} icon={<Settings className="w-4 h-4" />} label="Astra Settings" onClick={() => setActiveTab('settings')} />
                </nav>
              </div>

              <div className="p-3 bg-slate-950/40 border border-slate-800/40 rounded-xl">
                <div className="text-[10px] text-slate-400 flex items-center justify-between font-mono">
                  <span>Privacy Shield</span>
                  <Lock className="w-3 h-3 text-emerald-400" />
                </div>
                <div className="text-[9px] text-slate-500 font-mono mt-1 leading-tight">
                  All transaction vectors and weights are compiled offline on localized storage.
                </div>
              </div>
            </aside>
          )}

          {/* RENDERED ACTIVE CONTENT PANEL */}
          <main className={`flex-1 flex flex-col bg-slate-900/40 border border-slate-800/50 overflow-hidden relative ${
            isMobileFrame 
              ? 'h-full border-t-0' 
              : 'rounded-2xl backdrop-blur-md p-4 md:p-6'
          }`}>

            {/* TAB CONTENT: 1. DASHBOARD */}
            {activeTab === 'dashboard' && (
              <div className="flex-1 flex flex-col overflow-y-auto space-y-4 p-4 scrollbar-thin">
                
                {/* WELCOME BANNER */}
                <div className="bg-gradient-to-r from-slate-900 via-indigo-950/20 to-slate-900 border border-slate-800/80 rounded-2xl p-4 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-3 opacity-10">
                    <Sparkles className="w-24 h-24 text-indigo-400" />
                  </div>
                  <h2 className="text-base font-bold text-white flex items-center gap-1.5">
                    Welcome Back, Sandbox Operator <span className="animate-pulse">👋</span>
                  </h2>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed max-w-[280px]">
                    I am Astra, synchronizing local database buffers. All features are fully active on your complimentary plan.
                  </p>
                </div>

                {/* API NOTIFICATION BAR */}
                <div className={`p-3 rounded-xl border flex items-start gap-2.5 ${
                  backendStatus.configured 
                    ? 'bg-cyan-950/20 border-cyan-500/20 text-cyan-300' 
                    : 'bg-amber-950/20 border-amber-500/10 text-amber-300'
                }`}>
                  <Cpu className="w-4 h-4 mt-0.5 shrink-0" />
                  <div className="text-[11px] leading-relaxed">
                    <span className="font-bold">{backendStatus.configured ? 'Google Gemini Connected:' : 'Sandbox Mode Preset:'}</span>{' '}
                    {backendStatus.message}
                  </div>
                </div>

                {/* STATS BENTO GRID */}
                <div className="grid grid-cols-2 gap-3">
                  <DashboardStatCard
                    icon={<MessageSquare className="text-indigo-400" />}
                    title="Active Chats"
                    value={db.chats.length}
                    sub="System logs"
                    onClick={() => setActiveTab('chat')}
                  />
                  <DashboardStatCard
                    icon={<FolderGit2 className="text-emerald-400" />}
                    title="Projects"
                    value={db.projects.length}
                    sub={`${activeProjectsCount} working`}
                    onClick={() => setActiveTab('projects')}
                  />
                  <DashboardStatCard
                    icon={<Brain className="text-pink-400" />}
                    title="Local Facts"
                    value={memoriesCount}
                    sub="Episodic stores"
                    onClick={() => setActiveTab('memory')}
                  />
                  <DashboardStatCard
                    icon={<FileText className="text-amber-400" />}
                    title="Files Stored"
                    value={filesCount}
                    sub="OCR Sandboxes"
                    onClick={() => setActiveTab('files')}
                  />
                </div>

                {/* INTEGRITY / METRICS CHART (Simple custom HTML/SVG representation that works beautiful and fast!) */}
                <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-4 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-slate-300 uppercase tracking-wide">Allocated Memory Weights</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setShowBootScreen(true)}
                        className="px-2 py-0.5 rounded-lg bg-slate-800/80 hover:bg-slate-800 border border-slate-700/40 hover:border-cyan-500/30 text-[9px] font-mono font-bold text-cyan-400 hover:text-cyan-300 transition-all flex items-center gap-1 cursor-pointer"
                        title="Re-run diagnostics plymouth loader"
                      >
                        <RefreshCw className="w-2.5 h-2.5" />
                        <span>Diagnostics</span>
                      </button>
                      <Activity className="w-3.5 h-3.5 text-cyan-400" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <DashboardBar name="Episodic Recall" percentage={episodicRecallPercentage} color="bg-indigo-500" details={episodicRecallDetails} />
                    <DashboardBar name="Checklist Progress" percentage={checklistPercentage} color="bg-emerald-500" details={checklistDetails} />
                    <DashboardBar name="Uploaded Sandbox weight" percentage={sandboxPercentage} color="bg-amber-500" details={sandboxDetails} />
                    <DashboardBar name="Synthesizer Coherence" percentage={coherencePercentage} color="bg-rose-500" details={coherenceDetails} />
                  </div>
                </div>

                {/* QUICK SYSTEM SHORTCUTS */}
                <div>
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Primary Directives</h3>
                  <div className="space-y-2">
                    <button
                      id="launch_brainstorm_btn"
                      onClick={() => {
                        handleStartNewChat();
                        setActiveTab('chat');
                      }}
                      className="w-full bg-slate-900 border border-slate-800 hover:bg-slate-800 px-3 py-2 rounded-xl flex items-center justify-between transition text-xs font-medium cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <MessageSquare className="w-4 h-4 text-indigo-400" />
                        <span>Brainstorm with Astra</span>
                      </span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                    </button>
                    <button
                      id="launch_deep_research_btn"
                      onClick={() => setActiveTab('research')}
                      className="w-full bg-slate-900 border border-slate-800 hover:bg-slate-800 px-3 py-2 rounded-xl flex items-center justify-between transition text-xs font-medium cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <Globe className="w-4 h-4 text-cyan-400" />
                        <span>Run AI Deep Research</span>
                      </span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                    </button>
                    <button
                      id="launch_voice_btn"
                      onClick={() => setActiveTab('voice')}
                      className="w-full bg-slate-900 border border-slate-800 hover:bg-slate-800 px-3 py-2 rounded-xl flex items-center justify-between transition text-xs font-medium cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <Mic className="w-4 h-4 text-rose-400" />
                        <span>Configure Speech Core</span>
                      </span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT: 2. CHAT */}
            {activeTab === 'chat' && (
              <div className="flex-1 flex flex-col overflow-hidden">
                
                {/* CHATS SUB-HEADER BAR */}
                <div className="bg-slate-900/80 px-4 py-2 border-b border-slate-800/80 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <MessageSquare className="w-4 h-4 text-indigo-400" />
                    <span className="text-xs font-bold text-slate-200">Active Threads</span>
                  </div>
                  <button
                    onClick={handleStartNewChat}
                    className="flex items-center gap-1 bg-indigo-600/20 border border-indigo-500/20 text-indigo-400 hover:bg-indigo-600/30 font-medium text-[10px] py-1 px-2.5 rounded-lg transition-all cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                    <span>New Thread</span>
                  </button>
                </div>

                {/* THREAD CHOSEN WRAPPER */}
                <div className="flex-1 flex overflow-hidden">
                  
                  {/* CHATS SIDEBAR BAR (Only on desktop, minimized in mobile frame) */}
                  {!isMobileFrame && (
                    <div className="w-56 bg-slate-950/60 border-r border-slate-800/60 overflow-y-auto flex flex-col p-2 space-y-1">
                      {db.chats.map((ch) => (
                        <div
                          key={ch.id}
                          onClick={() => setActiveChatId(ch.id)}
                          className={`group p-2 rounded-xl text-left transition cursor-pointer flex items-center justify-between ${
                            activeChatId === ch.id 
                              ? 'bg-indigo-950/30 border border-indigo-500/20 text-indigo-300 font-medium' 
                              : 'hover:bg-slate-900/60 border border-transparent text-slate-400'
                          }`}
                        >
                          <div className="truncate text-xs flex-1 pr-1">
                            {ch.title}
                          </div>
                          <button
                            onClick={(e) => handleDeleteChat(ch.id, e)}
                            className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-400 rounded transition"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* ACTIVE CONVERSATION COMPONENT */}
                  <div className="flex-1 flex flex-col overflow-hidden bg-slate-950/30">
                    
                    {/* MOBILE ACTIVE THREAD PICKER HEADER (Visible on mobile) */}
                    {isMobileFrame && (
                      <div className="p-2 bg-slate-900/40 border-b border-slate-800/40 flex items-center justify-between px-3 select-none">
                        <select
                          value={activeChatId}
                          onChange={(e) => setActiveChatId(e.target.value)}
                          className="bg-slate-900 border border-slate-800 rounded-lg text-[11px] text-slate-300 py-1 px-2 focus:ring-1 focus:ring-indigo-500 outline-none"
                        >
                          {db.chats.map(c => (
                            <option key={c.id} value={c.id}>{c.title}</option>
                          ))}
                        </select>
                        <span className="text-[10px] text-slate-500 font-mono">
                          {db.messages.filter(m => m.chatId === activeChatId).length} msgs
                        </span>
                      </div>
                    )}

                    {/* MESSAGE BUBBLES LIST */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-3.5 scrollbar-thin flex flex-col">
                      {db.messages.filter(m => m.chatId === activeChatId).length === 0 ? (
                        <div className="flex-1 flex flex-col justify-center items-center text-center p-6 space-y-3">
                          <Brain className="w-8 h-8 text-indigo-500 animate-pulse" />
                          <div>
                            <h4 className="text-xs font-bold text-slate-300">Sandbox Conversational Vector Empty</h4>
                            <p className="text-[10px] text-slate-500 max-w-[240px] mt-1">
                              Initiate communication with A.D.A. Type anything below to synthesize response loops.
                            </p>
                          </div>
                        </div>
                      ) : (
                        db.messages.filter(m => m.chatId === activeChatId).map((msg) => (
                          <div
                            key={msg.id}
                            className={`flex flex-col max-w-[85%] ${
                              msg.sender === 'user' ? 'self-end items-end' : 'self-start items-start'
                            }`}
                          >
                            {/* BUBBLE HEADER METADATA */}
                            <div className="flex items-center space-x-1 mb-1 text-[9px] text-slate-500 font-mono">
                              <span>{msg.sender === 'user' ? 'Operator' : 'ADA Core'}</span>
                              <span>•</span>
                              <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                            </div>

                            {/* BUBBLE CARD BODY */}
                            <div className={`p-3 rounded-2xl text-xs relative group ${
                              msg.sender === 'user'
                                ? 'bg-indigo-600 text-white rounded-tr-none shadow-md shadow-indigo-600/10'
                                : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none'
                            }`}>
                              <p className="whitespace-pre-line leading-relaxed select-text">{msg.text}</p>
                              
                              {/* AUDIO SYNTH SPEAK TOGGLE (Only for ADA messages) */}
                              {msg.sender === 'ada' && (
                                <button
                                  onClick={() => speakText(msg.text, msg.id)}
                                  className={`absolute -right-7 top-1/2 -translate-y-1/2 p-1.5 rounded-lg transition-all border ${
                                    speakingMessageId === msg.id 
                                      ? 'bg-rose-500/20 border-rose-500/20 text-rose-400' 
                                      : 'bg-slate-900 border-slate-800 hover:bg-slate-800 text-slate-400 hover:text-slate-200'
                                  }`}
                                  title="Listen via Speech Core Synthesizer"
                                >
                                  {speakingMessageId === msg.id ? (
                                    <VolumeX className="w-3 h-3 animate-pulse" />
                                  ) : (
                                    <Volume2 className="w-3 h-3" />
                                  )}
                                </button>
                              )}
                            </div>
                          </div>
                        ))
                      )}

                      {/* TYPING LOADER */}
                      {isTyping && (
                        <div className="self-start flex flex-col max-w-[80%]">
                          <div className="flex items-center space-x-1 mb-1 text-[9px] text-slate-500 font-mono">
                            <span>ADA Core</span>
                            <span>•</span>
                            <span>Thinking...</span>
                          </div>
                          <div className="p-3 bg-slate-900 border border-slate-800 rounded-2xl rounded-tl-none">
                            <div className="flex space-x-1.5 py-1 px-2">
                              <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                              <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                              <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* INPUT CONTROL DOCK */}
                    <div className="p-3 bg-slate-900 border-t border-slate-800/80 flex items-center gap-2">
                      <input
                        type="text"
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                        placeholder={isTyping ? 'Generating AI response...' : 'Message A.D.A...'}
                        disabled={isTyping || !activeChatId}
                        className="flex-1 bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-3.5 py-2 text-xs text-white outline-none placeholder-slate-500 disabled:opacity-50"
                      />
                      <button
                        onClick={handleSendMessage}
                        disabled={!chatInput.trim() || isTyping || !activeChatId}
                        className="bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 disabled:opacity-50 text-white p-2.5 rounded-xl transition-all shadow-lg cursor-pointer"
                      >
                        <Send className="w-4 h-4 fill-current" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT: 3. PROJECTS & CHECKLISTS */}
            {activeTab === 'projects' && (
              <div className="flex-1 flex flex-col overflow-hidden">
                
                {/* SUB HEADER */}
                <div className="bg-slate-900/80 px-4 py-2 border-b border-slate-800/80 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <FolderGit2 className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-bold text-slate-200">System Registries</span>
                  </div>
                </div>

                <div className="flex-1 flex overflow-hidden">
                  
                  {/* PROJECT DIRECTORY LIST (Shown in left column if full screen, or selectors in mobile) */}
                  {(!isMobileFrame || !selectedProjectId) && (
                    <div className="w-full md:w-56 bg-slate-950/60 md:border-r border-slate-800/60 overflow-y-auto flex flex-col p-3 space-y-4">
                      
                      {/* ADD NEW PROJECT FORM */}
                      <form onSubmit={handleAddProject} className="p-2 bg-slate-900 border border-slate-800 rounded-xl space-y-2">
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Add Registry Block</span>
                        <input
                          type="text"
                          value={newProjectName}
                          onChange={(e) => setNewProjectName(e.target.value)}
                          placeholder="Project name..."
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-1.5 text-[11px] outline-none text-white focus:border-emerald-500"
                        />
                        <input
                          type="text"
                          value={newProjectDesc}
                          onChange={(e) => setNewProjectDesc(e.target.value)}
                          placeholder="Short description..."
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-1.5 text-[11px] outline-none text-white focus:border-emerald-500"
                        />
                        <button
                          type="submit"
                          className="w-full bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-bold py-1.5 rounded-lg transition"
                        >
                          Register Project
                        </button>
                      </form>

                      {/* DIRECTORY */}
                      <div className="space-y-1.5">
                        <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block pl-1">Registries</span>
                        {db.projects.length === 0 ? (
                          <div className="text-center py-4 text-[10px] text-slate-600">No active registries.</div>
                        ) : (
                          db.projects.map((proj) => (
                            <div
                              key={proj.id}
                              onClick={() => setSelectedProjectId(proj.id)}
                              className={`p-2.5 rounded-xl text-left cursor-pointer transition relative group ${
                                selectedProjectId === proj.id 
                                  ? 'bg-emerald-950/20 border border-emerald-500/20 text-emerald-300' 
                                  : 'hover:bg-slate-900/60 border border-transparent text-slate-400'
                              }`}
                            >
                              <div className="text-xs font-bold truncate pr-3">{proj.name}</div>
                              <div className="text-[9px] text-slate-500 truncate mt-0.5">{proj.description}</div>
                              
                              {/* Progress bar */}
                              <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden mt-1.5">
                                <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${proj.progress}%` }} />
                              </div>

                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteProject(proj.id);
                                }}
                                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 text-slate-500 hover:text-red-400 p-0.5 rounded transition"
                              >
                                <Trash2 className="w-2.5 h-2.5" />
                              </button>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  )}

                  {/* ACTIVE PROJECT TASKS / NOTES VIEW */}
                  {selectedProjectId && (
                    <div className="flex-1 flex flex-col overflow-y-auto p-4 space-y-4">
                      
                      {/* Back button for mobile view */}
                      {isMobileFrame && (
                        <button
                          onClick={() => setSelectedProjectId('')}
                          className="self-start text-[10px] font-bold bg-slate-900 border border-slate-800 text-slate-400 hover:text-white px-2 py-1 rounded-lg transition"
                        >
                          ← Back to Directory
                        </button>
                      )}

                      {/* PROJECT HEADER CARD */}
                      {db.projects.find(p => p.id === selectedProjectId) && (() => {
                        const project = db.projects.find(p => p.id === selectedProjectId)!;
                        return (
                          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-4">
                            <div className="flex items-center justify-between">
                              <div>
                                <span className="text-[10px] bg-emerald-950 text-emerald-400 px-1.5 py-0.5 rounded-md font-mono font-bold uppercase">
                                  {project.status}
                                </span>
                                <h3 className="text-sm font-bold text-white mt-1.5">{project.name}</h3>
                              </div>
                              <div className="text-right">
                                <span className="text-lg font-bold text-emerald-400 font-mono">{project.progress}%</span>
                                <span className="text-[9px] text-slate-500 block">Coherence</span>
                              </div>
                            </div>
                            <p className="text-xs text-slate-400 mt-2 leading-relaxed">{project.description}</p>
                          </div>
                        );
                      })()}

                      {/* TASK LIST WRAPPER */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        
                        {/* TASK CHECKLIST SECTION */}
                        <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 space-y-3">
                          <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider block border-b border-slate-800/60 pb-1.5">
                            Checklist Vector
                          </span>

                          {/* Quick Task addition */}
                          <form onSubmit={handleAddTask} className="flex gap-2">
                            <input
                              type="text"
                              value={newTaskTitle}
                              onChange={(e) => setNewTaskTitle(e.target.value)}
                              placeholder="New task title..."
                              className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-[11px] text-white outline-none focus:border-emerald-500"
                            />
                            <select
                              value={newTaskPriority}
                              onChange={(e) => setNewTaskPriority(e.target.value as any)}
                              className="bg-slate-950 border border-slate-800 rounded-lg text-[11px] text-slate-400 px-2 outline-none"
                            >
                              <option value="low">Low</option>
                              <option value="medium">Med</option>
                              <option value="high">High</option>
                            </select>
                            <button type="submit" className="bg-emerald-600 hover:bg-emerald-500 text-white p-1.5 rounded-lg">
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </form>

                          {/* Task rows */}
                          <div className="space-y-1.5 max-h-[180px] overflow-y-auto pr-1">
                            {db.tasks.filter(t => t.projectId === selectedProjectId).length === 0 ? (
                              <div className="text-center py-4 text-[10px] text-slate-600">No checklists registered.</div>
                            ) : (
                              db.tasks.filter(t => t.projectId === selectedProjectId).map((task) => (
                                <div
                                  key={task.id}
                                  className="flex items-center justify-between p-2 rounded-xl bg-slate-950/60 border border-slate-800/40 text-[11px] group"
                                >
                                  <div className="flex items-center space-x-2 flex-1 pr-2 cursor-pointer" onClick={() => handleToggleTask(task.id)}>
                                    {task.isCompleted ? (
                                      <CheckSquare className="w-4 h-4 text-emerald-500 shrink-0" />
                                    ) : (
                                      <Square className="w-4 h-4 text-slate-600 shrink-0" />
                                    )}
                                    <span className={`text-slate-200 line-clamp-1 ${task.isCompleted ? 'line-through text-slate-500' : ''}`}>
                                      {task.title}
                                    </span>
                                  </div>
                                  <div className="flex items-center space-x-1.5">
                                    <span className={`text-[8px] font-mono px-1 py-0.5 rounded font-bold uppercase ${
                                      task.priority === 'high' ? 'bg-red-950/30 text-red-400' :
                                      task.priority === 'medium' ? 'bg-amber-950/30 text-amber-400' :
                                      'bg-slate-800 text-slate-400'
                                    }`}>
                                      {task.priority}
                                    </span>
                                    <button
                                      onClick={() => handleDeleteTask(task.id)}
                                      className="text-slate-600 hover:text-red-400 p-0.5 rounded transition opacity-0 group-hover:opacity-100"
                                    >
                                      <Trash2 className="w-3 h-3" />
                                    </button>
                                  </div>
                                </div>
                              ))
                            )}
                          </div>
                        </div>

                        {/* PROJECT NOTES / FORMULAS SECTION */}
                        <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 space-y-3">
                          <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider block border-b border-slate-800/60 pb-1.5">
                            Technical Formula / Notes
                          </span>

                          <form onSubmit={handleAddNote} className="space-y-1.5">
                            <input
                              type="text"
                              value={newNoteTitle}
                              onChange={(e) => setNewNoteTitle(e.target.value)}
                              placeholder="Formula/Note Title..."
                              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2 py-1.5 text-[11px] text-white outline-none focus:border-emerald-500"
                            />
                            <textarea
                              value={newNoteContent}
                              onChange={(e) => setNewNoteContent(e.target.value)}
                              placeholder="Formulas, markdown, logs..."
                              rows={2}
                              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2 py-1 text-[11px] text-white outline-none focus:border-emerald-500 resize-none"
                            />
                            <button
                              type="submit"
                              className="w-full bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/20 text-emerald-400 text-[10px] py-1 rounded-lg font-bold"
                            >
                              Register Formula Notes
                            </button>
                          </form>

                          {/* Notes lists */}
                          <div className="space-y-2 max-h-[140px] overflow-y-auto pr-1">
                            {db.notes.filter(n => n.projectId === selectedProjectId).length === 0 ? (
                              <div className="text-center py-4 text-[10px] text-slate-600">No formula notes stored.</div>
                            ) : (
                              db.notes.filter(n => n.projectId === selectedProjectId).map((note) => (
                                <div key={note.id} className="p-2 rounded-xl bg-slate-950/60 border border-slate-800/40 relative group text-[11px]">
                                  <h4 className="font-bold text-slate-200">{note.title}</h4>
                                  <p className="text-slate-400 mt-1 whitespace-pre-wrap leading-relaxed">{note.content}</p>
                                  <button
                                    onClick={() => handleDeleteNote(note.id)}
                                    className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 text-slate-600 hover:text-red-400 transition"
                                  >
                                    <Trash2 className="w-3 h-3" />
                                  </button>
                                </div>
                              ))
                            )}
                          </div>
                        </div>

                      </div>

                    </div>
                  )}

                </div>
              </div>
            )}

            {/* TAB CONTENT: 4. MEMORIES (Episodic Facts) */}
            {activeTab === 'memory' && (
              <div className="flex-1 flex flex-col overflow-y-auto p-4 space-y-4 scrollbar-thin">
                
                {/* MEMORY HEADER BAR */}
                <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-10 h-10 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center">
                      <Brain className="w-5 h-5 text-pink-400 animate-pulse" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">Long-Term Volatile Memory</h3>
                      <p className="text-[10px] text-slate-400 mt-0.5">Privacy-first episodic fact registers stored in indexed local keys.</p>
                    </div>
                  </div>
                  <div className="text-xs bg-pink-950/30 border border-pink-500/20 text-pink-400 px-3 py-1 rounded-lg self-start md:self-center font-mono">
                    {memoriesCount} episodic memory coordinates
                  </div>
                </div>

                {/* MEMORY MANAGEMENT ROW */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  
                  {/* INJECT DIRECT MEMORY FORM */}
                  <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 space-y-3">
                    <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider block border-b border-slate-800/60 pb-1.5">
                      Inject Episodic Fact
                    </span>

                    <form onSubmit={handleAddMemory} className="space-y-2">
                      <div>
                        <label className="text-[9px] text-slate-400 block mb-1 font-mono uppercase">Deciphered Statement</label>
                        <textarea
                          value={newMemoryText}
                          onChange={(e) => setNewMemoryText(e.target.value)}
                          placeholder="e.g. User works on aero-propulsions and prefers rust code structures..."
                          rows={3}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-[11px] text-white outline-none focus:border-pink-500 resize-none"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-[9px] text-slate-400 block mb-1 font-mono uppercase">Category</label>
                          <select
                            value={newMemoryCategory}
                            onChange={(e) => setNewMemoryCategory(e.target.value as any)}
                            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-1.5 text-[11px] text-slate-400 outline-none"
                          >
                            <option value="user_profile">User Profile</option>
                            <option value="preference">Preference</option>
                            <option value="context">Context</option>
                            <option value="historical_fact">History Fact</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-[9px] text-slate-400 block mb-1 font-mono uppercase">Importance</label>
                          <select
                            value={newMemoryImportance}
                            onChange={(e) => setNewMemoryImportance(Number(e.target.value))}
                            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-1.5 text-[11px] text-slate-400 outline-none"
                          >
                            <option value="5">5 (Critical)</option>
                            <option value="4">4 (High)</option>
                            <option value="3">3 (Medium)</option>
                            <option value="2">2 (Low)</option>
                          </select>
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-pink-600 hover:bg-pink-500 text-white font-bold text-[11px] py-2 rounded-xl transition"
                      >
                        Commit Memory
                      </button>
                    </form>
                  </div>

                  {/* ACTIVE RECALL FACT DIRECTORY */}
                  <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 md:col-span-2 space-y-3">
                    
                    {/* Search & filters */}
                    <div className="flex flex-col sm:flex-row gap-2">
                      <div className="flex-1 relative">
                        <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                        <input
                          type="text"
                          value={memorySearch}
                          onChange={(e) => setMemorySearch(e.target.value)}
                          placeholder="Query memories offline..."
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-1.5 text-[11px] text-white outline-none focus:border-pink-500"
                        />
                      </div>
                      <div className="flex gap-1 overflow-x-auto">
                        {['all', 'user_profile', 'preference', 'context', 'historical_fact'].map((cat) => (
                          <button
                            key={cat}
                            onClick={() => setActiveMemoryFilter(cat)}
                            className={`px-2.5 py-1.5 rounded-lg text-[9px] font-mono uppercase shrink-0 font-bold ${
                              activeMemoryFilter === cat
                                ? 'bg-pink-950/40 border border-pink-500/30 text-pink-400'
                                : 'bg-slate-950/60 border border-slate-800/40 text-slate-400 hover:text-white'
                            }`}
                          >
                            {cat === 'all' ? 'All' : cat.replace('_', ' ')}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Memories list */}
                    <div className="space-y-2 max-h-[250px] overflow-y-auto pr-1">
                      {db.memories
                        .filter(m => activeMemoryFilter === 'all' || m.category === activeMemoryFilter)
                        .filter(m => m.content.toLowerCase().includes(memorySearch.toLowerCase())).length === 0 ? (
                        <div className="text-center py-8 text-[11px] text-slate-600">No corresponding episodic fact weights found.</div>
                      ) : (
                        db.memories
                          .filter(m => activeMemoryFilter === 'all' || m.category === activeMemoryFilter)
                          .filter(m => m.content.toLowerCase().includes(memorySearch.toLowerCase()))
                          .map((mem) => (
                            <div
                              key={mem.id}
                              className="p-3 bg-slate-950/60 border border-slate-800/40 rounded-xl flex items-start justify-between group text-[11px]"
                            >
                              <div className="space-y-1 pr-2">
                                <p className="text-slate-200 leading-relaxed font-sans">{mem.content}</p>
                                <div className="flex items-center gap-2 text-[9px] font-mono text-slate-500">
                                  <span className="uppercase text-pink-400 font-bold px-1 py-0.2 bg-pink-950/10 rounded">
                                    {mem.category.replace('_', ' ')}
                                  </span>
                                  <span>Importance: {mem.importance}/5</span>
                                  <span>Decay: {mem.decayRate}x</span>
                                </div>
                              </div>
                              <button
                                onClick={() => handleDeleteMemory(mem.id)}
                                className="opacity-0 group-hover:opacity-100 p-1 text-slate-500 hover:text-red-400 rounded transition shrink-0"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))
                      )}
                    </div>
                  </div>

                </div>

              </div>
            )}

            {/* TAB CONTENT: 5. FILES SANDBOX */}
            {activeTab === 'files' && (
              <div className="flex-1 flex flex-col overflow-y-auto p-4 space-y-4 scrollbar-thin">
                
                {/* COMPACT COMPONENT HEADER */}
                <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-amber-400" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">Secure Sandbox Files</h3>
                      <p className="text-[10px] text-slate-400 mt-0.5">Drag-and-drop file analyzer. Run simulated client-side OCR extraction.</p>
                    </div>
                  </div>
                  <div className="text-xs text-amber-400 font-mono self-start sm:self-center font-bold uppercase">
                    Offline Shield Capable
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  
                  {/* UPLOADER PANEL */}
                  <div className="space-y-4">
                    
                    {/* DROP ZONE CONTAINER */}
                    <div
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      className={`border-2 border-dashed rounded-2xl p-5 text-center transition-all ${
                        dragActive 
                          ? 'border-amber-500 bg-amber-950/10 text-amber-300' 
                          : 'border-slate-800 bg-slate-950/40 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex flex-col items-center space-y-2">
                        <FilePlus className="w-8 h-8 text-amber-400" />
                        <div className="text-[11px] leading-relaxed">
                          <span className="font-bold text-slate-300">Drag & Drop files</span> or click to upload
                        </div>
                        <span className="text-[9px] text-slate-500 block">Supports .txt, .csv, .png, .jpg (Up to 50MB)</span>
                        <label className="bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 hover:border-slate-700 font-bold text-[10px] py-1.5 px-3 rounded-lg transition-all cursor-pointer inline-block select-none mt-2">
                          Choose File
                          <input
                            type="file"
                            onChange={handleFileInputChange}
                            className="hidden"
                          />
                        </label>
                      </div>
                    </div>

                    {/* FILE REGISTRIES (LIST) */}
                    <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4">
                      <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider block border-b border-slate-800/60 pb-1.5 mb-2.5">
                        Uploaded Assets
                      </span>
                      <div className="space-y-1.5 max-h-[180px] overflow-y-auto pr-1">
                        {db.files.length === 0 ? (
                          <div className="text-center py-4 text-[10px] text-slate-600">No files uploaded.</div>
                        ) : (
                          db.files.map((file) => (
                            <div
                              key={file.id}
                              onClick={() => setSelectedFileId(file.id)}
                              className={`p-2 rounded-lg cursor-pointer text-[11px] flex items-center justify-between transition border ${
                                selectedFileId === file.id
                                  ? 'bg-amber-950/20 border-amber-500/20 text-amber-300 font-semibold'
                                  : 'bg-slate-950/40 border-transparent hover:bg-slate-900/60 text-slate-400'
                              }`}
                            >
                              <div className="flex items-center space-x-2 truncate">
                                <FileCode className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                                <span className="truncate">{file.name}</span>
                              </div>
                              <div className="flex items-center space-x-2 shrink-0 ml-1">
                                <span className="text-[9px] text-slate-500 font-mono">{(file.size / 1024).toFixed(1)}K</span>
                                <button
                                  onClick={(e) => handleDeleteFile(file.id, e)}
                                  className="text-slate-600 hover:text-red-400 p-0.5 rounded transition"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>

                  </div>

                  {/* PREVIEW & DETAILED ANALYSIS PANEL */}
                  <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 md:col-span-2 space-y-4 flex flex-col justify-between">
                    {selectedFileId && db.files.find(f => f.id === selectedFileId) ? (() => {
                      const file = db.files.find(f => f.id === selectedFileId)!;
                      return (
                        <>
                          <div className="space-y-3 flex-1 overflow-y-auto max-h-[340px] scrollbar-thin">
                            
                            {/* File Name Header */}
                            <div className="flex items-center justify-between border-b border-slate-800/60 pb-2">
                              <div>
                                <h4 className="text-xs font-bold text-white">{file.name}</h4>
                                <span className="text-[9px] font-mono text-slate-500">{file.type} • Uploaded {new Date(file.createdAt).toLocaleString()}</span>
                              </div>
                              
                              {/* Trigger OCR button */}
                              <button
                                onClick={() => handleTriggerOCRAnalysis(file.id)}
                                disabled={isAnalyzingFile}
                                className="flex items-center gap-1.5 bg-amber-600 hover:bg-amber-500 active:bg-amber-700 disabled:opacity-50 text-slate-950 font-bold text-[10px] py-1.5 px-3 rounded-lg transition-all shadow-md select-none cursor-pointer"
                              >
                                <Cpu className="w-3 h-3 text-slate-950 animate-spin" style={{ animationDuration: isAnalyzingFile ? '1.5s' : '0s' }} />
                                <span>{isAnalyzingFile ? 'Analyzing...' : 'Run OCR Analysis'}</span>
                              </button>
                            </div>

                            {/* Raw File content cached */}
                            <div>
                              <span className="text-[9px] text-slate-400 block font-mono uppercase mb-1">Raw File Content Sandbox</span>
                              <pre className="bg-slate-950 border border-slate-850 p-2.5 rounded-xl text-[10px] text-slate-300 font-mono overflow-x-auto whitespace-pre-wrap max-h-[140px]">
                                {file.content || 'Binary payload placeholder - No text preview index generated.'}
                              </pre>
                            </div>

                            {/* Analysis Result */}
                            {file.analysisResult && (
                              <div className="p-3 bg-amber-950/20 border border-amber-500/20 rounded-xl space-y-1">
                                <span className="text-[9px] font-mono text-amber-400 font-bold uppercase tracking-wider flex items-center gap-1">
                                  <CheckCircle2 className="w-3.5 h-3.5" /> Core Extracted Insights
                                </span>
                                <p className="text-[11px] text-slate-200 leading-relaxed whitespace-pre-line">{file.analysisResult}</p>
                              </div>
                            )}

                          </div>

                          {/* Future Prep Blueprint info */}
                          <div className="pt-3 border-t border-slate-850 text-[10px] text-slate-500 flex items-center gap-2 font-mono">
                            <Activity className="w-3.5 h-3.5 text-cyan-500 shrink-0" />
                            <span>Future Preps: File analyzer structures allow multi-spectral OCR parser bindings.</span>
                          </div>
                        </>
                      );
                    })() : (
                      <div className="flex-1 flex flex-col justify-center items-center text-center p-6 space-y-2">
                        <FileText className="w-10 h-10 text-slate-750" />
                        <div>
                          <h4 className="text-xs font-bold text-slate-400">No Asset Selected</h4>
                          <p className="text-[10px] text-slate-500 max-w-[200px] mt-1">Select an asset from the left registry to analyze composition metrics.</p>
                        </div>
                      </div>
                    )}
                  </div>

                </div>

              </div>
            )}

            {/* TAB CONTENT: 6. DEEP RESEARCH */}
            {activeTab === 'research' && (
              <div className="flex-1 flex flex-col overflow-y-auto p-4 space-y-4 scrollbar-thin">
                
                {/* RESEARCH HERO HEADER */}
                <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                      <Globe className="w-5 h-5 text-cyan-400 animate-pulse" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">Deep Research Node</h3>
                      <p className="text-[10px] text-slate-400 mt-0.5">Launches multi-step simulated internet queries to construct markdown blueprints.</p>
                    </div>
                  </div>
                  <div className="text-xs bg-cyan-950/30 border border-cyan-500/20 text-cyan-400 px-3 py-1 rounded-lg self-start sm:self-center font-mono">
                    Google Grounding Available
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  
                  {/* SEARCH QUERY FORM PANEL */}
                  <div className="space-y-4">
                    <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 space-y-3">
                      <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider block border-b border-slate-800/60 pb-1.5">
                        Configure Search Probe
                      </span>

                      <form onSubmit={handleTriggerDeepResearch} className="space-y-2.5">
                        <div>
                          <label className="text-[9px] text-slate-400 block mb-1 font-mono uppercase">Target Topic / Scope</label>
                          <input
                            type="text"
                            value={researchTopic}
                            onChange={(e) => setResearchTopic(e.target.value)}
                            placeholder="e.g. Subsea hydrothermal vent turbines..."
                            disabled={isResearching}
                            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-[11px] text-white outline-none focus:border-cyan-500 disabled:opacity-50"
                          />
                        </div>

                        <button
                          type="submit"
                          disabled={isResearching || !researchTopic.trim()}
                          className="w-full bg-cyan-600 hover:bg-cyan-500 active:bg-cyan-700 disabled:opacity-50 text-white font-bold text-[11px] py-2 rounded-xl transition cursor-pointer"
                        >
                          {isResearching ? 'Broadcasting Probe...' : 'Execute Deep Research'}
                        </button>
                      </form>

                      {/* Active research step tickers */}
                      {isResearching && (
                        <div className="space-y-2 pt-2 border-t border-slate-850">
                          {researchSteps.map((step, idx) => (
                            <div key={idx} className="flex items-center space-x-2 text-[10px] font-mono">
                              <span className={`w-2 h-2 rounded-full ${
                                step.status === 'completed' ? 'bg-emerald-500' :
                                step.status === 'active' ? 'bg-cyan-400 animate-ping' :
                                'bg-slate-700'
                              }`} />
                              <span className={step.status === 'completed' ? 'text-slate-400 line-through' : 'text-slate-200'}>
                                {step.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* PAST COMPILED RESEARCH REPORTS */}
                    <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4">
                      <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider block border-b border-slate-800/60 pb-1.5 mb-2">
                        Research Archives
                      </span>
                      <div className="space-y-1 max-h-[140px] overflow-y-auto pr-1">
                        {db.researchResults.length === 0 ? (
                          <div className="text-center py-4 text-[10px] text-slate-600 font-mono">No archives found.</div>
                        ) : (
                          db.researchResults.map((res) => (
                            <div
                              key={res.id}
                              onClick={() => setSelectedResearchId(res.id)}
                              className={`p-2 rounded-lg cursor-pointer text-left transition text-[11px] border flex justify-between items-center ${
                                selectedResearchId === res.id
                                  ? 'bg-cyan-950/20 border-cyan-500/20 text-cyan-300'
                                  : 'bg-slate-950/40 border-transparent hover:bg-slate-900/60 text-slate-400'
                              }`}
                            >
                              <span className="truncate flex-1 font-sans">{res.topic}</span>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteResearch(res.id);
                                }}
                                className="text-slate-600 hover:text-red-400 p-0.5 ml-1 transition shrink-0"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  </div>

                  {/* COMPILED REPORT RENDER PANEL */}
                  <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 md:col-span-2 flex flex-col justify-between overflow-hidden">
                    {selectedResearchId && db.researchResults.find(r => r.id === selectedResearchId) ? (() => {
                      const res = db.researchResults.find(r => r.id === selectedResearchId)!;
                      return (
                        <div className="flex-1 flex flex-col justify-between overflow-hidden">
                          
                          <div className="space-y-4 flex-1 overflow-y-auto max-h-[380px] pr-1.5 scrollbar-thin">
                            
                            {/* Research Report Header */}
                            <div className="border-b border-slate-800/60 pb-2">
                              <span className="text-[9px] text-cyan-400 font-mono font-bold uppercase tracking-widest">COMPILED DOSSIER REPORT</span>
                              <h4 className="text-sm font-bold text-white mt-1">{res.topic}</h4>
                              <p className="text-[10px] text-slate-500 mt-1">Archived on {new Date(res.createdAt).toLocaleString()}</p>
                            </div>

                            {/* Report Summary */}
                            <div className="p-3 bg-slate-950/60 border border-slate-800/60 rounded-xl">
                              <span className="text-[9px] text-slate-400 font-mono font-bold block uppercase mb-1">Executive Summary</span>
                              <p className="text-[11px] text-slate-300 leading-relaxed">{res.summary}</p>
                            </div>

                            {/* Deep outline (Renders Markdown formatting beautifully) */}
                            <div className="space-y-2">
                              <span className="text-[9px] text-slate-400 font-mono font-bold block uppercase">Detailed Structural Blueprint</span>
                              <div className="bg-slate-950 border border-slate-850 p-4 rounded-xl text-[11px] leading-relaxed text-slate-200 font-sans space-y-3 prose prose-invert overflow-x-auto whitespace-pre-wrap select-text">
                                {res.deepOutline}
                              </div>
                            </div>

                            {/* Sources with URL placeholders */}
                            <div className="space-y-1.5">
                              <span className="text-[9px] text-slate-400 font-mono font-bold block uppercase">Extracted Reference Indexes</span>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {res.sources.map((src, idx) => (
                                  <a
                                    key={idx}
                                    href={src.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2.5 bg-slate-950 hover:bg-slate-900 border border-slate-850 hover:border-slate-800 rounded-xl text-[10px] leading-snug transition flex flex-col justify-between cursor-pointer"
                                  >
                                    <div>
                                      <div className="font-bold text-slate-200 line-clamp-1 flex items-center gap-1">
                                        {src.title} <ExternalLink className="w-2.5 h-2.5 text-cyan-400 inline" />
                                      </div>
                                      <div className="text-[9px] text-slate-500 mt-0.5 line-clamp-2 leading-relaxed">{src.snippet}</div>
                                    </div>
                                    <span className="text-[8px] text-cyan-500/80 underline font-mono truncate mt-1.5">{src.url}</span>
                                  </a>
                                ))}
                              </div>
                            </div>

                          </div>

                        </div>
                      );
                    })() : (
                      <div className="flex-1 flex flex-col justify-center items-center text-center p-6 space-y-2">
                        <Globe className="w-10 h-10 text-slate-750" />
                        <div>
                          <h4 className="text-xs font-bold text-slate-400">No Research File Active</h4>
                          <p className="text-[10px] text-slate-500 max-w-[200px] mt-1">Submit a search probe above to query structural information matrices.</p>
                        </div>
                      </div>
                    )}
                  </div>

                </div>

              </div>
            )}

            {/* TAB CONTENT: 7. VOICE & SPEECH ENGINE */}
            {activeTab === 'voice' && (
              <div className="flex-1 flex flex-col overflow-y-auto p-4 space-y-4 scrollbar-thin">
                
                {/* HEAD */}
                <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center">
                      <Mic className="w-5 h-5 text-rose-400 animate-pulse" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">Audio & Speech Synthesis Core</h3>
                      <p className="text-[10px] text-slate-400 mt-0.5">Real-time voice recognition and customizable browser TTS voice pitch rates.</p>
                    </div>
                  </div>
                  <div className="text-[10px] bg-rose-950/30 border border-rose-500/20 text-rose-400 px-3 py-1 rounded-lg self-start md:self-center font-mono">
                    webkitSpeech API Connected
                  </div>
                </div>

                {/* THE AUDIO VISUALIZER RADAR ZONE */}
                <div className="bg-gradient-to-b from-slate-950 to-slate-900 border border-slate-850 rounded-2xl p-6 flex flex-col items-center justify-center relative overflow-hidden">
                  
                  {/* Decorative sound lines */}
                  <div className="absolute inset-0 flex justify-around items-center opacity-[0.03] pointer-events-none">
                    {[...Array(12)].map((_, i) => (
                      <div key={i} className="w-1 bg-white h-40 rounded animate-pulse" style={{ animationDelay: `${i * 100}ms` }} />
                    ))}
                  </div>

                  {/* ACTIVE OSCILLATING WAVEFORM CANVAS */}
                  <canvas
                    ref={canvasRef}
                    width={320}
                    height={100}
                    className="w-full max-w-[320px] h-[100px] mb-4 cursor-pointer"
                  />

                  {/* Mic Trigger button */}
                  <button
                    id="mic-record-btn"
                    onClick={handleToggleVoiceRecording}
                    className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 shadow-xl relative z-10 cursor-pointer ${
                      isRecordingVoice
                        ? 'bg-rose-500 hover:bg-rose-600 ring-8 ring-rose-500/20 text-white scale-105'
                        : 'bg-slate-900 border-2 border-slate-850 hover:border-slate-700 text-rose-500 hover:text-rose-400'
                    }`}
                  >
                    <Mic className={`w-8 h-8 ${isRecordingVoice ? 'animate-bounce' : ''}`} />
                  </button>

                  <div className="text-center mt-3 space-y-1 relative z-10 select-none">
                    <span className="text-[11px] font-bold text-slate-200">
                      {isRecordingVoice ? `Capturing Frequencies (${voiceTimer}s)` : 'Press Mic to speak with A.D.A.'}
                    </span>
                    <p className="text-[10px] text-slate-500 font-mono">Uses system webkitSpeechRecognition triggers.</p>
                  </div>

                  {/* Active Transcript text display */}
                  {voiceTranscript && (
                    <div className="w-full bg-slate-950/80 border border-slate-850 p-3 rounded-xl mt-4 max-w-[280px]">
                      <span className="text-[9px] text-rose-400 font-mono font-bold block uppercase mb-1">Live Transcription Buffer</span>
                      <p className="text-[11px] text-slate-300 italic select-text">"{voiceTranscript}"</p>
                    </div>
                  )}

                </div>

                {/* HISTORICAL AUDIO CAPTURES */}
                <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4">
                  <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider block border-b border-slate-800/60 pb-1.5 mb-2.5">
                    Audio Session Ledger
                  </span>

                  <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                    {db.voiceSessions.length === 0 ? (
                      <div className="text-center py-4 text-[10px] text-slate-600 font-mono">No voice history stored in browser keys.</div>
                    ) : (
                      db.voiceSessions.map((sess) => (
                        <div
                          key={sess.id}
                          className="p-3 bg-slate-950/60 border border-slate-850 rounded-xl flex items-start justify-between group text-[11px]"
                        >
                          <div className="space-y-1 pr-2">
                            <h4 className="font-bold text-slate-200 flex items-center gap-1.5">
                              <Bookmark className="w-3 h-3 text-rose-400" />
                              {sess.title}
                            </h4>
                            <p className="text-slate-400 leading-normal italic font-serif">"{sess.transcription}"</p>
                            <div className="flex items-center gap-2 text-[9px] font-mono text-slate-500">
                              <span>Duration: {sess.durationSeconds}s</span>
                              <span>•</span>
                              <span>Compiled {new Date(sess.createdAt).toLocaleTimeString()}</span>
                            </div>
                          </div>
                          <button
                            onClick={() => handleDeleteVoiceSession(sess.id)}
                            className="opacity-0 group-hover:opacity-100 p-1 text-slate-500 hover:text-red-400 transition"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>

              </div>
            )}

            {/* TAB CONTENT: 8. SETTINGS */}
            {activeTab === 'settings' && (
              <div className="flex-1 flex flex-col overflow-y-auto p-4 space-y-4 scrollbar-thin">
                
                {/* HEADER */}
                <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-4 flex items-center space-x-2.5">
                  <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center">
                    <Settings className="w-5 h-5 text-slate-300" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">System Settings Matrix</h3>
                    <p className="text-[10px] text-slate-400 mt-0.5">Calibrate AI vectors, customize speech triggers, and maintain database hygiene.</p>
                  </div>
                </div>

                {/* THEME & DESIGN SETTINGS */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* DESIGN THEME PANEL */}
                  <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 space-y-3">
                    <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider block border-b border-slate-800/60 pb-1.5">
                      Visual Presets
                    </span>

                    <div className="flex justify-between items-center py-1">
                      <div>
                        <span className="text-xs font-medium text-slate-200">Active Material Color Theme</span>
                        <p className="text-[10px] text-slate-500 mt-0.5">Toggle high-contrast Dark vs Warm light canvas.</p>
                      </div>
                      <button
                        onClick={handleToggleTheme}
                        className="bg-slate-950 hover:bg-slate-850 text-slate-200 border border-slate-800 rounded-xl py-2 px-3 text-xs flex items-center gap-1.5 transition cursor-pointer"
                      >
                        {db.preferences.theme === 'dark' ? (
                          <>
                            <Sun className="w-3.5 h-3.5 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
                            <span>Light mode</span>
                          </>
                        ) : (
                          <>
                            <Moon className="w-3.5 h-3.5 text-indigo-400" />
                            <span>Dark mode</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="border-t border-slate-850/60 pt-3">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-mono mb-2">Configure Audio Synthesizer</span>
                      
                      <div className="space-y-3.5">
                        <div className="flex justify-between items-center text-xs">
                          <div>
                            <span className="text-slate-300 font-medium">Core Speech Voice Replies (TTS)</span>
                            <p className="text-[9px] text-slate-500 mt-0.5 font-sans">Astra speaks when response is parsed.</p>
                          </div>
                          <input
                            type="checkbox"
                            checked={db.preferences.voiceEngineEnabled}
                            onChange={(e) => updateDb(prev => ({
                              ...prev,
                              preferences: { ...prev.preferences, voiceEngineEnabled: e.target.checked }
                            }))}
                            className="w-4 h-4 bg-slate-950 accent-indigo-500 rounded border-slate-800"
                          />
                        </div>

                        {db.preferences.voiceEngineEnabled && (
                          <div className="space-y-2">
                            <div>
                              <div className="flex justify-between text-[9px] text-slate-400 font-mono uppercase mb-0.5">
                                <span>Voice pitch speed multiplier</span>
                                <span>{db.preferences.voicePitch}x</span>
                              </div>
                              <input
                                type="range"
                                min="0.5"
                                max="1.5"
                                step="0.1"
                                value={db.preferences.voicePitch}
                                onChange={(e) => updateDb(prev => ({
                                  ...prev,
                                  preferences: { ...prev.preferences, voicePitch: Number(e.target.value) }
                                }))}
                                className="w-full accent-indigo-500 bg-slate-950 rounded-lg h-1.5"
                              />
                            </div>

                            <div>
                              <div className="flex justify-between text-[9px] text-slate-400 font-mono uppercase mb-0.5">
                                <span>Voice conversation rate (speed)</span>
                                <span>{db.preferences.voiceRate}x</span>
                              </div>
                              <input
                                type="range"
                                min="0.5"
                                max="1.8"
                                step="0.1"
                                value={db.preferences.voiceRate}
                                onChange={(e) => updateDb(prev => ({
                                  ...prev,
                                  preferences: { ...prev.preferences, voiceRate: Number(e.target.value) }
                                }))}
                                className="w-full accent-indigo-500 bg-slate-950 rounded-lg h-1.5"
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* AI CUSTOMIZATION SETTINGS */}
                  <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 space-y-3">
                    <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider block border-b border-slate-800/60 pb-1.5">
                      System Instructions Calibration
                    </span>

                    <div className="space-y-2">
                      <label className="text-[9px] text-slate-400 block font-mono uppercase">Master System Prompt (ADA Persona)</label>
                      <textarea
                        value={db.preferences.customSystemInstructions}
                        onChange={(e) => updateDb(prev => ({
                          ...prev,
                          preferences: { ...prev.preferences, customSystemInstructions: e.target.value }
                        }))}
                        rows={4}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-[11px] text-white outline-none focus:border-indigo-500 resize-none leading-relaxed"
                      />
                    </div>

                    <div className="pt-2">
                      <span className="text-[9px] text-slate-500 block leading-normal font-mono">
                        These instructions define how the Gemini API formats text layout, technical vocabulary, and responsiveness.
                      </span>
                    </div>
                  </div>

                </div>

                {/* THE 12 ARCHITECTURAL PREPARATIONS TOGGLES */}
                <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 space-y-3.5">
                  <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider block border-b border-slate-800/60 pb-1.5">
                    Architectural Future Preparations Matrix
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    
                    <SettingsPrepToggle
                      title="Offline Mode Sync"
                      desc="Index all node states to avoid network round-trip delays."
                      checked={db.preferences.offlineMode}
                      onChange={(checked) => updateDb(prev => ({
                        ...prev,
                        preferences: { ...prev.preferences, offlineMode: checked }
                      }))}
                    />
                    <SettingsPrepToggle
                      title="Direct Local AI models"
                      desc="Pre-load ONNX/WebNN model matrices in browser."
                      checked={false}
                      disabled={true}
                    />
                    <SettingsPrepToggle
                      title="Multi-AI Provider overrides"
                      desc="Bypass default routes to execute OpenAI or Anthropic SDK pipelines."
                      checked={false}
                      disabled={true}
                    />
                    <SettingsPrepToggle
                      title="Micro-spectral OCR engines"
                      desc="Parse images and compositions locally with Tesseract."
                      checked={db.preferences.ocrEnabled}
                      onChange={(checked) => updateDb(prev => ({
                        ...prev,
                        preferences: { ...prev.preferences, ocrEnabled: checked }
                      }))}
                    />
                    <SettingsPrepToggle
                      title="Long-Term Episodic Recall"
                      desc="Automate decay decay schedules on old facts."
                      checked={db.preferences.longTermMemoryEnabled}
                      onChange={(checked) => updateDb(prev => ({
                        ...prev,
                        preferences: { ...prev.preferences, longTermMemoryEnabled: checked }
                      }))}
                    />
                    <SettingsPrepToggle
                      title="Semantic Vector Search"
                      desc="Generate 1536-dim embeddings for local file matches."
                      checked={db.preferences.semanticSearchEnabled}
                      onChange={(checked) => updateDb(prev => ({
                        ...prev,
                        preferences: { ...prev.preferences, semanticSearchEnabled: checked }
                      }))}
                    />

                  </div>

                  {/* CLEAR DATA BUTTON */}
                  <div className="pt-3 border-t border-slate-850/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 select-none">
                    <div>
                      <span className="text-xs font-bold text-red-400">Advanced: Flush Sandbox registries</span>
                      <p className="text-[10px] text-slate-500 mt-0.5">Resets all tables, tasks, notes, files, and voice parameters to defaults.</p>
                    </div>
                    <button
                      onClick={handleResetDB}
                      className="bg-red-950/20 hover:bg-red-600 border border-red-500/20 hover:border-red-500 hover:text-white text-red-400 font-bold text-[11px] py-2 px-4 rounded-xl transition cursor-pointer"
                    >
                      Restore Factory Presets
                    </button>
                  </div>
                </div>

              </div>
            )}

          </main>

          {/* BOTTOM NAVIGATION BAR (For Mobile phone view) */}
          {isMobileFrame && (
            <nav className="bg-slate-900 border-t border-slate-800/80 px-1 py-1 flex justify-around items-center select-none z-30">
              <MobileNavBtn active={activeTab === 'dashboard'} icon={<LayoutDashboard className="w-5 h-5" />} label="HUD" onClick={() => setActiveTab('dashboard')} />
              <MobileNavBtn active={activeTab === 'chat'} icon={<MessageSquare className="w-5 h-5" />} label="Chat" onClick={() => setActiveTab('chat')} />
              <MobileNavBtn active={activeTab === 'projects'} icon={<FolderGit2 className="w-5 h-5" />} label="Projects" onClick={() => setActiveTab('projects')} />
              <MobileNavBtn active={activeTab === 'memory'} icon={<Brain className="w-5 h-5" />} label="Memory" onClick={() => setActiveTab('memory')} />
              <MobileNavBtn active={activeTab === 'files'} icon={<FileText className="w-5 h-5" />} label="Files" onClick={() => setActiveTab('files')} />
              <MobileNavBtn active={activeTab === 'research'} icon={<Globe className="w-5 h-5" />} label="Research" onClick={() => setActiveTab('research')} />
              <MobileNavBtn active={activeTab === 'voice'} icon={<Mic className="w-5 h-5" />} label="Voice" onClick={() => setActiveTab('voice')} />
              <MobileNavBtn active={activeTab === 'settings'} icon={<Settings className="w-5 h-5" />} label="Settings" onClick={() => setActiveTab('settings')} />
            </nav>
          )}

          {/* PHONE HOME PILL GESTURE INDICATOR */}
          {isMobileFrame && (
            <div className="bg-slate-900 pb-2 pt-1 flex justify-center items-center select-none z-30">
              <div className="w-28 h-1 bg-slate-800 rounded-full"></div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}

// ----------------------------------------------------
// MINI-COMPONENTS FOR CLEAN RENDERING
// ----------------------------------------------------

interface SidebarBtnProps {
  active: boolean;
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  badge?: number;
}
function SidebarBtn({ active, icon, label, onClick, badge }: SidebarBtnProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center justify-between p-2.5 rounded-xl transition text-xs font-medium cursor-pointer ${
        active 
          ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10' 
          : 'hover:bg-slate-850/60 text-slate-400 hover:text-slate-200'
      }`}
    >
      <div className="flex items-center space-x-2.5">
        <span className={active ? 'text-white' : 'text-slate-400 group-hover:text-slate-300'}>{icon}</span>
        <span>{label}</span>
      </div>
      {badge !== undefined && badge > 0 && (
        <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono ${active ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-400'}`}>
          {badge}
        </span>
      )}
    </button>
  );
}

interface MobileNavBtnProps {
  active: boolean;
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}
function MobileNavBtn({ active, icon, label, onClick }: MobileNavBtnProps) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center flex-1 py-2 text-center transition cursor-pointer ${
        active ? 'text-cyan-400' : 'text-slate-500 hover:text-slate-300'
      }`}
    >
      <span className={active ? 'scale-110 text-cyan-400' : ''}>{icon}</span>
      <span className="text-[8px] font-sans font-bold uppercase tracking-wider mt-1">{label}</span>
    </button>
  );
}

interface DashboardStatCardProps {
  icon: React.ReactNode;
  title: string;
  value: number;
  sub: string;
  onClick: () => void;
}
function DashboardStatCard({ icon, title, value, sub, onClick }: DashboardStatCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-slate-900/40 hover:bg-slate-900/80 border border-slate-800/80 hover:border-indigo-500/40 rounded-2xl p-3.5 flex items-center justify-between transition-all duration-300 hover:shadow-[0_0_15px_rgba(99,102,241,0.08)] hover:-translate-y-0.5 cursor-pointer relative group"
    >
      <div className="space-y-1 pr-1">
        <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block">{title}</span>
        <span className="text-lg font-bold text-slate-200 font-sans tracking-tight block">{value}</span>
        <span className="text-[9px] text-slate-400 font-mono block">{sub}</span>
      </div>
      <div className="p-2 bg-slate-950/60 rounded-xl group-hover:scale-105 transition-all duration-300 border border-slate-800 group-hover:border-indigo-500/30">
        {icon}
      </div>
    </div>
  );
}

interface DashboardBarProps {
  name: string;
  percentage: number;
  color: string;
  details?: string;
}
function DashboardBar({ name, percentage, color, details }: DashboardBarProps) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between items-center text-[10px] font-mono">
        <span className="text-slate-400 flex items-center gap-1.5">
          <span>{name}</span>
          {details && <span className="text-slate-500 font-normal text-[9px]">({details})</span>}
        </span>
        <span className="text-slate-300 font-bold">{percentage}%</span>
      </div>
      <div className="w-full bg-slate-950/80 h-2.5 p-[2px] rounded-full overflow-hidden border border-slate-800/60">
        <div className={`h-full rounded-full transition-all duration-700 ${color} shadow-[0_0_8px_rgba(255,255,255,0.08)]`} style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}

interface SettingsPrepToggleProps {
  title: string;
  desc: string;
  checked: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
}
function SettingsPrepToggle({ title, desc, checked, onChange, disabled }: SettingsPrepToggleProps) {
  return (
    <div className={`p-3 bg-slate-950/80 border rounded-2xl flex items-start justify-between gap-3 text-left ${
      disabled ? 'border-slate-850 opacity-40 select-none' : 'border-slate-850'
    }`}>
      <div className="space-y-1">
        <span className="text-xs font-bold text-slate-200">{title}</span>
        <p className="text-[10px] text-slate-500 leading-normal">{desc}</p>
        {disabled && (
          <span className="text-[8px] font-mono text-amber-500 bg-amber-950/10 px-1.5 py-0.2 rounded font-bold uppercase tracking-wider inline-block">
            Future Sandbox
          </span>
        )}
      </div>
      {!disabled && onChange && (
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="w-3.5 h-3.5 accent-indigo-500 rounded border-slate-800 shrink-0 mt-0.5"
        />
      )}
    </div>
  );
}
