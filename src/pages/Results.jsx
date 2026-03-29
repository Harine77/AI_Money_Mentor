import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { ShieldAlert, Umbrella, TrendingUp, CreditCard, Receipt, PiggyBank, Copy, RotateCcw, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { analyzeFinanceHealth } from '../lib/openai';

const dimensionMeta = [
  { id: 'emergency', label: 'Emergency Fund', icon: ShieldAlert },
  { id: 'insurance', label: 'Insurance', icon: Umbrella },
  { id: 'investment', label: 'Investments', icon: TrendingUp },
  { id: 'debt', label: 'Debt Health', icon: CreditCard },
  { id: 'tax', label: 'Tax Efficiency', icon: Receipt },
  { id: 'retirement', label: 'Retirement', icon: PiggyBank },
];

const loadingMessages = [
  "Analyzing your emergency preparedness...",
  "Checking your insurance coverage...",
  "Evaluating your investment portfolio...",
  "Assessing your debt health...",
  "Reviewing your tax efficiency...",
  "Calculating your retirement readiness...",
  "Generating your personalized report..."
];

const getScoreColor = (score) => {
  if (score >= 70) return 'bg-green-100 text-[#00B27A] border-[#00B27A]';
  if (score >= 40) return 'bg-yellow-100 text-yellow-700 border-yellow-400';
  return 'bg-red-100 text-red-600 border-red-500';
};

const getGradeColor = (grade) => {
  switch (grade) {
    case 'A': return 'text-[#00B27A] border-[#00B27A]';
    case 'B': return 'text-[#00B27A] border-[#00B27A]';
    case 'C': return 'text-yellow-500 border-yellow-500';
    case 'D': return 'text-red-500 border-red-500';
    default: return 'text-gray-500 border-gray-500';
  }
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 100, damping: 20 } }
};

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadingIndex, setLoadingIndex] = useState(0);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let interval;
    if (loading) {
      interval = setInterval(() => {
        setLoadingIndex((prev) => (prev < loadingMessages.length - 1 ? prev + 1 : prev));
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [loading]);

  useEffect(() => {
    const fetchResults = async () => {
      if (!location.state || !location.state.answers) {
         navigate('/');
         return;
      }
      try {
        const result = await analyzeFinanceHealth(location.state.answers);
        setData(result);
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, [location, navigate]);

  const handleCopyScore = () => {
    if (!data) return;
    const textToCopy = `I just got a ${data.grade} (${data.overall}/100) on the Money Health Score test! Are you financially prepared?`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen animate-gradient-bg flex flex-col items-center justify-center p-6 text-center">
        <motion.div 
           animate={{ rotate: 360 }} 
           transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
           className="w-20 h-20 border-[6px] border-white/40 border-t-[#00B27A] rounded-full shadow-lg mb-8"
        />
        <motion.h2 
           key={loadingIndex}
           initial={{ opacity: 0, y: 10 }}
           animate={{ opacity: 1, y: 0 }}
           exit={{ opacity: 0, y: -10 }}
           transition={{ duration: 0.3 }}
           className="text-2xl font-black text-[#00B27A] min-h-[40px]"
        >
          {loadingMessages[loadingIndex]}
        </motion.h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen animate-gradient-bg flex flex-col items-center justify-center p-6 text-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }} 
          animate={{ scale: 1, opacity: 1 }}
          className="glass p-10 rounded-3xl shadow-xl border border-red-200/50 max-w-lg"
        >
           <div className="bg-red-50 text-red-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-red-100">
             <ShieldAlert className="w-10 h-10" />
           </div>
          <h2 className="text-3xl font-black text-gray-900 mb-4">Connection Failed</h2>
          <p className="text-gray-700 font-medium mb-8 leading-relaxed">
            Our AI advisor is busy right now. Please check your API key in .env.local and try again.
          </p>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/quiz')} 
            className="bg-gradient-to-r from-[#00B27A] to-teal-500 text-white px-8 py-4 rounded-full font-bold shadow-lg transition w-full min-h-[44px]"
          >
            Try Again
          </motion.button>
        </motion.div>
      </div>
    );
  }

  if (!data) return null;

  const chartData = dimensionMeta.map(dim => ({
    subject: dim.label,
    A: data.scores[dim.id] || 0
  }));

  return (
    <div className="min-h-screen bg-[#F8F9FA] py-12 px-4 sm:px-6 lg:px-8 overflow-hidden animate-gradient-bg">
      <motion.div 
        variants={containerVariants} 
        initial="hidden" 
        animate="visible" 
        className="max-w-5xl mx-auto space-y-10"
      >
        
        {/* Top Header Card */}
        <motion.div variants={itemVariants} className="glass rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.05)] border border-white p-8 md:p-12 text-center flex flex-col items-center">
          <p className="text-sm font-bold tracking-widest text-[#00B27A] uppercase mb-6">Your Overall Result</p>
          <div className="flex items-end justify-center space-x-6 md:space-x-12 mb-8">
             <motion.div whileHover={{ scale: 1.1 }} className="flex flex-col items-center cursor-default transition-transform">
               <span className="text-8xl md:text-9xl font-black text-gray-900 tracking-tighter shadow-sm mix-blend-multiply">{data.overall}</span>
               <span className="text-lg font-bold text-gray-500 uppercase tracking-widest mt-2">Score</span>
             </motion.div>
             <div className="h-24 w-px bg-gray-300"></div>
             <motion.div whileHover={{ scale: 1.1 }} className="flex flex-col items-center cursor-default transition-transform">
               <div className={`w-24 h-24 md:w-32 md:h-32 rounded-full border-8 flex items-center justify-center shadow-lg bg-white/50 backdrop-blur-md ${getGradeColor(data.grade)}`}>
                 <span className="text-6xl md:text-7xl font-black">{data.grade}</span>
               </div>
               <span className="text-lg font-bold text-gray-500 uppercase tracking-widest mt-4">Grade</span>
             </motion.div>
          </div>
          <div className="glass p-6 rounded-2xl max-w-2xl shadow-inner border border-white/50">
             <p className="text-gray-800 font-bold text-lg leading-relaxed mix-blend-multiply">
               {data.summary}
             </p>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-center mt-10 space-y-4 sm:space-y-0 sm:space-x-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCopyScore}
              className="px-8 py-4 min-h-[44px] rounded-full font-bold bg-gradient-to-r from-[#00B27A] to-teal-500 text-white shadow-[0_8px_30px_rgb(0,178,122,0.3)] transition flex items-center justify-center"
            >
              {copied ? <Copy className="w-5 h-5 mr-2" /> : <Share2 className="w-5 h-5 mr-2" />}
              {copied ? 'Copied to Clipboard!' : 'Share Your Score'}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/quiz')}
              className="px-8 py-4 min-h-[44px] rounded-full font-bold border-2 border-white bg-white/50 text-gray-700 hover:bg-white transition flex items-center justify-center shadow-sm backdrop-blur-md"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Retake Quiz
            </motion.button>
          </div>
        </motion.div>

        {/* Radar Chart Component */}
        <motion.div variants={itemVariants} className="glass p-8 md:p-12 rounded-3xl shadow-lg border border-white flex flex-col items-center relative overflow-hidden">
          <h3 className="text-3xl font-black text-[#1A1A1A] mb-2 text-left w-full tracking-tight">Visual Breakdown</h3>
          <p className="text-gray-600 mb-8 text-left w-full font-semibold">Your financial footprint mapped across 6 dimensions. A balanced spread means optimal health.</p>
          <div className="w-full h-[450px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="75%" data={chartData}>
                <PolarGrid stroke="#E5E7EB" gridType="polygon" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#4B5563', fontSize: 13, fontWeight: 700 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="Score" dataKey="A" stroke="#00B27A" strokeWidth={4} fill="#00B27A" fillOpacity={0.4} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Detailed Cards */}
        <motion.div variants={containerVariants} className="space-y-6 pt-4">
          <h3 className="text-3xl font-black text-[#1A1A1A] pl-2 tracking-tight">Detailed AI Recommendations</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dimensionMeta.map((dim) => {
              const score = data.scores[dim.id] || 0;
              const Icon = dim.icon;
              return (
                <motion.div 
                  key={dim.id} 
                  variants={itemVariants}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="glass rounded-3xl p-8 shadow-sm border border-white flex flex-col relative overflow-hidden transition-all"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="bg-white p-3 rounded-2xl shadow-sm text-gray-700">
                      <Icon className="w-8 h-8 text-[#00B27A]" />
                    </div>
                    <div className={`px-4 py-1.5 font-black text-sm rounded-lg border-2 shadow-sm ${getScoreColor(score)}`}>
                      {score}/100
                    </div>
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900 mb-4 tracking-tight">{dim.label}</h4>
                  <p className="text-gray-700 font-medium leading-relaxed flex-grow">
                    {data.recommendations[dim.id]}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
        
        {/* What's Next Section */}
        <motion.div variants={itemVariants} className="pt-12 pb-10">
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
            <h3 className="text-4xl font-black text-white mb-10 text-center tracking-tight">What's Next?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
              <motion.a 
                 href="https://zerodha.com" 
                 target="_blank" 
                 rel="noopener noreferrer" 
                 whileHover={{ scale: 1.05 }}
                 className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 flex flex-col items-center text-center transition shadow-lg group cursor-pointer"
              >
                 <div className="bg-[#00B27A] p-4 rounded-full mb-6 group-hover:rotate-12 transition-transform shadow-lg">
                   <TrendingUp className="w-8 h-8 text-white" />
                 </div>
                 <h4 className="font-bold text-xl text-white mb-2">Start a SIP today</h4>
                 <div className="mt-4 text-[#00B27A] bg-[#E6F7F1]/10 px-4 py-2 rounded-full font-bold text-sm tracking-widest uppercase">Visit Zerodha →</div>
              </motion.a>
              
              <motion.a 
                 href="https://policybazaar.com" 
                 target="_blank" 
                 rel="noopener noreferrer" 
                 whileHover={{ scale: 1.05 }}
                 className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 flex flex-col items-center text-center transition shadow-lg group cursor-pointer"
              >
                 <div className="bg-[#00B27A] p-4 rounded-full mb-6 group-hover:rotate-12 transition-transform shadow-lg">
                   <Umbrella className="w-8 h-8 text-white" />
                 </div>
                 <h4 className="font-bold text-xl text-white mb-2">Get Term Insurance</h4>
                 <div className="mt-4 text-[#00B27A] bg-[#E6F7F1]/10 px-4 py-2 rounded-full font-bold text-sm tracking-widest uppercase">Visit PolicyBazaar →</div>
              </motion.a>
              
              <motion.a 
                 href="https://enps.nsdl.com" 
                 target="_blank" 
                 rel="noopener noreferrer" 
                 whileHover={{ scale: 1.05 }}
                 className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 flex flex-col items-center text-center transition shadow-lg group cursor-pointer"
              >
                 <div className="bg-[#00B27A] p-4 rounded-full mb-6 group-hover:rotate-12 transition-transform shadow-lg">
                   <PiggyBank className="w-8 h-8 text-white" />
                 </div>
                 <h4 className="font-bold text-xl text-white mb-2">Open NPS Account</h4>
                 <div className="mt-4 text-[#00B27A] bg-[#E6F7F1]/10 px-4 py-2 rounded-full font-bold text-sm tracking-widest uppercase">Visit NSDL →</div>
              </motion.a>
            </div>
          </div>
        </motion.div>

      </motion.div>
    </div>
  );
};

export default Results;
