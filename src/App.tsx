/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Brain, 
  Cpu, 
  MessageSquare, 
  Database, 
  Bot, 
  Zap, 
  Users, 
  Wrench, 
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Search,
  Code,
  Layout,
  Clock
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Types ---

interface SlideData {
  id: number;
  title: string;
  subtitle?: string;
  tagline?: string;
  bigIdea: string;
  points: string[];
  example?: string;
  visualType: 'hero' | 'icons' | 'chat' | 'flow' | 'team' | 'timeline' | 'future';
  icon?: React.ReactNode;
  year?: string;
  era?: string;
}

// --- Content Data ---

const slides: SlideData[] = [
  {
    id: 1,
    title: "Evolution of AI",
    subtitle: "2020 → 2026",
    tagline: "AI is not replacing you. It is evolving — and you can evolve with it.",
    bigIdea: "From Tools to Intelligent Systems",
    points: ["The Journey Begins"],
    visualType: 'hero',
    icon: <Brain className="w-24 h-24 text-blue-400" />,
    era: "The Journey"
  },
  {
    id: 2,
    year: "2020",
    title: "The Beginning",
    bigIdea: "AI could assist, but not truly understand",
    points: [
      "AI as a Tool",
      "Static Knowledge",
      "Rule-based Logic"
    ],
    example: "AI recommending videos or correcting grammar",
    visualType: 'icons',
    icon: <Cpu className="w-16 h-16 text-blue-500" />,
    era: "AI Era"
  },
  {
    id: 3,
    year: "2022",
    title: "The Breakthrough",
    bigIdea: "AI started understanding and generating human-like language",
    points: [
      "Natural Language",
      "Creative Content",
      "Human-like Chat"
    ],
    example: "AI explaining a difficult concept like Newton’s laws",
    visualType: 'chat',
    icon: <MessageSquare className="w-16 h-16 text-purple-500" />,
    era: "LLM Era"
  },
  {
    id: 4,
    year: "2023",
    title: "The Problem & Solution",
    bigIdea: "AI needed accuracy → RAG solved hallucination",
    points: [
      "Live Data Access",
      "Context Awareness",
      "Reduced Hallucinations"
    ],
    example: "Upload textbook → AI answers from your syllabus",
    visualType: 'flow',
    icon: <Database className="w-16 h-16 text-cyan-500" />,
    era: "RAG Era"
  },
  {
    id: 5,
    year: "2024",
    title: "The Shift",
    bigIdea: "AI moved from answering → doing",
    points: [
      "Autonomous Actions",
      "Tool Usage",
      "Goal-oriented"
    ],
    example: "AI preparing a full assignment automatically",
    visualType: 'icons',
    icon: <Bot className="w-16 h-16 text-indigo-500" />,
    era: "Agent Era"
  },
  {
    id: 6,
    year: "2025",
    title: "The Upgrade",
    bigIdea: "AI can think, verify, and act together",
    points: [
      "Self-Correction",
      "Multi-step Planning",
      "Verified Execution"
    ],
    example: "AI analyzing your notes and creating a study plan",
    visualType: 'flow',
    icon: <Zap className="w-16 h-16 text-yellow-500" />,
    era: "Agentic RAG Era"
  },
  {
    id: 7,
    year: "2025–2026",
    title: "The Team",
    bigIdea: "Multiple AI agents working like a team",
    points: [
      "Agent Collaboration",
      "Complex Workflows",
      "Specialized Roles"
    ],
    example: "AI team building your project (report + PPT + review)",
    visualType: 'team',
    icon: <Users className="w-16 h-16 text-pink-500" />,
    era: "Agent Orchestration Era"
  },
  {
    id: 8,
    year: "The Now",
    title: "The Builder Era",
    bigIdea: "Now YOU can build AI systems",
    points: [
      "Custom AI Builders",
      "No-code Automation",
      "Personalized Systems"
    ],
    example: "Building apps like resume builders or study planners",
    visualType: 'icons',
    icon: <Wrench className="w-16 h-16 text-emerald-500" />,
    era: "AGNO Tools Era"
  },
  {
    id: 9,
    title: "The Evolution Timeline",
    bigIdea: "From Tool to Platform",
    points: [
      "AI → LLM → RAG",
      "Agents → Agentic RAG",
      "Orchestration → AGNO"
    ],
    visualType: 'timeline',
    icon: <Clock className="w-16 h-16 text-slate-400" />,
    era: "The Full Picture"
  },
  {
    id: 10,
    title: "The Future is Yours",
    bigIdea: "AI is growing — and so are opportunities",
    points: [
      "Learn to work WITH AI",
      "Adapt and Evolve",
      "Build the Future"
    ],
    tagline: "The future belongs to those who learn how to work WITH AI.",
    visualType: 'future',
    icon: <Sparkles className="w-24 h-24 text-blue-400" />,
    era: "Your Era"
  }
];
const VisualContent = ({ id }: { id: number }) => {
  switch (id) {
    case 1: // Hero
      return (
        <div className="relative w-full h-full flex items-center justify-center">
          <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 400 400">
            <motion.circle 
              cx="200" cy="200" r="150" 
              fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="5 5"
              className="text-blue-500"
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            />
            {[...Array(12)].map((_, i) => (
              <motion.line
                key={i}
                x1="200" y1="200"
                x2={200 + 150 * Math.cos((i * 30 * Math.PI) / 180)}
                y2={200 + 150 * Math.sin((i * 30 * Math.PI) / 180)}
                stroke="currentColor" strokeWidth="0.5"
                className="text-blue-400"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: [0, 1, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: i * 0.1 }}
              />
            ))}
          </svg>
          <motion.div 
            animate={{ 
              scale: [1, 1.05, 1],
              filter: ["drop-shadow(0 0 20px rgba(59, 130, 246, 0.3))", "drop-shadow(0 0 40px rgba(59, 130, 246, 0.6))", "drop-shadow(0 0 20px rgba(59, 130, 246, 0.3))"]
            }}
            transition={{ duration: 4, repeat: Infinity }}
            className="relative z-10"
          >
            <Brain className="w-48 h-48 text-blue-400" />
          </motion.div>
        </div>
      );

    case 2: // AI Era (2020) - Simple Assistant
      return (
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="glass p-8 relative w-64 h-48 flex items-center justify-center border-blue-500/30">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="flex flex-col items-center gap-4"
            >
              <div className="w-20 h-20 rounded-full bg-blue-500/20 flex items-center justify-center border border-blue-400/50">
                <Bot className="w-10 h-10 text-blue-400" />
              </div>
              <div className="flex gap-1">
                <motion.div animate={{ scaleY: [1, 2, 1] }} transition={{ repeat: Infinity, duration: 0.5 }} className="w-1 h-3 bg-blue-400 rounded-full" />
                <motion.div animate={{ scaleY: [1, 3, 1] }} transition={{ repeat: Infinity, duration: 0.5, delay: 0.1 }} className="w-1 h-3 bg-blue-400 rounded-full" />
                <motion.div animate={{ scaleY: [1, 2, 1] }} transition={{ repeat: Infinity, duration: 0.5, delay: 0.2 }} className="w-1 h-3 bg-blue-400 rounded-full" />
              </div>
            </motion.div>
            <div className="absolute -bottom-4 -right-4 glass p-3">
              <Search className="w-6 h-6 text-blue-400" />
            </div>
          </div>
        </div>
      );

    case 3: // LLM Era (2022) - Human-Robot Interaction
      return (
        <div className="relative w-full h-full flex items-center justify-center gap-8">
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="flex flex-col items-center gap-2"
          >
            <div className="w-16 h-16 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center">
              <Users className="w-8 h-8 text-slate-400" />
            </div>
            <span className="text-[10px] font-bold text-slate-500 uppercase">Human</span>
          </motion.div>
          
          <div className="flex flex-col items-center gap-4">
            <div className="h-px w-24 bg-gradient-to-r from-slate-700 via-blue-500 to-purple-700 relative">
              <motion.div 
                animate={{ left: ["0%", "100%", "0%"] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute top-1/2 -translate-y-1/2 w-2 h-2 bg-blue-400 rounded-full blur-sm"
              />
            </div>
            <MessageSquare className="w-6 h-6 text-blue-400 animate-pulse" />
          </div>

          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="flex flex-col items-center gap-2"
          >
            <div className="w-20 h-20 rounded-full bg-purple-500/20 border border-purple-400/50 flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.3)]">
              <Sparkles className="w-10 h-10 text-purple-400" />
            </div>
            <span className="text-[10px] font-bold text-purple-400 uppercase">LLM</span>
          </motion.div>
        </div>
      );

    case 4: // RAG Era (2023) - Knowledge Workers
      return (
        <div className="relative w-full h-full flex flex-col items-center justify-center gap-8">
          <div className="flex gap-4">
            {[1, 2, 3].map(i => (
              <motion.div
                key={i}
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: i * 0.5 }}
                className="flex flex-col items-center gap-2"
              >
                <div className="w-12 h-16 bg-blue-500/20 border border-blue-400/30 rounded-lg flex items-center justify-center relative">
                  <Database className="w-6 h-6 text-blue-400" />
                  <motion.div 
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute -top-2 -right-2"
                  >
                    <Zap className="w-4 h-4 text-yellow-400" />
                  </motion.div>
                </div>
                <div className="w-1 h-8 bg-slate-800" />
              </motion.div>
            ))}
          </div>
          <div className="glass p-6 w-64 border-blue-500/50 flex flex-col items-center gap-3">
            <Brain className="w-12 h-12 text-purple-400" />
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
              <motion.div 
                animate={{ width: ["0%", "100%"] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="h-full bg-blue-500"
              />
            </div>
            <span className="text-[10px] font-mono text-blue-400">RETRIEVING CONTEXT...</span>
          </div>
        </div>
      );

    case 5: // Agent Era (2024) - Robotic Arms
      return (
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="glass w-64 h-48 border-blue-500/30 relative flex items-center justify-center">
            <Layout className="w-24 h-24 text-slate-700 opacity-50" />
            
            {/* Robotic Arms */}
            {[
              { icon: MessageSquare, pos: "-top-12 -left-12", color: "text-blue-400" },
              { icon: Code, pos: "-top-12 -right-12", color: "text-purple-400" },
              { icon: CheckCircle2, pos: "-bottom-12 -left-12", color: "text-emerald-400" },
              { icon: Zap, pos: "-bottom-12 -right-12", color: "text-yellow-400" }
            ].map((arm, i) => (
              <motion.div
                key={i}
                animate={{ 
                  x: [0, i % 2 === 0 ? 10 : -10, 0],
                  y: [0, i < 2 ? 10 : -10, 0]
                }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }}
                className={cn("absolute glass p-4 border-white/10", arm.pos)}
              >
                <arm.icon className={cn("w-6 h-6", arm.color)} />
              </motion.div>
            ))}
            
            <motion.div 
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <div className="w-32 h-32 border-2 border-blue-500/20 rounded-full animate-ping" />
            </motion.div>
          </div>
        </div>
      );

    case 6: // Agentic RAG (2025) - Thinking + Doing
      return (
        <div className="relative w-full h-full flex flex-col items-center justify-center gap-6">
          <div className="flex gap-12 items-center">
            <div className="flex flex-col items-center gap-2">
              <div className="glass p-4 border-blue-500/30">
                <Database className="w-8 h-8 text-blue-400" />
              </div>
              <span className="text-[10px] font-bold text-slate-500">KNOWLEDGE</span>
            </div>
            <div className="w-12 h-px bg-slate-700" />
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="w-24 h-24 rounded-full border-2 border-dashed border-purple-500/50 flex items-center justify-center"
            >
              <Brain className="w-12 h-12 text-purple-400" />
            </motion.div>
            <div className="w-12 h-px bg-slate-700" />
            <div className="flex flex-col items-center gap-2">
              <div className="glass p-4 border-emerald-500/30">
                <Bot className="w-8 h-8 text-emerald-400" />
              </div>
              <span className="text-[10px] font-bold text-slate-500">ACTION</span>
            </div>
          </div>
          <div className="glass p-4 w-full max-w-xs flex items-center gap-4 border-white/5">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-mono text-slate-400">Verifying data & executing task...</span>
          </div>
        </div>
      );

    case 7: // Agent Orchestration (2025-2026) - Team Hub
      return (
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="relative w-64 h-64">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border border-dashed border-blue-500/20 rounded-full"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="glass p-6 rounded-full border-blue-500/50 bg-blue-500/10">
                <Users className="w-12 h-12 text-blue-400" />
              </div>
            </div>
            
            {[Search, Code, Layout, CheckCircle2].map((Icon, i) => {
              const angle = (i * 90 * Math.PI) / 180;
              const x = Math.cos(angle) * 100;
              const y = Math.sin(angle) * 100;
              return (
                <motion.div
                  key={i}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1, x, y }}
                  transition={{ delay: i * 0.1, type: "spring" }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 glass p-4 border-white/10"
                >
                  <Icon className="w-6 h-6 text-purple-400" />
                </motion.div>
              );
            })}
          </div>
        </div>
      );

    case 8: // AGNO Tools - Builder Era
      return (
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="grid grid-cols-3 gap-4 w-full max-w-md">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5, borderColor: "rgba(59, 130, 246, 0.5)" }}
                className="glass p-6 flex flex-col items-center gap-3 border-white/5 cursor-pointer group"
              >
                <Wrench className="w-8 h-8 text-slate-600 group-hover:text-blue-400 transition-colors" />
                <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div 
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                    className="h-full w-1/2 bg-blue-500/50"
                  />
                </div>
              </motion.div>
            ))}
          </div>
          <div className="absolute -bottom-8 glass px-6 py-2 border-blue-500/30">
            <span className="text-xs font-black text-blue-400 tracking-widest">BUILDING THE FUTURE</span>
          </div>
        </div>
      );

    case 9: // Timeline
      return (
        <div className="w-full max-w-3xl py-20 relative px-4">
          <div className="absolute top-1/2 left-0 w-full h-2 bg-slate-900 rounded-full -translate-y-1/2 overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 2 }}
            />
          </div>
          
          <div className="flex justify-between relative z-10">
            {['2020', '2022', '2023', '2024', '2025', '2026'].map((y, i) => (
              <motion.div 
                key={y} 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center gap-6"
              >
                <motion.div 
                  whileHover={{ scale: 1.5 }}
                  className={cn(
                    "w-6 h-6 rounded-full border-4 border-slate-950 shadow-lg transition-colors cursor-pointer",
                    i < 4 ? "bg-blue-500 shadow-blue-500/50" : "bg-purple-500 shadow-purple-500/50 animate-pulse"
                  )} 
                />
                <div className="flex flex-col items-center">
                  <span className="text-sm font-black text-white">{y}</span>
                  <span className="text-[10px] text-slate-500 font-mono uppercase">
                    {['Tool', 'LLM', 'RAG', 'Agent', 'A-RAG', 'Team'][i]}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      );

    case 10: // Future
      return (
        <div className="relative w-full h-full flex items-center justify-center">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ 
                rotate: i % 2 === 0 ? 360 : -360,
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{ 
                rotate: { duration: 10 + i * 5, repeat: Infinity, ease: "linear" },
                scale: { duration: 4, repeat: Infinity },
                opacity: { duration: 4, repeat: Infinity }
              }}
              className={cn(
                "absolute rounded-full border-2 border-dashed",
                i === 0 ? "w-64 h-64 border-blue-500/40" : i === 1 ? "w-80 h-80 border-purple-500/30" : "w-96 h-96 border-emerald-500/20"
              )}
            />
          ))}
          <motion.div 
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", damping: 12 }}
            className="relative z-10"
          >
            <Sparkles className="w-40 h-40 text-blue-400 filter drop-shadow-[0_0_30px_rgba(59,130,246,0.8)]" />
          </motion.div>
        </div>
      );

    default:
      return null;
  }
};

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = useCallback(() => {
    if (currentSlide < slides.length - 1) {
      setDirection(1);
      setCurrentSlide(prev => prev + 1);
    }
  }, [currentSlide]);

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide(prev => prev - 1);
    }
  }, [currentSlide]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const slide = slides[currentSlide];

  return (
    <div className="min-h-screen gradient-bg flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600 blur-[120px] rounded-full" />
      </div>

      {/* Progress Bar */}
      <div className="absolute top-0 left-0 w-full h-1 bg-slate-900 z-50">
        <motion.div 
          className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
          initial={{ width: 0 }}
          animate={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
        />
      </div>

      <main className="w-full max-w-6xl h-[80vh] flex flex-col items-center justify-center relative">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentSlide}
            custom={direction}
            initial={{ opacity: 0, x: direction * 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -100 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="w-full h-full flex flex-col lg:flex-row items-center justify-between gap-12"
          >
            {/* Text Content */}
            <div className="flex-1 space-y-8 text-center lg:text-left">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-3 justify-center lg:justify-start">
                  {slide.year && (
                    <motion.span 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="inline-block px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-sm font-bold tracking-widest border border-blue-500/20"
                    >
                      {slide.year}
                    </motion.span>
                  )}
                  {slide.era && (
                    <motion.span 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="inline-block px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-sm font-black tracking-widest border border-purple-500/20 uppercase"
                    >
                      {slide.era}
                    </motion.span>
                  )}
                </div>
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    "text-5xl lg:text-7xl font-black tracking-tight leading-tight",
                    currentSlide === 0 || currentSlide === 9 ? "gradient-text" : "text-white"
                  )}
                >
                  {slide.title}
                </motion.h1>
                {slide.subtitle && (
                  <h2 className="text-2xl lg:text-3xl font-medium text-slate-400">{slide.subtitle}</h2>
                )}
              </div>

              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="space-y-6"
              >
                <p className="text-xl lg:text-2xl text-slate-300 font-medium leading-relaxed">
                  {slide.bigIdea}
                </p>

                {slide.points.length > 0 && (
                  <ul className="space-y-4 inline-block text-left">
                    {slide.points.map((point, i) => (
                      <motion.li 
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                        className="flex items-center gap-3 text-slate-400 text-lg"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                        {point}
                      </motion.li>
                    ))}
                  </ul>
                )}

                {slide.example && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 }}
                    className="p-4 glass border-blue-500/20 bg-blue-500/5 text-blue-300 text-sm italic"
                  >
                    <span className="font-bold not-italic text-blue-400 mr-2">Real-life:</span>
                    {slide.example}
                  </motion.div>
                )}

                {slide.tagline && (
                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-lg lg:text-xl font-semibold text-blue-400 italic border-l-4 border-blue-500 pl-6"
                  >
                    "{slide.tagline}"
                  </motion.p>
                )}
              </motion.div>
            </div>

            {/* Visual Content */}
            <div className="flex-1 w-full flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ delay: 0.3, type: "spring" }}
                className="w-full max-w-md aspect-square flex items-center justify-center"
              >
                <VisualContent id={slide.id} />
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Navigation */}
      <div className="fixed bottom-12 left-0 w-full flex items-center justify-center gap-8 z-50">
        <button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="p-4 rounded-full glass hover:bg-white/20 transition-all disabled:opacity-30 disabled:cursor-not-allowed group"
        >
          <ChevronLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
        </button>
        
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > currentSlide ? 1 : -1);
                setCurrentSlide(i);
              }}
              className={cn(
                "w-2 h-2 rounded-full transition-all duration-500",
                currentSlide === i ? "w-8 bg-blue-500" : "bg-slate-700 hover:bg-slate-600"
              )}
            />
          ))}
        </div>

        <button
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          className="p-4 rounded-full glass hover:bg-white/20 transition-all disabled:opacity-30 disabled:cursor-not-allowed group"
        >
          <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Footer Info */}
      <div className="fixed bottom-4 right-6 text-[10px] font-mono text-slate-600 uppercase tracking-widest">
        Slide {currentSlide + 1} / {slides.length} • Evolution of AI (2020-2026)
      </div>
    </div>
  );
}
