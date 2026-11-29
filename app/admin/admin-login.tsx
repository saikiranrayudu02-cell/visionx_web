'use client';

import React, { useActionState } from 'react';
import { motion } from 'framer-motion';
import { Lock, AlertCircle, Loader2, User } from 'lucide-react';
import { loginAdmin, LoginResponse } from '@/app/actions/admin';

const initialState: LoginResponse = {};

const inputCls =
  'w-full pl-10 pr-4 py-3 rounded-xl bg-[#161616] border text-sm text-[#F5F5F5] ' +
  'border-[#242424] hover:border-[#353535] ' +
  'placeholder:text-[#555555] ' +
  'transition-all duration-200 ' +
  'focus:outline-none focus:ring-1 focus:ring-[#B6FF00] focus:border-[#B6FF00]';

const btnCls =
  'w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl ' +
  'transition-all duration-200 font-bold text-xs font-mono uppercase tracking-wider cursor-pointer ' +
  'bg-[#B6FF00] text-[#050505] shadow-lg shadow-[#B6FF00]/15 ' +
  'hover:bg-[#CCFF40] hover:scale-[1.01] active:scale-95 ' +
  'disabled:bg-[#161616] disabled:text-[#555555] disabled:cursor-not-allowed';

export function AdminLogin() {
  const [state, formAction, isPending] = useActionState(loginAdmin, initialState);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050505] px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#172600]/25 rounded-full blur-[160px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-8">
          <span className="text-xl font-extrabold tracking-wider text-[#F5F5F5]">
            TECHIE<span className="text-[#B6FF00]">GUYS</span>
          </span>
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#F5F5F5]">
            Admin Portal Access
          </h2>
          <p className="mt-2 text-xs text-[#929292]">
            Enter authorized credentials to access leads and telemetry.
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-[#111111] border border-[#242424] shadow-2xl relative overflow-hidden">
          <form action={formAction} className="space-y-4">
            <div>
              <label htmlFor="admin-username" className="block text-xs font-mono uppercase tracking-wider text-[#929292] mb-1.5">
                Username
              </label>
              <div className="relative">
                <input
                  id="admin-username"
                  name="username"
                  type="text"
                  required
                  placeholder="admin"
                  className={inputCls}
                />
                <User className="w-4 h-4 text-[#737373] absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div>
              <label htmlFor="admin-password" className="block text-xs font-mono uppercase tracking-wider text-[#929292] mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  name="password"
                  type="password"
                  required
                  placeholder="••••••••"
                  className={inputCls}
                />
                <Lock className="w-4 h-4 text-[#737373] absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {state.error && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-mono">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{state.error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isPending}
              className={btnCls}
            >
              {isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#050505]" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <span>Access Dashboard</span>
              )}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
