import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { calculateTax } from '../lib/openai';
import { ShieldAlert, IndianRupee, RotateCcw, TrendingUp, AlertCircle, CheckCircle2 } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 30 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
};

const formatCurrency = (amount) => {
  if (isNaN(amount) || amount === null || amount === undefined) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
};

// Custom Error Boundary strictly for TaxResults rendering issues
class TaxErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen pt-32 px-6 flex flex-col items-center">
          <div className="bg-red-50 text-red-500 p-10 rounded-3xl shadow-2xl max-w-4xl w-full border border-red-200">
            <h1 className="text-4xl font-black mb-4">React UI Crash</h1>
            <p className="font-bold text-lg mb-4">The exact error was:</p>
            <pre className="bg-white p-6 rounded-xl overflow-auto text-sm shadow-inner text-gray-800 border border-gray-200">
              {this.state.error?.toString()}
            </pre>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const TaxResultsInner = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const fetchTaxPlan = async () => {
      // If directly loading without answering the wizard
      if (!location.state || !location.state.taxData) {
         navigate('/tax-wizard');
         return;
      }
      try {
        const result = await calculateTax(location.state.taxData);
        if (!result) throw new Error("API returned null or undefined logic block.");
        if (isMounted) setData(result);
      } catch (err) {
        console.error("OpenAI API or Parsing Error:", err);
        if (isMounted) setErrorMsg(err.message || "Failed to parse API JSON.");
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    fetchTaxPlan();
    return () => { isMounted = false; };
  }, [location, navigate]);

  if (loading) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 text-center">
        <motion.div 
           animate={{ rotate: 360 }} 
           transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
           className="w-24 h-24 border-[6px] border-[#00B27A]/20 border-t-[#00B27A] rounded-full shadow-xl mb-10"
        />
        <motion.h2 
           initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
           className="text-4xl font-black text-gray-900 mb-4 tracking-tight drop-shadow-sm"
        >
          Calculating FY 2025-26 Taxes...
        </motion.h2>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-xl text-gray-600 font-semibold bg-white/80 backdrop-blur-md px-6 py-3 rounded-full shadow-sm border border-gray-100">
          Simulating Old vs New Regime configurations...
        </motion.p>
      </div>
    );
  }

  if (errorMsg) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 text-center">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white p-10 rounded-3xl shadow-2xl border border-red-200 max-w-lg w-full">
           <div className="bg-red-50 text-red-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-md border border-red-100">
             <ShieldAlert className="w-10 h-10" />
           </div>
          <h2 className="text-3xl font-black text-gray-900 mb-4">Calculation Failed</h2>
          <p className="text-gray-600 font-medium mb-4 leading-relaxed">
            Our specialized Tax AI couldn't process this request.
          </p>
          <pre className="bg-gray-100 p-4 rounded-xl text-xs text-left overflow-auto text-red-600 mb-8 border border-gray-200">
            {errorMsg}
          </pre>
          <motion.button 
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/tax-wizard')} 
            className="bg-gradient-to-r from-[#00B27A] to-teal-500 text-white px-8 py-4 rounded-full font-bold shadow-xl transition w-full"
          >
            Go Back & Retry
          </motion.button>
        </motion.div>
      </div>
    );
  }

  // Double fallback to ensure we never return null and render a blank screen
  if (!data) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className="text-2xl font-bold text-gray-500 animate-pulse">Waiting for AI Schema...</div>
      </div>
    );
  }

  // Safe destructuring with solid string fallbacks
  const betterRegimeRaw = String(data?.better_regime || 'new');
  const isOldBetter = betterRegimeRaw.toLowerCase().includes('old');
  const savings = Number(data?.savings) || 0;
  const bannerBgColor = savings > 0 ? 'bg-gradient-to-r from-[#00B27A] to-teal-500' : 'bg-gray-800';

  const oldRegime = data?.old_regime || {};
  const newRegime = data?.new_regime || {};
  const missedDeductions = Array.isArray(data?.missed_deductions) ? data.missed_deductions : [];
  const recommendations = Array.isArray(data?.recommendations) ? data.recommendations : [];

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 mt-16 w-full max-w-7xl mx-auto overflow-hidden">
      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-8">
        
        {/* Massive Dynamic Banner */}
        <motion.div variants={itemVariants} className={`w-full ${bannerBgColor} text-white rounded-3xl p-8 md:p-14 text-center shadow-2xl relative overflow-hidden block`}>
           <motion.div animate={{ rotate: [0, 5, -5, 0] }} transition={{ repeat: Infinity, duration: 4 }} className="absolute -top-10 -right-10 opacity-10">
              <IndianRupee className="w-64 h-64" />
           </motion.div>
           <h1 className="text-4xl md:text-7xl font-black tracking-tight mb-4 relative z-10 drop-shadow-md">
             {betterRegimeRaw.toUpperCase()} REGIME SAVES YOU
           </h1>
           <h2 className="text-6xl md:text-8xl font-black tracking-tighter text-yellow-300 relative z-10 drop-shadow-lg leading-tight">
             {formatCurrency(savings)}
           </h2>
           <p className="mt-6 text-lg md:text-xl bg-black/20 px-6 py-2 rounded-full inline-block font-semibold backdrop-blur-sm relative z-10 border border-white/20">
             {data?.summary || 'Based on your data, this is the most optimal regime structure for FY 2025-26.'}
           </p>
           <motion.button
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/tax-wizard')}
              className="absolute top-6 right-6 bg-white/20 backdrop-blur-sm border border-white/40 text-white px-4 py-2 rounded-xl flex items-center font-bold text-sm shadow-sm hover:bg-white/30 transition-colors z-20 cursor-pointer"
           >
              <RotateCcw className="w-4 h-4 mr-2" /> Recalculate
           </motion.button>
        </motion.div>

        {/* Side by Side Comparison */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          <div className={`bg-white p-8 rounded-3xl shadow-xl border-4 transition-all w-full ${isOldBetter ? 'border-[#00B27A]' : 'border-transparent'}`}>
            <h3 className="text-3xl font-black text-gray-900 mb-6 flex items-center justify-between">
              Old Regime
              {isOldBetter && <CheckCircle2 className="w-8 h-8 text-[#00B27A]" />}
            </h3>
            <div className="space-y-4">
               <div className="flex justify-between items-center py-4 border-b border-gray-100">
                 <span className="text-gray-600 font-bold text-lg">Taxable Income</span>
                 <span className="text-2xl font-black text-gray-900">{formatCurrency(oldRegime.taxable_income)}</span>
               </div>
               <div className="flex justify-between items-center py-4 border-b border-gray-100">
                 <span className="text-gray-600 font-bold text-lg">Total Deductions</span>
                 <span className="text-xl font-bold text-[#00B27A]">{formatCurrency(oldRegime.total_deductions)}</span>
               </div>
               <div className="flex justify-between items-center py-5 bg-gray-50 -mx-4 px-4 rounded-xl border border-gray-100">
                 <span className="text-gray-900 font-black text-xl">Tax Payable</span>
                 <span className="text-3xl font-black text-red-500">{formatCurrency(oldRegime.tax_payable)}</span>
               </div>
            </div>
          </div>

          <div className={`bg-white p-8 rounded-3xl shadow-xl border-4 transition-all w-full ${!isOldBetter ? 'border-[#00B27A]' : 'border-transparent'}`}>
            <h3 className="text-3xl font-black text-gray-900 mb-6 flex items-center justify-between">
              New Regime
              {!isOldBetter && <CheckCircle2 className="w-8 h-8 text-[#00B27A]" />}
            </h3>
            <div className="space-y-4">
               <div className="flex justify-between items-center py-4 border-b border-gray-100">
                 <span className="text-gray-600 font-bold text-lg">Taxable Income</span>
                 <span className="text-2xl font-black text-gray-900">{formatCurrency(newRegime.taxable_income)}</span>
               </div>
               <div className="flex justify-between items-center py-4 border-b border-gray-100 opacity-50">
                 <span className="text-gray-600 font-bold text-lg">Total Deductions</span>
                 <span className="text-xl font-bold">—</span>
               </div>
               <div className="flex justify-between items-center py-5 bg-gray-50 -mx-4 px-4 rounded-xl border border-gray-100">
                 <span className="text-gray-900 font-black text-xl">Tax Payable</span>
                 <span className="text-3xl font-black text-red-500">{formatCurrency(newRegime.tax_payable)}</span>
               </div>
            </div>
          </div>
        </motion.div>

        {/* Missed Deductions */}
        <motion.div variants={itemVariants} className="bg-white rounded-3xl shadow-xl p-8 md:p-12 w-full border border-gray-100 block">
           <h3 className="text-3xl font-black text-gray-900 mb-8 flex items-center">
             <AlertCircle className="w-8 h-8 mr-3 text-red-500" /> Missed Deductions
           </h3>
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
             {missedDeductions.length > 0 ? (
               missedDeductions.map((deduction, idx) => (
                 <motion.div whileHover={{ y: -5 }} key={idx} className="bg-gray-50 p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col justify-between w-full">
                    <div>
                      <h4 className="text-xl font-bold text-gray-900 mb-2">Section {deduction?.section || 'Unknown'}</h4>
                      <p className="text-gray-600 font-medium mb-4">{deduction?.action || 'Missing advice block.'}</p>
                    </div>
                    <div className="bg-red-50 text-red-600 p-4 rounded-xl font-bold flex justify-between items-center border border-red-100">
                      <span>Potential Saving</span>
                      <span className="text-2xl font-black">{formatCurrency(deduction?.potential_saving)}</span>
                    </div>
                 </motion.div>
               ))
             ) : (
               <div className="col-span-1 lg:col-span-2 text-xl font-bold text-[#00B27A] bg-[#E6F7F1] p-6 rounded-2xl text-center border border-[#00B27A]/20">
                 You are fully optimizing your deductions! Great job!
               </div>
             )}
           </div>
        </motion.div>

        {/* Recommendations */}
        <motion.div variants={itemVariants} className="pt-4 pb-12 w-full block">
           <h3 className="text-3xl font-black text-gray-900 mb-8 px-4">Recommended Investments</h3>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
              {recommendations.map((rec, idx) => (
                 <motion.div whileHover={{ scale: 1.02 }} key={idx} className="bg-gray-900 text-white rounded-3xl p-8 shadow-2xl relative overflow-hidden group w-full">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                      <TrendingUp className="w-24 h-24" />
                    </div>
                    <h4 className="font-black text-2xl mb-4 relative z-10">{rec?.instrument || 'Investment Profile'}</h4>
                    <p className="text-gray-300 font-medium mb-8 relative z-10 leading-relaxed">{rec?.reason || 'Calculated as a strong fit based on current parameters.'}</p>
                    
                    <div className="space-y-4 relative z-10 bg-white/10 p-4 rounded-2xl border border-white/10">
                       <div className="flex justify-between items-center">
                         <span className="text-gray-400 font-bold uppercase text-xs tracking-widest">Max Benefit</span>
                         <span className="text-[#00B27A] font-black text-lg">{formatCurrency(rec?.max_benefit)}</span>
                       </div>
                       <div className="flex justify-between items-center">
                         <span className="text-gray-400 font-bold uppercase text-xs tracking-widest">Liquidity</span>
                         <span className="text-white font-bold">{rec?.liquidity || 'N/A'}</span>
                       </div>
                       <div className="flex justify-between items-center">
                         <span className="text-gray-400 font-bold uppercase text-xs tracking-widest">Risk</span>
                         <span className="text-white font-bold">{rec?.risk || 'N/A'}</span>
                       </div>
                    </div>
                 </motion.div>
              ))}
           </div>
        </motion.div>
        
      </motion.div>
    </div>
  );
};

// Export wrapped in ErrorBoundary to guarantee the user NEVER sees a pure white screen
const TaxResults = () => (
  <TaxErrorBoundary>
    <TaxResultsInner />
  </TaxErrorBoundary>
);

export default TaxResults;
