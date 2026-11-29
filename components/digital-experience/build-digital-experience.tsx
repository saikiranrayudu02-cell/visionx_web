'use client';

import React, { useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft, Check, ArrowUpRight, Pencil, Sparkles } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { SITE_CONFIG } from '@/lib/constants';
import {
  type ExperienceAnswers,
  type ExperienceOption,
  type Recommendation,
  businessTypes,
  projectTypes,
  features,
  goals,
  currentStatuses,
  stepTitles,
  stepSubtitles,
  TOTAL_STEPS,
  generateRecommendation,
  generateWhatsAppMessage,
} from '@/data/digital-experience';

// ─── Initial State ───
const initialContact = { name: '', whatsapp: '', email: '', website: '' };

const initialAnswers: ExperienceAnswers = {
  businessType: null,
  projectTypes: [],
  features: [],
  goal: null,
  currentStatus: null,
  contact: { ...initialContact },
};

// ─── Animations ───
const fadeSlide = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -15 },
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as any },
};

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.04 } },
};

const staggerItem = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
};

// ═══════════════════════════════════════════════════════════════
// OPTION CARD
// ═══════════════════════════════════════════════════════════════
function OptionCard({
  option,
  selected,
  onSelect,
}: {
  option: ExperienceOption;
  selected: boolean;
  onSelect: (id: string) => void;
}) {
  return (
    <motion.button
      variants={staggerItem}
      onClick={() => onSelect(option.id)}
      type="button"
      className={`relative flex flex-col items-start gap-1.5 p-4 sm:p-5 rounded-2xl border text-left transition-all duration-200 cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF00] ${
        selected
          ? 'border-[#B6FF00] bg-[#172600]/30 shadow-[0_0_20px_rgba(182,255,0,0.12)]'
          : 'border-[#242424] bg-[#111111] hover:border-[#353535] hover:bg-[#161616]'
      }`}
    >
      {/* Check indicator in Electric Lime */}
      {selected && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute top-3 right-3 w-5 h-5 rounded-full bg-[#B6FF00] flex items-center justify-center shadow-[0_0_10px_#B6FF00]"
        >
          <Check className="w-3 h-3 text-[#050505] stroke-[3]" />
        </motion.div>
      )}

      <span className="text-xl sm:text-2xl">{option.emoji}</span>
      <span className={`text-xs sm:text-sm font-bold tracking-wide ${selected ? 'text-[#B6FF00]' : 'text-[#F5F5F5] group-hover:text-white'} transition-colors duration-200`}>
        {option.label}
      </span>
      <span className="text-[10px] sm:text-xs text-[#929292] leading-snug">
        {option.description}
      </span>
    </motion.button>
  );
}

