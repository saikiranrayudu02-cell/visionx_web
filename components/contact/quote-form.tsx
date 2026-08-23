'use client';

import React, { useActionState, useEffect, useRef } from 'react';
import { motion, Variants } from 'framer-motion';
import { Sparkles, CheckCircle2, AlertCircle, Loader2, User, Mail, Phone, MapPin, MessageSquare, ArrowRight } from 'lucide-react';
import { createQuoteLead, ActionResponse } from '@/app/actions/quote';

const initialState: ActionResponse = {};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
};

// Modern, ultra-sleek input styles
const inputCls =
  'w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/[0.03] border text-sm text-white ' +
  'not-focus:border-white/10 hover:not-focus:border-white/20 hover:not-focus:bg-white/[0.05] ' +
  'placeholder:text-white/30 ' +
  'transition-all duration-300 ' +
  'focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500/50 focus:bg-blue-500/[0.02]';

const iconCls = 'w-4 h-4 transition-colors duration-300 ' + 'text-white/40 peer-focus:text-blue-400 absolute left-4 top-1/2 -translate-y-1/2';

export function QuoteForm() {
  const [state, formAction, isPending] = useActionState(createQuoteLead, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success && formRef.current) {
      formRef.current.reset();
    }
  }, [state.success]);

  return (
    <div className="w-full max-w-2xl mx-auto mt-12">
      <div className="relative group/form">
        {/* Animated background glows */}
        <div className="absolute -inset-1 bg-linear-to-r from-blue-500/20 via-purple-500/20 to-blue-500/20 rounded-3xl blur-xl opacity-50 group-hover/form:opacity-75 transition duration-1000 group-hover/form:duration-200" />
        
        <div className="relative glass-panel border border-white/10 bg-black/40 backdrop-blur-2xl rounded-3xl p-8 sm:p-10 shadow-2xl">
          
          <div className="flex flex-col items-center text-center mb-10">
            <div className="inline-flex items-center justify-center p-2 rounded-2xl bg-white/5 border border-white/10 mb-4 shadow-inner shadow-white/5">
              <Sparkles className="w-5 h-5 text-blue-400" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2">
              Start Your Project
            </h3>
            <p className="text-sm text-white/50 max-w-sm">
              Leave your details below and our technical lead will reach out to discuss your vision.
            </p>
          </div>

          <motion.form 
            ref={formRef} 
            action={formAction} 
            className="space-y-5"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Name */}
              <motion.div variants={itemVariants} className="relative">
                <label htmlFor="quote-name" className="sr-only">Name</label>
                <div className="relative group">
                  <input
                    id="quote-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Full Name"
                    className={`${inputCls} peer`}
                  />
                  <User className={iconCls} />
                </div>
              </motion.div>

              {/* Mobile */}
              <motion.div variants={itemVariants} className="relative">
                <label htmlFor="quote-mobile" className="sr-only">Mobile Number</label>
                <div className="relative group">
                  <input
                    id="quote-mobile"
                    name="mobile"
                    type="tel"
                    required
                    placeholder="Mobile Number"
                    className={`${inputCls} peer`}
                  />
                  <Phone className={iconCls} />
                </div>
              </motion.div>

              {/* Email */}
              <motion.div variants={itemVariants} className="relative">
                <label htmlFor="quote-email" className="sr-only">Email Address</label>
                <div className="relative group">
                  <input
                    id="quote-email"
                    name="email"
                    type="email"
                    required
                    placeholder="Email Address"
                    className={`${inputCls} peer`}
                  />
                  <Mail className={iconCls} />
                </div>
              </motion.div>

              {/* Address */}
              <motion.div variants={itemVariants} className="relative">
                <label htmlFor="quote-address" className="sr-only">Address / Location</label>
                <div className="relative group">
                  <input
                    id="quote-address"
                    name="address"
                    type="text"
                    required
                    placeholder="City / Location"
                    className={`${inputCls} peer`}
                  />
                  <MapPin className={iconCls} />
                </div>
              </motion.div>
            </div>

            {/* Purpose */}
            <motion.div variants={itemVariants} className="relative pt-2">
              <label htmlFor="quote-purpose" className="sr-only">Project Description</label>
              <div className="relative group">
                <textarea
                  id="quote-purpose"
                  name="purpose"
                  required
                  rows={4}
                  placeholder="Tell us about your goals, features you need, or reference websites..."
                  className={`${inputCls} peer resize-none pt-4`}
                />
                <MessageSquare className={["w-4 h-4 absolute left-4 top-5 transition-colors duration-300", "text-white/40", "peer-focus:text-blue-400"].join(" ")} />
              </div>
            </motion.div>

            {/* Messages */}
            {state.error && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="flex items-center gap-2 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{state.error}</span>
              </motion.div>
            )}

            {state.success && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="flex items-center gap-2 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Request sent successfully! We'll be in touch soon.</span>
              </motion.div>
            )}

            {/* Submit Button */}
            <motion.div variants={itemVariants} className="pt-4">
              <button
                type="submit"
                disabled={isPending}
                className="group relative w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-sm tracking-wide text-white overflow-hidden transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed hover:-translate-y-0.5 active:translate-y-0"
              >
                {/* Button Background Gradient */}
                <div className="absolute inset-0 bg-linear-to-r from-blue-600 via-indigo-500 to-purple-600 transition-all duration-500 group-hover:scale-105" />
                
                {/* Shine effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.5)_50%,transparent_75%)] bg-size-[250%_250%,100%_100%] bg-position-[200%_0,0_0] bg-no-repeat transition-all duration-1000 group-hover:bg-position-[-200%_0,0_0]" />

                <span className="relative flex items-center gap-2">
                  {isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      Send Request <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </>
                  )}
                </span>
              </button>
            </motion.div>
          </motion.form>
        </div>
      </div>
    </div>
  );
}

export default QuoteForm;
