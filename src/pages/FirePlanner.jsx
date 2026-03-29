import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Rocket, Info } from 'lucide-react';

const FirePlanner = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    currentAge: '',
    retirementAge: '',
    monthlyIncome: '',
    monthlyExpenses: '',
    existingInvestments: '',
    lifeGoals: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      navigate('/fire-results', { state: { fireData: formData } });
    }, 500);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8 font-sans animate-gradient-bg">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        className="w-full max-w-3xl glass rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.05)] border border-white p-8 md:p-12 relative overflow-hidden"
      >
        <div className="text-center mb-10">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1, rotate: [0, -10, 10, 0] }}
            transition={{ type: 'spring', delay: 0.2, duration: 1 }}
            className="bg-[#E6F7F1] w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border-4 border-white"
          >
            <Rocket className="w-12 h-12 text-[#00B27A]" />
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">FIRE Path Planner</h1>
          <p className="text-lg text-gray-600 font-medium">Input your current financial reality and let AI map your exact roadmap to Financial Independence, Retire Early.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div whileFocus={{ scale: 1.02 }} className="space-y-2">
              <label className="block text-sm font-bold text-gray-700 uppercase tracking-wide">Current Age</label>
              <input 
                type="number" 
                name="currentAge"
                required
                value={formData.currentAge}
                onChange={handleChange}
                placeholder="e.g. 28"
                className="w-full px-5 py-4 rounded-xl border-2 border-gray-200 focus:border-[#00B27A] focus:bg-[#f0fdf9] focus:ring-0 transition-all duration-300 text-lg font-bold text-gray-900 bg-white shadow-sm"
              />
            </motion.div>

            <motion.div whileFocus={{ scale: 1.02 }} className="space-y-2">
              <label className="block text-sm font-bold text-gray-700 uppercase tracking-wide">Target Retirement Age</label>
              <input 
                type="number" 
                name="retirementAge"
                required
                value={formData.retirementAge}
                onChange={handleChange}
                placeholder="e.g. 45"
                className="w-full px-5 py-4 rounded-xl border-2 border-gray-200 focus:border-[#00B27A] focus:bg-[#f0fdf9] focus:ring-0 transition-all duration-300 text-lg font-bold text-gray-900 bg-white shadow-sm"
              />
            </motion.div>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-6">
            <h3 className="font-bold text-gray-900 text-xl flex items-center tracking-tight">
              <Info className="w-6 h-6 mr-2 text-[#00B27A]" /> Monthly Cash Flow
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div whileFocus={{ scale: 1.02 }} className="space-y-2">
                <label className="block text-sm font-bold text-gray-700 uppercase tracking-wide">Monthly Income (₹)</label>
                <input 
                  type="number" 
                  name="monthlyIncome"
                  required
                  value={formData.monthlyIncome}
                  onChange={handleChange}
                  placeholder="e.g. 150000"
                  className="w-full px-5 py-4 rounded-xl border-2 border-gray-200 focus:border-[#00B27A] focus:bg-[#f0fdf9] focus:ring-0 transition-all duration-300 text-lg font-bold text-gray-900 bg-gray-50"
                />
              </motion.div>

              <motion.div whileFocus={{ scale: 1.02 }} className="space-y-2">
                <label className="block text-sm font-bold text-gray-700 uppercase tracking-wide">Monthly Expenses (₹)</label>
                <input 
                  type="number" 
                  name="monthlyExpenses"
                  required
                  value={formData.monthlyExpenses}
                  onChange={handleChange}
                  placeholder="e.g. 60000"
                  className="w-full px-5 py-4 rounded-xl border-2 border-gray-200 focus:border-[#00B27A] focus:bg-[#f0fdf9] focus:ring-0 transition-all duration-300 text-lg font-bold text-gray-900 bg-gray-50"
                />
              </motion.div>
            </div>
          </div>

          <motion.div whileFocus={{ scale: 1.02 }} className="space-y-2">
            <label className="block text-sm font-bold text-gray-700 uppercase tracking-wide">Total Existing Investments (₹)</label>
            <p className="text-sm text-gray-500 font-medium mb-1">Include Mutual Funds, Stocks, EPF, FDs, etc.</p>
            <input 
              type="number" 
              name="existingInvestments"
              required
              value={formData.existingInvestments}
              onChange={handleChange}
              placeholder="e.g. 2500000"
              className="w-full px-5 py-4 rounded-xl border-2 border-gray-200 focus:border-[#00B27A] focus:bg-[#f0fdf9] focus:ring-0 transition-all duration-300 text-lg font-bold text-gray-900 bg-white shadow-sm"
            />
          </motion.div>

          <motion.div whileFocus={{ scale: 1.02 }} className="space-y-2">
            <label className="block text-sm font-bold text-gray-700 uppercase tracking-wide">Life Goals & Major Upcoming Expenses</label>
            <p className="text-sm text-gray-500 font-medium mb-1">e.g. "Buy a house in 5 years for ₹1Cr, Child's education in 15 years"</p>
            <textarea 
              name="lifeGoals"
              required
              rows={3}
              value={formData.lifeGoals}
              onChange={handleChange}
              placeholder="Describe your major goals here..."
              className="w-full px-5 py-4 rounded-xl border-2 border-gray-200 focus:border-[#00B27A] focus:bg-[#f0fdf9] focus:ring-0 transition-all duration-300 text-lg text-gray-900 bg-white shadow-sm resize-none font-medium"
            />
          </motion.div>

          <motion.button
            whileHover={isSubmitting ? {} : { scale: 1.03 }}
            whileTap={isSubmitting ? {} : { scale: 0.97 }}
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-5 rounded-full font-black text-xl text-white transition-all shadow-lg mt-8 min-h-[56px] ${
              isSubmitting ? 'bg-gray-400 cursor-not-allowed shadow-none' : 'bg-gradient-to-r from-[#00B27A] to-teal-500 hover:shadow-[0_8px_30px_rgb(0,178,122,0.3)]'
            }`}
          >
            {isSubmitting ? 'Initializing AI Core...' : 'Generate My FIRE Roadmap'}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
};

export default FirePlanner;