// ═══════════════════════════════════════════════════════════════
// PROGRESS BAR
// ═══════════════════════════════════════════════════════════════
function ProgressBar({ step, total }: { step: number; total: number }) {
  const percent = (step / total) * 100;
  return (
    <div className="w-full max-w-md mx-auto mb-8">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] sm:text-xs font-mono font-bold tracking-widest uppercase text-[#929292]">
          STEP {step} OF {total}
        </span>
        <span className="text-[10px] sm:text-xs font-mono text-[#B6FF00] font-bold">
          {Math.round(percent)}% COMPLETE
        </span>
      </div>
      <div className="w-full h-1.5 rounded-full bg-[#161616] border border-[#242424] overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-[#B6FF00] shadow-[0_0_10px_#B6FF00]"
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// CONTACT FORM
// ═══════════════════════════════════════════════════════════════
function ContactForm({
  contact,
  errors,
  onChange,
}: {
  contact: ExperienceAnswers['contact'];
  errors: Record<string, string>;
  onChange: (field: string, value: string) => void;
}) {
  const inputClasses = (field: string) =>
    `w-full px-4 py-3.5 rounded-xl bg-[#161616] border text-sm text-[#F5F5F5] placeholder-[#555555] transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-[#B6FF00] focus:border-[#B6FF00] ${
      errors[field] ? 'border-red-500/60' : 'border-[#242424] hover:border-[#353535]'
    }`;

  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="w-full max-w-md mx-auto space-y-4 text-left"
    >
      {/* Name */}
      <motion.div variants={staggerItem}>
        <label htmlFor="exp-name" className="block text-xs font-mono tracking-wider text-[#929292] mb-1.5 uppercase">
          Full Name *
        </label>
        <input
          id="exp-name"
          type="text"
          value={contact.name}
          onChange={(e) => onChange('name', e.target.value)}
          placeholder="e.g. Alex Rivera"
          className={inputClasses('name')}
          autoComplete="name"
        />
        {errors.name && <p className="mt-1 text-xs text-red-400 font-mono">{errors.name}</p>}
      </motion.div>

      {/* WhatsApp */}
      <motion.div variants={staggerItem}>
        <label htmlFor="exp-whatsapp" className="block text-xs font-mono tracking-wider text-[#929292] mb-1.5 uppercase">
          WhatsApp Number *
        </label>
        <input
          id="exp-whatsapp"
          type="tel"
          value={contact.whatsapp}
          onChange={(e) => onChange('whatsapp', e.target.value)}
          placeholder="+91 98765 43210"
          className={inputClasses('whatsapp')}
          autoComplete="tel"
        />
        {errors.whatsapp && <p className="mt-1 text-xs text-red-400 font-mono">{errors.whatsapp}</p>}
      </motion.div>

      {/* Email */}
      <motion.div variants={staggerItem}>
        <label htmlFor="exp-email" className="block text-xs font-mono tracking-wider text-[#929292] mb-1.5 uppercase">
          Corporate Email *
        </label>
        <input
          id="exp-email"
          type="email"
          value={contact.email}
          onChange={(e) => onChange('email', e.target.value)}
          placeholder="alex@company.com"
          className={inputClasses('email')}
          autoComplete="email"
        />
        {errors.email && <p className="mt-1 text-xs text-red-400 font-mono">{errors.email}</p>}
      </motion.div>

      {/* Website (optional) */}
      <motion.div variants={staggerItem}>
        <label htmlFor="exp-website" className="block text-xs font-mono tracking-wider text-[#929292] mb-1.5 uppercase">
          Current Website URL <span className="text-[#555555]">(optional)</span>
        </label>
        <input
          id="exp-website"
          type="url"
          value={contact.website}
          onChange={(e) => onChange('website', e.target.value)}
          placeholder="https://yoursite.com"
          className={inputClasses('website')}
          autoComplete="url"
        />
        {errors.website && <p className="mt-1 text-xs text-red-400 font-mono">{errors.website}</p>}
      </motion.div>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════
// EXPERIENCE RESULT
// ═══════════════════════════════════════════════════════════════
function ExperienceResult({
  answers,
  recommendation,
  onEdit,
}: {
  answers: ExperienceAnswers;
  recommendation: Recommendation;
  onEdit: (step: number) => void;
}) {
  const businessLabel = businessTypes.find((b) => b.id === answers.businessType)?.label || '';
  const businessEmoji = businessTypes.find((b) => b.id === answers.businessType)?.emoji || '✨';
  const goalLabel = goals.find((g) => g.id === answers.goal)?.label || '';
  const statusLabel = currentStatuses.find((s) => s.id === answers.currentStatus)?.label || '';

  const waMessage = generateWhatsAppMessage(answers, recommendation);
  const waUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(waMessage)}`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-2xl mx-auto"
    >
      {/* Result Header */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-center mb-8"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111] border border-[#242424] text-[11px] font-mono tracking-widest text-[#B6FF00] uppercase mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>YOUR TAILORED ARCHITECTURE</span>
        </div>
        <h3 className="text-2xl sm:text-4xl font-black text-[#F5F5F5] mb-2">
          Recommended Solution
        </h3>
        <p className="text-sm text-[#929292]">{recommendation.solutionDescription}</p>
      </motion.div>

      {/* Recommendation Card */}
      <Card className="p-8 rounded-3xl bg-[#111111] border border-[#242424] mb-6 shadow-2xl">
        <div className="text-center mb-6">
          <span className="text-3xl mb-2 block">{businessEmoji}</span>
          <h4 className="text-lg sm:text-xl font-bold text-[#F5F5F5]">{businessLabel} Business</h4>
          <span className="text-xs font-mono text-[#B6FF00] tracking-wider uppercase mt-1 block">
            {recommendation.solutionTitle}
          </span>
        </div>

        {/* Features */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="space-y-2.5 border-t border-[#1e1e1e] pt-6"
        >
          {recommendation.recommendedFeatures.map((feat, i) => (
            <motion.div
              key={feat}
              variants={staggerItem}
              transition={{ delay: 0.2 + i * 0.05 }}
              className="flex items-center gap-3 py-1"
            >
              <div className="w-5 h-5 rounded-full bg-[#172600] border border-[#B6FF00]/40 flex items-center justify-center shrink-0">
                <Check className="w-3 h-3 text-[#B6FF00]" />
              </div>
              <span className="text-xs sm:text-sm text-[#F5F5F5]">{feat}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Goal */}
        <div className="mt-6 pt-5 border-t border-[#1e1e1e] text-center">
          <p className="text-[10px] text-[#929292] uppercase tracking-widest font-mono mb-1">Target Commercial Goal</p>
          <p className="text-sm font-semibold text-[#F5F5F5]">{goalLabel}</p>
        </div>
      </Card>

      {/* Project Summary */}
      <Card className="p-6 rounded-2xl bg-[#0a0a0a] border border-[#242424] mb-8">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#1c1c1c]">
          <h4 className="text-xs font-mono font-bold tracking-widest uppercase text-[#929292]">Project Specifications</h4>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
          <SummaryRow label="Business" value={businessLabel} onEdit={() => onEdit(1)} />
          <SummaryRow label="Project" value={recommendation.projectLabel} onEdit={() => onEdit(2)} />
          <SummaryRow label="Goal" value={goalLabel} onEdit={() => onEdit(4)} />
          <SummaryRow label="Status" value={statusLabel} onEdit={() => onEdit(5)} />
        </div>
      </Card>

      {/* CTA Block */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="text-center"
      >
        <h4 className="text-xl font-bold text-[#F5F5F5] mb-2">Ready to bring this to life?</h4>
        <p className="text-xs sm:text-sm text-[#929292] mb-6">
          Connect directly with our engineering team to review architecture and delivery timelines.
        </p>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          id="experience-cta-whatsapp"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#B6FF00] hover:bg-[#CCFF40] text-[#050505] font-extrabold text-xs font-mono tracking-wider uppercase transition-all duration-200 shadow-lg shadow-[#B6FF00]/15 hover:scale-[1.02] cursor-pointer"
        >
          <span>Discuss My Project</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>

        <div className="mt-4">
          <button
            onClick={() => onEdit(1)}
            type="button"
            className="text-xs font-mono text-[#929292] hover:text-[#F5F5F5] transition-colors cursor-pointer inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Modify Selection Answers</span>
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function SummaryRow({ label, value, onEdit }: { label: string; value: string; onEdit: () => void }) {
  return (
    <div className="flex items-start justify-between gap-2 p-2 rounded-lg bg-[#111111]">
      <div>
        <p className="text-[10px] text-[#737373] uppercase tracking-wider">{label}</p>
        <p className="text-xs text-[#F5F5F5] font-medium mt-0.5">{value}</p>
      </div>
      <button
        onClick={onEdit}
        type="button"
        className="text-[#929292] hover:text-[#B6FF00] transition-colors cursor-pointer p-1"
        aria-label={`Edit ${label}`}
      >
        <Pencil className="w-3 h-3" />
      </button>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════
export function BuildDigitalExperience() {
  const [view, setView] = useState<'intro' | 'steps' | 'result'>('intro');
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<ExperienceAnswers>({ ...initialAnswers, contact: { ...initialContact } });
  const [contactErrors, setContactErrors] = useState<Record<string, string>>({});

  // ─── Handlers ───
  const handleSingleSelect = useCallback((field: 'businessType' | 'goal' | 'currentStatus', id: string) => {
    setAnswers((prev) => ({ ...prev, [field]: prev[field] === id ? null : id }));
  }, []);

  const handleMultiSelect = useCallback((field: 'projectTypes' | 'features', id: string) => {
    setAnswers((prev) => ({
      ...prev,
      [field]: prev[field].includes(id)
        ? prev[field].filter((x: string) => x !== id)
        : [...prev[field], id],
    }));
  }, []);

  const handleContactChange = useCallback((field: string, value: string) => {
    setAnswers((prev) => ({ ...prev, contact: { ...prev.contact, [field]: value } }));
    setContactErrors((prev) => ({ ...prev, [field]: '' }));
  }, []);

  // ─── Validation ───
  const validateContact = useCallback((): boolean => {
    const errs: Record<string, string> = {};
    const { name, whatsapp, email, website } = answers.contact;

    if (!name.trim() || name.trim().length < 2) errs.name = 'Please enter your name';
    if (!whatsapp.trim() || whatsapp.replace(/\D/g, '').length < 7) errs.whatsapp = 'Please enter a valid WhatsApp number';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errs.email = 'Please enter a valid email';
    if (website.trim() && !/^https?:\/\/.+\..+/.test(website.trim())) errs.website = 'Please enter a valid URL (https://...)';

    setContactErrors(errs);
    return Object.keys(errs).length === 0;
  }, [answers.contact]);

  // ─── Can Continue? ───
  const canContinue = useMemo(() => {
    switch (step) {
      case 1: return answers.businessType !== null;
      case 2: return answers.projectTypes.length > 0;
      case 3: return answers.features.length > 0;
      case 4: return answers.goal !== null;
      case 5: return answers.currentStatus !== null;
      case 6: return true;
      default: return false;
    }
  }, [step, answers]);

  const handleContinue = useCallback(() => {
    if (step === TOTAL_STEPS) {
      if (!validateContact()) return;
      setView('result');
    } else {
      setStep((s) => s + 1);
    }
  }, [step, validateContact]);

  const handleBack = useCallback(() => {
    if (step > 1) setStep((s) => s - 1);
    else setView('intro');
  }, [step]);

  const handleEditFromResult = useCallback((targetStep: number) => {
    setView('steps');
    setStep(targetStep);
  }, []);

  const recommendation: Recommendation = useMemo(
    () => generateRecommendation(answers),
    [answers]
  );

  const renderStepOptions = () => {
    switch (step) {
      case 1:
        return (
          <motion.div variants={staggerContainer} initial="initial" animate="animate" className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {businessTypes.map((opt) => (
              <OptionCard key={opt.id} option={opt} selected={answers.businessType === opt.id} onSelect={(id) => handleSingleSelect('businessType', id)} />
            ))}
          </motion.div>
        );
      case 2:
        return (
          <motion.div variants={staggerContainer} initial="initial" animate="animate" className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {projectTypes.map((opt) => (
              <OptionCard key={opt.id} option={opt} selected={answers.projectTypes.includes(opt.id)} onSelect={(id) => handleMultiSelect('projectTypes', id)} />
            ))}
          </motion.div>
        );
      case 3:
        return (
          <motion.div variants={staggerContainer} initial="initial" animate="animate" className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {features.map((opt) => (
              <OptionCard key={opt.id} option={opt} selected={answers.features.includes(opt.id)} onSelect={(id) => handleMultiSelect('features', id)} />
            ))}
          </motion.div>
        );
      case 4:
        return (
          <motion.div variants={staggerContainer} initial="initial" animate="animate" className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {goals.map((opt) => (
              <OptionCard key={opt.id} option={opt} selected={answers.goal === opt.id} onSelect={(id) => handleSingleSelect('goal', id)} />
            ))}
          </motion.div>
        );
      case 5:
        return (
          <motion.div variants={staggerContainer} initial="initial" animate="animate" className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg mx-auto">
            {currentStatuses.map((opt) => (
              <OptionCard key={opt.id} option={opt} selected={answers.currentStatus === opt.id} onSelect={(id) => handleSingleSelect('currentStatus', id)} />
            ))}
          </motion.div>
        );
      case 6:
        return (
          <ContactForm contact={answers.contact} errors={contactErrors} onChange={handleContactChange} />
        );
      default:
        return null;
    }
  };

  return (
    <section
      id="build-experience"
      className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 overflow-hidden scroll-mt-20 border-t border-[#161616]"
    >
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[350px] bg-[#172600]/20 rounded-full blur-[200px] pointer-events-none" />

      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111] border border-[#242424] text-[11px] font-mono tracking-widest text-[#B6FF00] uppercase mb-4"
        >
          <span>INTERACTIVE PLANNER</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-5xl font-black tracking-tight text-[#F5F5F5] leading-tight"
        >
          Plan your project{' '}
          <span className="text-[#B6FF00]">in 60 seconds.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-4 text-sm sm:text-base text-[#929292] max-w-xl mx-auto leading-relaxed"
        >
          Answer 5 quick questions about your business and goals. We&apos;ll configure a tailored digital solution architecture.
        </motion.p>
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 max-w-3xl mx-auto">
        <AnimatePresence mode="wait">
          {/* ─── INTRO ─── */}
          {view === 'intro' && (
            <motion.div key="intro" {...fadeSlide}>
              <Card className="p-8 sm:p-12 rounded-3xl bg-[#111111] border border-[#242424] text-center shadow-2xl relative overflow-hidden">
                <div className="w-16 h-16 rounded-2xl bg-[#161616] border border-[#242424] flex items-center justify-center text-[#B6FF00] mx-auto mb-6 shadow-[0_0_20px_rgba(182,255,0,0.15)]">
                  <Sparkles className="w-8 h-8" />
                </div>

                <h3 className="text-2xl font-bold text-[#F5F5F5] mb-3">
                  Let&apos;s shape your digital product
                </h3>
                <p className="text-sm text-[#929292] max-w-md mx-auto mb-8 leading-relaxed">
                  Identify the exact technologies, feature sets, and conversion workflows recommended for your business model.
                </p>

                <button
                  onClick={() => setView('steps')}
                  type="button"
                  id="experience-start-button"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#B6FF00] hover:bg-[#CCFF40] text-[#050505] font-extrabold text-xs font-mono tracking-wider uppercase transition-all duration-200 shadow-lg shadow-[#B6FF00]/15 hover:scale-[1.02] cursor-pointer"
                >
                  <span>Start Guided Planner</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <p className="mt-5 text-[10px] font-mono text-[#929292] tracking-wider uppercase">Takes about 60 seconds • No commitment</p>
              </Card>
            </motion.div>
          )}

          {/* ─── STEPS ─── */}
          {view === 'steps' && (
            <motion.div key={`step-${step}`} {...fadeSlide}>
              <ProgressBar step={step} total={TOTAL_STEPS} />

              <div className="text-center mb-8">
                <h3 className="text-xl sm:text-2xl font-bold text-[#F5F5F5] mb-2">
                  {stepTitles[step]}
                </h3>
                <p className="text-xs sm:text-sm text-[#929292] whitespace-pre-line">
                  {stepSubtitles[step]}
                </p>
              </div>

              {/* Step Options */}
              {renderStepOptions()}

              {/* Navigation */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-[#242424]">
                <button
                  onClick={handleBack}
                  type="button"
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#929292] hover:text-[#F5F5F5] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>

                <button
                  onClick={handleContinue}
                  disabled={!canContinue}
                  type="button"
                  className={`inline-flex items-center gap-2 px-7 py-3 rounded-xl font-mono text-xs font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                    canContinue
                      ? 'bg-[#B6FF00] hover:bg-[#CCFF40] text-[#050505] shadow-lg shadow-[#B6FF00]/15 hover:scale-[1.02]'
                      : 'bg-[#161616] text-[#555555] border border-[#242424] cursor-not-allowed'
                  }`}
                >
                  <span>{step === TOTAL_STEPS ? 'Generate My Plan' : 'Continue'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          )}

          {/* ─── RESULT ─── */}
          {view === 'result' && (
            <motion.div key="result" {...fadeSlide}>
              <ExperienceResult
                answers={answers}
                recommendation={recommendation}
                onEdit={handleEditFromResult}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

export default BuildDigitalExperience;
