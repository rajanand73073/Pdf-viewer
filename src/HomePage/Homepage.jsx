import React from 'react'
import { motion } from "framer-motion";
import { FileText, Sparkles, Filter, ArrowRight } from "lucide-react";
import {Link} from 'react-router-dom';


const Homepage = () => {

function FeatureCard({ title, desc, icon }) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      className="bg-white rounded-2xl p-4 shadow-md border border-gray-100 flex gap-3"
    >
      <div className="mt-1">{icon}</div>
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-1">{title}</h3>
        <p className="text-xs text-gray-600 leading-relaxed">{desc}</p>
      </div>
    </motion.div>
  );
}
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200 flex flex-col">
      <header className="w-full flex items-center justify-between px-8 py-4">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center shadow-md">
            <FileText className="w-5 h-5 text-white" />
          </div>

          <a href='/'>
          <span className="font-semibold text-lg tracking-tight">
            PDF<span className="text-blue-600">Scope</span>
          </span>
          </a>
        </div>

      </header>

      {/* Main content */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 pt-4 pb-16">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mb-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 shadow-sm text-xs font-medium text-gray-600 mb-4">
            <Sparkles className="w-4 h-4 text-yellow-500" />
            Auto-detect PDFs in your workspace
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-4">
            A clean dashboard for all{" "}
            <span className="text-blue-600">project PDFs</span>
          </h1>

          <p className="text-gray-600 text-base md:text-lg mb-8">
            PDFScope scans your current project folder, finds every{" "}
            <span className="font-medium">.pdf</span> file, and displays them in
            a minimal, animated interface. Perfect for documentation, reports,
            and project assets.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to ="/pdf-dashboard">
              <button className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-blue-600 text-white font-semibold text-sm shadow-lg hover:bg-blue-700">
                Open PDF Dashboard
                <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
            
          </div>
        </motion.div>

        {/* Feature + Preview Section */}
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <FeatureCard
              title="Auto-detected file list"
              desc="No manual configuration. Your app scans the project directory and lists all .pdf files instantly."
              icon={<FileText className="w-5 h-5 text-blue-600" />}
            />
            <FeatureCard
              title="Modern animated UI"
              desc="Built with Framer Motion for smooth fades, hover effects, and subtle micro-interactions."
              icon={<Sparkles className="w-5 h-5 text-purple-500" />}
            />
            <FeatureCard
              title="Ready for filters & sorting"
              desc="Extend easily with filters (by name, date, size) and sort controls as per client needs."
              icon={<Filter className="w-5 h-5 text-emerald-500" />}
            />
          </div>

          {/* Preview card */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div className="bg-white/90 backdrop-blur rounded-3xl shadow-xl border border-gray-100 p-4 md:p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-300" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                </div>
                <span className="text-xs text-gray-500">
                  /pdf-dashboard
                </span>
              </div>

              <div className="bg-slate-50 rounded-2xl p-3 md:p-4 space-y-2">
                {["SRS_Document.pdf", "Client_Proposal_v3.pdf", "Project_Report_Final.pdf", "Meeting_Notes_12_2025.pdf"].map(
                  (file, index) => (
                    <motion.div
                      key={file}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 * index }}
                      className="flex items-center justify-between bg-white rounded-xl px-3 py-2 shadow-sm hover:shadow-md border border-gray-100 cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center">
                          <FileText className="w-4 h-4 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-800">
                            {file}
                          </p>
                          <p className="text-[11px] text-gray-500">
                            1.2 MB · Updated just now
                          </p>
                        </div>
                      </div>
                      <button className="text-xs font-medium text-blue-600 hover:underline">
                        Open
                      </button>
                    </motion.div>
                  )
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full text-center text-xs text-gray-500 pb-4">
        Built for: <span className="font-medium">PDF Scanner Workspace UI</span>
      </footer>
    </div>
  );
}


export default Homepage
