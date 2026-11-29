'use client';

import React, { useActionState } from 'react';
import { motion } from 'framer-motion';
import { Lock, AlertCircle, Loader2, User } from 'lucide-react';
import { loginAdmin, LoginResponse } from '@/app/actions/admin';

const initialState: LoginResponse = {};

const inputCls =
  'w-full pl-10 pr-4 py-3 rounded-xl bg-zinc-900/60 border text-sm text-white ' +
  'border-zinc-800 hover:border-zinc-700 ' +
  'placeholder:text-zinc-650 ' +
  'transition-all duration-200 ' +
  'focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50';

const btnCls =
  'w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl ' +
  'transition-all duration-200 font-bold text-sm tracking-wide cursor-pointer ' +
  'bg-blue-600 text-white shadow-lg ' +
  'hover:bg-blue-500 hover:shadow-blue-500/25 hover:-translate-y-0.5 ' +
  'disabled:bg-zinc-800 disabled:text-zinc-500 disabled:translate-y-0';

export function AdminLogin() {
  const [state, formAction, isPending] = useActionState(loginAdmin, initialState);

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <span className="text-xl font-extrabold tracking-wider text-white">
            TECHIE<span className="text-blue-500"> GUYS</span>
          </span>
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-white font-sans">
            Admin Portal Access
          </h2>
          <p className="mt-2 text-xs text-neutral-400 font-sans">
            Please enter your username and password to view incoming quote leads.
          </p>
        </div>

        <div className="glass-panel border border-zinc-800 bg-zinc-950/40 rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
          <form action={formAction} className="space-y-4">
            <div>
              <label htmlFor="admin-username" className="block text-xs font-semibold text-neutral-400 mb-1.5 tracking-wide font-sans">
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
                <User className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div>
              <label htmlFor="admin-password" className="block text-xs font-semibold text-neutral-400 mb-1.5 tracking-wide font-sans">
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
                <Lock className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {state.error && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-red-950/20 border border-red-500/20 text-red-400 text-xs">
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
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verifying...</span>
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
