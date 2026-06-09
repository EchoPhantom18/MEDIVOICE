import {
  ArrowRight,
  DatabaseZap,
  GitCompareArrows,
  ShieldAlert,
} from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import heroImage from "../assets/medivoice-hero.png";
import SearchBar from "./SearchBar";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export default function HeroSection() {
  const navigate = useNavigate();

  function handleSearch(query) {
    navigate(`/dashboard?query=${encodeURIComponent(query)}`);
  }

  return (
    <section className="relative min-h-[calc(100vh-72px)] overflow-visible border-b border-slate-800 bg-slate-950 py-20 md:py-24">
      <img
        src={heroImage}
        alt="Medical analytics dashboard preview"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[rgba(2,6,23,0.88)] via-[rgba(2,6,23,0.78)] to-[rgba(15,23,42,0.9)]" />
      <div className="absolute inset-0 bg-slate-950/20" />
      <motion.div
        className="page-shell relative flex flex-col pt-24 md:pt-28"
        initial="hidden"
        animate="visible"
        variants={stagger}
      >
        <div className="max-w-3xl">
          <motion.div variants={fadeUp} className="mb-6 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-slate-900/70 px-3 py-2 text-sm font-semibold text-clinical-50 shadow-soft backdrop-blur-md">
            <DatabaseZap className="h-4 w-4" aria-hidden="true" />
            Crowdsourced treatment intelligence
          </motion.div>
          <motion.h1 variants={fadeUp} className="max-w-3xl text-4xl font-extrabold leading-tight text-white md:text-6xl">
            Real Patient Experiences. Structured by AI.
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-5 max-w-3xl text-lg leading-8 text-slate-200 sm:text-xl">
            Compare treatments, understand side effects, recovery timelines, costs, and source credibility from public patient discussions.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-6 flex gap-3 rounded-lg border border-amber-300/30 bg-slate-900/70 p-4 text-amber-50 shadow-soft backdrop-blur-md">
            <ShieldAlert className="mt-0.5 h-5 w-5 flex-none" aria-hidden="true" />
            <p className="font-semibold">For awareness only. Not medical advice. Always consult a qualified doctor.</p>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-6 max-w-3xl">
            <SearchBar onSearch={handleSearch} />
          </motion.div>

          <motion.div variants={fadeUp} className="mt-5 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <motion.button
              type="button"
              onClick={() => navigate("/dashboard")}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 font-semibold text-white shadow-lg shadow-emerald-950/30 transition hover:bg-emerald-500 sm:w-auto"
            >
              Explore Dashboard
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </motion.button>
            <motion.button
              type="button"
              onClick={() => navigate("/compare")}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/10 bg-slate-800 px-5 font-semibold text-white shadow-lg shadow-slate-950/30 transition hover:bg-slate-700 sm:w-auto"
            >
              Compare Treatments
              <GitCompareArrows className="h-5 w-5" aria-hidden="true" />
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
