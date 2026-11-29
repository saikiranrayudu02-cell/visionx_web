'use client';

import React, { useActionState, useEffect, useRef } from 'react';
import { motion, Variants } from 'framer-motion';
import { CheckCircle2, AlertCircle, Loader2, User, Mail, Phone, MapPin, MessageSquare, ArrowUpRight } from 'lucide-react';
import { createQuoteLead, ActionResponse } from '@/app/actions/quote';

const initialState: ActionResponse = {};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
};

const inputCls =
  'w-full pl-11 pr-4 py-3.5 rounded-xl bg-[#161616] border border-[#242424] text-sm text-[#F5F5F5] ' +
  'placeholder:text-[#555555] transition-all duration-200 ' +
  'hover:border-[#353535] focus:outline-none focus:border-[#B6FF00] focus:ring-1 focus:ring-[#B6FF00]';

const iconCls = 'w-4 h-4 transition-colors duration-200 text-[#737373] peer-focus:text-[#B6FF00] absolute left-4 top-1/2 -translate-y-1/2';

export function QuoteForm() {
  const [state, formAction, isPending] = useActionState(createQuoteLead, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success && formRef.current) {
      formRef.current.reset();
    }
  }, [state.success]);

  return (
    <div className="w-full">
      <div className="p-8 sm:p-10 rounded-3xl bg-[#111111] border border-[#242424] shadow-2xl relative overflow-hidden">
        <div className="mb-8">
          <span className="text-[10px] font-mono tracking-widest text-[#B6FF00] uppercase block mb-1">
            PROJECT INITIATION
          </span>
          <h3 className="text-2xl font-bold text-[#F5F5F5]">
            Submit a Project Brief
          </h3>
          <p className="text-xs sm:text-sm text-[#929292] mt-1">
            Provide details below and an engineer will respond with architecture options.
          </p>
        </div>

        <motion.form
          ref={formRef}
          action={formAction}
          className="space-y-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Name */}
            <motion.div variants={itemVariants} className="relative">
              <label htmlFor="quote-name" className="sr-only">Name</label>
              <div className="relative">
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
              <div className="relative">
                <input
                  id="quote-mobile"
                  name="mobile"
                  type="tel"
                  required
                  placeholder="WhatsApp / Phone"
                  className={`${inputCls} peer`}
                />
                <Phone className={iconCls} />
              </div>
            </motion.div>

            {/* Email */}
            <motion.div variants={itemVariants} className="relative">
              <label htmlFor="quote-email" className="sr-only">Email Address</label>
              <div className="relative">
                <input
                  id="quote-email"
                  name="email"
                  type="email"
                  required
                  placeholder="Corporate Email"
                  className={`${inputCls} peer`}
                />
                <Mail className={iconCls} />
              </div>
            </motion.div>

            {/* Address */}
            <motion.div variants={itemVariants} className="relative">
              <label htmlFor="quote-address" className="sr-only">Location</label>
              <div className="relative">
                <input
                  id="quote-address"
                  name="address"
                  type="text"
                  required
                  placeholder="City / Country"
                  className={`${inputCls} peer`}
                />
                <MapPin className={iconCls} />
              </div>
            </motion.div>
          </div>

          {/* Purpose */}
          <motion.div variants={itemVariants} className="relative">
            <label htmlFor="quote-purpose" className="sr-only">Project Requirements</label>
            <div className="relative">
              <textarea
                id="quote-purpose"
                name="purpose"
                required
                rows={4}
                placeholder="Briefly describe what you're building, target timeline, or reference links..."
                className={`${inputCls} peer resize-none pt-3.5`}
              />
              <MessageSquare className="w-4 h-4 text-[#737373] peer-focus:text-[#B6FF00] absolute left-4 top-4 transition-colors duration-200" />
            </div>
          </motion.div>

          {/* Feedback Messages */}
          {state.error && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="flex items-center gap-2 p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-mono">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{state.error}</span>
            </motion.div>
          )}

          {state.success && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="flex items-center gap-2 p-3.5 rounded-xl bg-[#172600] border border-[#B6FF00]/40 text-[#B6FF00] text-xs font-mono">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Inquiry received successfully. Our team will contact you shortly.</span>
            </motion.div>
          )}

          {/* Submit Button in Electric Lime */}
          <motion.div variants={itemVariants} className="pt-2">
            <button
              type="submit"
              disabled={isPending}
              className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#B6FF00] hover:bg-[#CCFF40] text-[#050505] font-extrabold text-xs font-mono tracking-wider uppercase transition-all duration-200 shadow-lg shadow-[#B6FF00]/15 hover:scale-[1.01] active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              {isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#050505]" />
                  <span>TRANSMITTING BRIEF...</span>
                </>
              ) : (
                <>
                  <span>Submit Inquiry</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </>
              )}
            </button>
          </motion.div>
        </motion.form>
      </div>
    </div>
  );
}

export default QuoteForm;
