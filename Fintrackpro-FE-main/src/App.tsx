import React, { useState } from 'react';
import { Navigation, Tab } from './components/Navigation';
import { Dashboard } from './components/Dashboard';
import { motion, AnimatePresence } from 'framer-motion';
export function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-mint-200 selection:text-mint-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Navigation activeTab={activeTab} onTabChange={setActiveTab} />

        <main className="max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' &&
            <motion.div
              key="dashboard"
              initial={{
                opacity: 0,
                x: -20
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              exit={{
                opacity: 0,
                x: 20
              }}
              transition={{
                duration: 0.3
              }}>

                <Dashboard />
              </motion.div>
            }

            {activeTab !== 'dashboard' &&
            <motion.div
              key="placeholder"
              initial={{
                opacity: 0,
                scale: 0.95
              }}
              animate={{
                opacity: 1,
                scale: 1
              }}
              exit={{
                opacity: 0,
                scale: 0.95
              }}
              className="flex flex-col items-center justify-center min-h-[60vh] text-center p-8">

                <div className="w-24 h-24 bg-mint-100 rounded-full flex items-center justify-center mb-6 animate-bounce-soft">
                  <span className="text-4xl">🚧</span>
                </div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">
                  Coming Soon!
                </h2>
                <p className="text-slate-500 max-w-md">
                  We're still building the {activeTab} view. Head back to the
                  dashboard to see the live demo!
                </p>
                <button
                onClick={() => setActiveTab('dashboard')}
                className="mt-8 px-6 py-3 bg-slate-900 text-white rounded-xl font-bold shadow-lg hover:bg-slate-800 hover:shadow-xl transition-all active:scale-95">

                  Back to Dashboard
                </button>
              </motion.div>
            }
          </AnimatePresence>
        </main>
      </div>
    </div>);

}