import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { generateFirePlan } from '../lib/openai';
import { ShieldAlert, TrendingUp, Receipt, Target, Flame, Layers, Clock } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 30 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
};

const FireResults = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchFirePlan = async () => {
      if (!location.state || !location.state.fireData) {
         navigate('/fire');
         return;
      }
      try {
        const result = await generateFirePlan(location.state.fireData);
        setData(result);
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchFirePlan();
  }, [location, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen animate-gradient-bg flex flex-col items-center justify-center p-6 text-center">
        <motion.div 
           animate={{ rotate: 360 }} 
           transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
           className="w-24 h-24 border-[6px] border-white/40 border-t-[#00B27A] rounded-full shadow-xl mb-10"
        />
        <motion.h2 
           initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
           className="text-4xl font-black text-gray-900 mb-4 tracking-tight shadow-sm mix-blend-multiply"
        >
          Simulating Your FIRE Engine...
        </motion.h2>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-xl text-gray-700 font-semibold bg-white/50 backdrop-blur-md px-6 py-2 rounded-full border border-white">
          Executing Monte Carlo inflation algorithms...
        </motion.p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen animate-gradient-bg flex flex-col items-center justify-center p-6 text-center">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass p-10 rounded-3xl shadow-2xl border border-red-200/50 max-w-lg">
           <div className="bg-red-50 text-red-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-red-100">
             <ShieldAlert className="w-10 h-10" />
           </div>
          <h2 className="text-3xl font-black text-gray-900 mb-4">Calculation Failed</h2>
          <p className="text-gray-700 font-medium mb-8 leading-relaxed">
            Our specialized FIRE AI couldn't process this request. Please check your API key and try again.
          </p>
          <motion.button 
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/fire')} 
            className="bg-gradient-to-r from-[#00B27A] to-teal-500 text-white px-8 py-4 rounded-full font-bold shadow-lg transition w-full"
          >
            Restart Planner
          </motion.button>
        </motion.div>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="min-h-screen bg-[#F8F9FA] py-12 px-4 sm:px-6 lg:px-8 animate-gradient-bg overflow-hidden">
      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="max-w-6xl mx-auto space-y-8">
        
        <motion.div variants={itemVariants} className="glass rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.05)] border border-white p-8 md:p-12 text-center md:text-left flex flex-col md:flex-row items-center md:items-start justify-between">
          <div className="flex-1 md:pr-10">
            <div className="flex items-center justify-center md:justify-start mb-6">
               <motion.div animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="bg-orange-100 p-3 rounded-full mr-4 shadow-sm border border-white">
                 <Flame className="w-8 h-8 text-orange-500" />
               </motion.div>
               <h1 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tight">Your FIRE Masterplan</h1>
            </div>
            <p className="text-xl text-gray-700 font-bold leading-relaxed mb-6 mix-blend-multiply bg-white/40 p-4 rounded-2xl border border-white">
               {data.summary}
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-4 w-full md:w-auto mt-6 md:mt-0">
             <motion.div whileHover={{ scale: 1.05 }} className="bg-gradient-to-br from-[#E6F7F1] to-white p-6 rounded-3xl flex flex-col items-center justify-center text-center shadow-lg border border-[#00B27A]/20">
               <p className="text-[#00B27A] font-bold text-sm tracking-widest uppercase mb-2">Target Corpus</p>
               <span className="text-3xl md:text-5xl font-black text-gray-900 drop-shadow-sm">{data.fireCorpusNeeded}</span>
             </motion.div>
             <motion.div whileHover={{ scale: 1.05 }} className="bg-gradient-to-br from-[#f0f9ff] to-white p-6 rounded-3xl flex flex-col items-center justify-center text-center shadow-lg border border-blue-500/20">
               <p className="text-blue-600 font-bold text-sm tracking-widest uppercase mb-2">Req. SIP/mo</p>
               <span className="text-3xl md:text-5xl font-black text-gray-900 drop-shadow-sm">{data.monthlySipRequired}</span>
             </motion.div>
          </div>
        </motion.div>

        <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <motion.div variants={itemVariants} whileHover={{ y: -5 }} className="glass p-8 rounded-3xl shadow-lg border border-white flex flex-col h-full">
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 w-16 mb-6">
                <Layers className="w-8 h-8 text-[#00B27A]" />
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">Asset Allocation</h3>
              <ul className="space-y-4 mt-2 flex-1">
                <li className="flex justify-between font-bold text-lg text-gray-600 border-b border-gray-200/50 pb-2"><span>Equity</span> <span className="text-[#00B27A]">{data.assetAllocation?.equity}</span></li>
                <li className="flex justify-between font-bold text-lg text-gray-600 border-b border-gray-200/50 pb-2"><span>Debt</span> <span className="text-blue-600">{data.assetAllocation?.debt}</span></li>
                <li className="flex justify-between font-bold text-lg text-gray-600 pb-2"><span>Gold/Alt</span> <span className="text-orange-500">{data.assetAllocation?.gold}</span></li>
              </ul>
           </motion.div>
           
           <motion.div variants={itemVariants} whileHover={{ y: -5 }} className="glass p-8 rounded-3xl shadow-lg border border-white flex flex-col h-full">
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 w-16 mb-6">
                <ShieldAlert className="w-8 h-8 text-[#00B27A]" />
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">Defense & Taxes</h3>
              <div className="space-y-6 text-gray-700 text-sm flex-1 leading-relaxed font-semibold">
                <div className="bg-white/50 p-4 rounded-2xl border border-white shadow-sm">
                  <span className="text-gray-500 uppercase tracking-widest text-xs block mb-1">Emergency Fund</span> 
                  <span className="text-xl font-black text-gray-900">{data.emergencyFundTarget}</span>
                </div>
                <div className="bg-white/50 p-4 rounded-2xl border border-white shadow-sm">
                  <span className="text-gray-500 uppercase tracking-widest text-xs block mb-1">Insurance Check</span> 
                  {data.insuranceGaps}
                </div>
                <div className="bg-[#E6F7F1]/50 p-4 rounded-2xl border border-[#00B27A]/20 shadow-sm">
                  <span className="text-[#00B27A] uppercase tracking-widest text-xs block mb-1">Tax Strategy</span> 
                  {data.taxSavingMoves}
                </div>
              </div>
           </motion.div>

           <motion.div variants={itemVariants} whileHover={{ y: -5 }} className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-3xl shadow-xl flex flex-col h-full justify-center text-center">
              <Target className="w-16 h-16 text-[#00B27A] mx-auto mb-6" />
              <h3 className="text-3xl font-black text-white mb-4 tracking-tight">The Golden Rule</h3>
              <p className="text-gray-300 font-medium text-lg leading-relaxed">
                Stay disciplined with your mapped SIP increments. Avoid lifestyle inflation. Let compounding do the heavy lifting today, so you don't have to tomorrow.
              </p>
           </motion.div>
        </motion.div>

        <motion.div variants={itemVariants} className="glass rounded-3xl shadow-xl border border-white p-8 md:p-12">
           <h3 className="text-4xl font-black text-gray-900 mb-12 flex items-center tracking-tight">
             <div className="bg-[#00B27A] p-3 rounded-xl shadow-md border border-white mr-4"><Clock className="w-8 h-8 text-white" /></div> 
             Timeline Roadmap
           </h3>
           <div className="space-y-12 relative before:absolute before:inset-0 before:ml-[1.4rem] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-1 before:bg-gradient-to-b before:from-[#00B27A] before:via-[#00B27A]/50 before:to-transparent">
              {data.timelineRoadmap?.map((milestone, idx) => (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ type: "spring", delay: idx * 0.15 }}
                  key={idx} 
                  className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-full border-4 border-white bg-[#00B27A] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-lg z-10">
                     <span className="text-white font-black text-lg">{idx + 1}</span>
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] p-8 rounded-3xl bg-white border border-gray-100 shadow-[0_10px_30px_rgba(0,0,0,0.05)] transition-all hover:shadow-xl hover:-translate-y-2 cursor-default">
                    <span className="font-black text-[#00B27A] text-sm tracking-widest uppercase block mb-3 opacity-90">{milestone.phase}</span>
                    <h4 className="font-black text-2xl text-gray-900 mb-3 tracking-tight">{milestone.action}</h4>
                    <p className="text-gray-600 font-semibold leading-relaxed text-lg">{milestone.details}</p>
                  </div>
                </motion.div>
              ))}
           </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default FireResults;
