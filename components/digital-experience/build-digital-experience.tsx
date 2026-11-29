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
      className={`relative flex flex-col items-start gap-1.5 p-4 sm:p-5 rounded-xl border text-left transition-all duration-200 cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 ${
        selected
          ? 'border-blue-500/50 bg-blue-950/20 shadow-[0_0_20px_rgba(59,130,246,0.1)]'
          : 'border-zinc-800 bg-zinc-950/30 hover:border-zinc-700 hover:bg-zinc-900/40 hover:-translate-y-0.5'
      }`}
    >
      {/* Check indicator */}
      {selected && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center"
        >
          <Check className="w-3 h-3 text-white" />
        </motion.div>
      )}

      <span className="text-lg sm:text-xl">{option.emoji}</span>
      <span className={`text-xs sm:text-sm font-semibold tracking-wide ${selected ? 'text-blue-300' : 'text-white group-hover:text-blue-400'} transition-colors duration-200`}>
        {option.label}
      </span>
      <span className="text-[10px] sm:text-xs text-neutral-500 leading-snug">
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
        <span className="text-[10px] sm:text-xs font-semibold tracking-widest uppercase text-neutral-500">
          Step {step} of {total}
        </span>
      </div>
      <div className="w-full h-1.5 rounded-full bg-zinc-800 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-linear-to-r from-blue-500 to-purple-500"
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
    `w-full px-4 py-3 rounded-xl bg-zinc-900/60 border text-sm text-white placeholder-zinc-600 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 ${
      errors[field] ? 'border-red-500/50' : 'border-zinc-800 hover:border-zinc-700'
    }`;

  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="w-full max-w-md mx-auto space-y-4"
    >
      {/* Name */}
      <motion.div variants={staggerItem}>
        <label htmlFor="exp-name" className="block text-xs font-semibold text-neutral-400 mb-1.5 tracking-wide">
          Name *
        </label>
        <input
          id="exp-name"
          type="text"
          value={contact.name}
          onChange={(e) => onChange('name', e.target.value)}
          placeholder="Your name"
          className={inputClasses('name')}
          autoComplete="name"
        />
        {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
      </motion.div>

      {/* WhatsApp */}
      <motion.div variants={staggerItem}>
        <label htmlFor="exp-whatsapp" className="block text-xs font-semibold text-neutral-400 mb-1.5 tracking-wide">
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
        {errors.whatsapp && <p className="mt-1 text-xs text-red-400">{errors.whatsapp}</p>}
      </motion.div>

      {/* Email */}
      <motion.div variants={staggerItem}>
        <label htmlFor="exp-email" className="block text-xs font-semibold text-neutral-400 mb-1.5 tracking-wide">
          Email *
        </label>
        <input
          id="exp-email"
          type="email"
          value={contact.email}
          onChange={(e) => onChange('email', e.target.value)}
          placeholder="you@example.com"
          className={inputClasses('email')}
          autoComplete="email"
        />
        {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
      </motion.div>

      {/* Website (optional) */}
      <motion.div variants={staggerItem}>
        <label htmlFor="exp-website" className="block text-xs font-semibold text-neutral-400 mb-1.5 tracking-wide">
          Current Website URL <span className="text-neutral-600">(optional)</span>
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
        {errors.website && <p className="mt-1 text-xs text-red-400">{errors.website}</p>}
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
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-950/30 border border-blue-500/20 text-[10px] font-semibold text-blue-400 tracking-wider uppercase mb-4">
          <Sparkles className="w-3 h-3" />
          YOUR TECHIE GUYS PLAN
        </div>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
          Here&apos;s what we&apos;d recommend
        </h3>
        <p className="text-sm text-neutral-400">{recommendation.solutionDescription}</p>
      </motion.div>

      {/* Recommendation Card */}
      <Card className="glass-panel premium-glowing-card border border-zinc-800 bg-zinc-950/30 rounded-2xl p-6 sm:p-8 mb-6">
        <div className="text-center mb-6">
          <span className="text-3xl mb-2 block">{businessEmoji}</span>
          <h4 className="text-lg sm:text-xl font-bold text-white">{businessLabel} Business</h4>
          <p className="text-xs text-neutral-500 mt-1">Recommended Solution</p>
        </div>

        <div className="text-center mb-6">
          <span className="text-base sm:text-lg font-bold text-gradient-primary">{recommendation.solutionTitle}</span>
        </div>

        {/* Features */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="space-y-2 border-t border-zinc-800/60 pt-5"
        >
          {recommendation.recommendedFeatures.map((feat, i) => (
            <motion.div
              key={feat}
              variants={staggerItem}
              transition={{ delay: 0.2 + i * 0.06 }}
              className="flex items-center gap-2.5 py-1.5"
            >
              <div className="w-5 h-5 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                <Check className="w-3 h-3 text-blue-400" />
              </div>
              <span className="text-sm text-neutral-300">{feat}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Goal */}
        <div className="mt-6 pt-5 border-t border-zinc-800/60 text-center">
          <p className="text-[10px] text-neutral-600 uppercase tracking-widest font-semibold mb-1">Your Primary Goal</p>
          <p className="text-sm font-semibold text-white">{goalLabel}</p>
        </div>
      </Card>

      {/* Project Summary */}
      <Card className="glass-panel border border-zinc-800 bg-zinc-950/20 rounded-2xl p-5 sm:p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-xs font-bold tracking-widest uppercase text-neutral-500">Your Project Summary</h4>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <SummaryRow label="Business" value={businessLabel} onEdit={() => onEdit(1)} />
          <SummaryRow label="Project" value={recommendation.projectLabel} onEdit={() => onEdit(2)} />
          <SummaryRow label="Goal" value={goalLabel} onEdit={() => onEdit(4)} />
          <SummaryRow label="Current Status" value={statusLabel} onEdit={() => onEdit(5)} />
        </div>
      </Card>

      {/* CTA Block */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="text-center"
      >
        <h4 className="text-lg sm:text-xl font-bold text-white mb-2">Ready to build it?</h4>
        <p className="text-sm text-neutral-400 mb-6">
          Let&apos;s turn your idea into a digital experience.
        </p>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          id="experience-cta-whatsapp"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm tracking-wide transition-all duration-200 shadow-lg shadow-blue-600/20 hover:shadow-blue-500/30 hover:-translate-y-0.5 cursor-pointer"
        >
          <span>Discuss My Project</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>

        <div className="mt-4">
          <button
            onClick={() => onEdit(1)}
            type="button"
            className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors cursor-pointer inline-flex items-center gap-1"
          >
            <ArrowLeft className="w-3 h-3" />
            Edit My Answers
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function SummaryRow({ label, value, onEdit }: { label: string; value: string; onEdit: () => void }) {
  return (
    <div className="flex items-start justify-between gap-2">
      <div>
        <p className="text-[10px] text-neutral-600 uppercase tracking-wider font-semibold">{label}</p>
        <p className="text-sm text-neutral-300 font-medium">{value}</p>
      </div>
      <button
        onClick={onEdit}
        type="button"
        className="text-neutral-600 hover:text-blue-400 transition-colors cursor-pointer shrink-0 p-1"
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
      case 6: return true; // validated on continue click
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

  // ─── Step Content ───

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

  // ═══════════════════════════════════════════════════════════════
  // RENDER
  // ═══════════════════════════════════════════════════════════════

  return (
    <section
      id="build-experience"
      className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 overflow-hidden scroll-mt-20"
    >
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-100 bg-purple-500/5 rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-100 h-100 bg-blue-500/5 rounded-full blur-[160px] pointer-events-none" />

      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold tracking-wider text-blue-500 uppercase mb-3"
        >
          PLAN YOUR PROJECT
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white"
        >
          Build Your Digital
          <br />
          <span className="text-gradient-primary">Experience.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-4 text-base sm:text-lg text-neutral-400 max-w-2xl mx-auto leading-relaxed"
        >
          Tell us about your business and what you want to build. We&apos;ll help you identify the right digital solution.
        </motion.p>
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 max-w-3xl mx-auto">
        <AnimatePresence mode="wait">
          {/* ─── INTRO ─── */}
          {view === 'intro' && (
            <motion.div key="intro" {...fadeSlide}>
              <Card className="glass-panel premium-glowing-card border border-zinc-800 bg-zinc-950/30 rounded-2xl p-8 sm:p-12 text-center">
                <div className="absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-transparent via-blue-500/30 to-transparent" />

                <Sparkles className="w-8 h-8 text-blue-400 mx-auto mb-5 opacity-60" />

                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                  Let&apos;s plan your project
                </h3>
                <p className="text-sm sm:text-base text-neutral-400 max-w-md mx-auto mb-8 leading-relaxed">
                  Tell us what you&apos;re trying to achieve. We&apos;ll help shape the right solution for your business.
                </p>

                <button
                  onClick={() => setView('steps')}
                  type="button"
                  id="experience-start-button"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm tracking-wide transition-all duration-200 shadow-lg shadow-blue-600/20 hover:shadow-blue-500/30 hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>Start Planning</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <p className="mt-5 text-[10px] text-neutral-600 tracking-wide">Takes about 60 seconds</p>
              </Card>
            </motion.div>
          )}

          {/* ─── STEPS ─── */}
          {view === 'steps' && (
            <motion.div key={`step-${step}`} {...fadeSlide}>
              <ProgressBar step={step} total={TOTAL_STEPS} />

              <div className="text-center mb-8">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  {stepTitles[step]}
                </h3>
                <p className="text-sm text-neutral-400 whitespace-pre-line">
                  {stepSubtitles[step]}
                </p>
              </div>

              {/* Step Options */}
              {renderStepOptions()}

              {/* Navigation */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-zinc-800/50">
                <button
                  onClick={handleBack}
                  type="button"
                  className="inline-flex items-center gap-1.5 text-sm text-neutral-500 hover:text-neutral-300 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>

                <button
                  onClick={handleContinue}
                  disabled={!canContinue}
                  type="button"
                  className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm tracking-wide transition-all duration-200 cursor-pointer ${
                    canContinue
                      ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20 hover:-translate-y-0.5'
                      : 'bg-zinc-800 text-zinc-600 cursor-not-allowed'
                  }`}
                >
                  <span>{step === TOTAL_STEPS ? 'See My Plan' : 'Continue'}</span>
                  <ArrowRight className="w-4 h-4" />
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
