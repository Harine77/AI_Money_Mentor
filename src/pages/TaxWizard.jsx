import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calculator } from 'lucide-react';

const InputField = ({ label, name, placeholder, value, onChange }) => (
  <motion.div whileFocus={{ scale: 1.02 }} className="space-y-2">
    <label className="block text-sm font-bold text-gray-700 uppercase tracking-wide">{label}</label>
    <input 
      type="number" 
      name={name}
      required
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full px-5 py-4 rounded-xl border-2 border-gray-200 focus:border-[#00B27A] focus:bg-[#f0fdf9] focus:ring-0 transition-all duration-300 text-lg font-bold text-gray-900 bg-white shadow-sm"
    />
  </motion.div>
);

const TaxWizard = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    grossSalary: '',
    hraReceived: '',
    rentPaid: '',
    epfContribution: '',
    licPpfElss: '',
    npsContribution: '',
    homeLoanInterest: '',
    medicalPremium: '',
    city: 'Metro',
    ageGroup: 'Under 60'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      navigate('/tax-results', { state: { taxData: formData } });
    }, 500);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8 font-sans animate-gradient-bg">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        className="w-full max-w-4xl glass rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.05)] border border-white p-8 md:p-12 relative overflow-hidden"
      >
        <div className="text-center mb-10">
          <motion.div 
            initial={{ scale: 0 }} animate={{ scale: 1, rotate: [0, -10, 10, 0] }} transition={{ type: 'spring', delay: 0.2 }}
            className="bg-[#E6F7F1] w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border-4 border-white"
          >
            <Calculator className="w-12 h-12 text-[#00B27A]" />
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">Tax Wizard</h1>
          <p className="text-lg text-gray-600 font-medium">Instantly discover which regime (Old vs New) saves you the most money in FY 2025-26.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8 relative z-10 bg-white/50 p-6 md:p-8 rounded-3xl border border-white">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <InputField label="Annual Gross Salary (₹)" name="grossSalary" value={formData.grossSalary} onChange={handleChange} placeholder="e.g. 1500000" />
            <InputField label="HRA Received (₹/year)" name="hraReceived" value={formData.hraReceived} onChange={handleChange} placeholder="e.g. 240000" />
            <InputField label="Actual Rent Paid (₹/year)" name="rentPaid" value={formData.rentPaid} onChange={handleChange} placeholder="e.g. 300000" />
            <InputField label="EPF Contribution (₹/year)" name="epfContribution" value={formData.epfContribution} onChange={handleChange} placeholder="Employee side" />
            <InputField label="LIC / PPF / ELSS (₹/year)" name="licPpfElss" value={formData.licPpfElss} onChange={handleChange} placeholder="Sec 80C investments" />
            <InputField label="NPS 80CCD(1B) (₹/year)" name="npsContribution" value={formData.npsContribution} onChange={handleChange} placeholder="e.g. 50000 max" />
            <InputField label="Home Loan Interest (₹/year)" name="homeLoanInterest" value={formData.homeLoanInterest} onChange={handleChange} placeholder="Sec 24(B)" />
            <InputField label="Medical Premium 80D (₹/year)" name="medicalPremium" value={formData.medicalPremium} onChange={handleChange} placeholder="Self/Parents" />

            <motion.div whileFocus={{ scale: 1.02 }} className="space-y-2">
              <label className="block text-sm font-bold text-gray-700 uppercase tracking-wide">City Type</label>
              <select name="city" value={formData.city} onChange={handleChange} className="w-full px-5 py-4 rounded-xl border-2 border-gray-200 focus:border-[#00B27A] focus:bg-[#f0fdf9] focus:ring-0 transition-all duration-300 text-lg font-bold text-gray-900 bg-white shadow-sm">
                 <option value="Metro">Metro (Mumbai/Delhi/Kolkata/Chennai)</option>
                 <option value="Non-Metro">Non-Metro</option>
              </select>
            </motion.div>

            <motion.div whileFocus={{ scale: 1.02 }} className="space-y-2">
              <label className="block text-sm font-bold text-gray-700 uppercase tracking-wide">Age Group</label>
              <select name="ageGroup" value={formData.ageGroup} onChange={handleChange} className="w-full px-5 py-4 rounded-xl border-2 border-gray-200 focus:border-[#00B27A] focus:bg-[#f0fdf9] focus:ring-0 transition-all duration-300 text-lg font-bold text-gray-900 bg-white shadow-sm">
                 <option value="Under 60">Under 60 (Standard)</option>
                 <option value="60-80">60 - 80 (Senior Citizen)</option>
                 <option value="Above 80">Above 80 (Super Senior)</option>
              </select>
            </motion.div>

          </div>

          <motion.button
            whileHover={isSubmitting ? {} : { scale: 1.03 }}
            whileTap={isSubmitting ? {} : { scale: 0.97 }}
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-5 rounded-full font-black text-xl text-white transition-all shadow-lg mt-8 min-h-[56px] ${
              isSubmitting ? 'bg-gray-400 cursor-not-allowed shadow-none' : 'bg-gradient-to-r from-blue-600 to-[#00B27A] hover:shadow-[0_8px_30px_rgb(0,178,122,0.3)]'
            }`}
          >
            {isSubmitting ? 'Optimizing Parameters...' : 'Find My Tax Savings'}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
};

export default TaxWizard;
