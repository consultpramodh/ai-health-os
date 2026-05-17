import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronRight, ArrowLeft, Sparkles, Heart, ShieldAlert, Footprints, User, Target, Globe } from "lucide-react";
import { cx } from "../constants";

interface OnboardingProps {
  onComplete: (data: any) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    height: 175,
    weight: 70,
    gender: "Not specified",
    goal: "Be healthier",
    region: "Global",
    cuisines: [] as string[],
    religiousRestrictions: [] as string[],
    dietaryPreferences: [] as string[],
    allergies: [] as string[],
    healthConditions: [] as string[],
    customAllergy: "",
    customHealthCondition: "",
    calorieTarget: 2200,
    proteinTarget: 170
  });

  const next = () => setStep(s => s + 1);
  const prev = () => setStep(s => s - 1);

  const toggle = (field: 'dietaryPreferences' | 'allergies' | 'healthConditions' | 'cuisines' | 'religiousRestrictions', value: string) => {
    setData(prev => ({
      ...prev,
      [field]: (prev[field] as string[]).includes(value) 
        ? (prev[field] as string[]).filter(v => v !== value) 
        : [...(prev[field] as string[]), value]
    }));
  };

  const steps = [
    {
      title: "Welcome to AI Health OS",
      subtitle: "Let's personalize your experience to keep you safe and healthy.",
      icon: <Sparkles size={32} />,
      content: (
        <div className="space-y-6 py-8 text-center">
          <p className="text-white/80">We'll ask a few questions about your personal stats, diet, and health conditions to customize your OS nodes.</p>
          <button onClick={next} className="w-full bg-white text-black py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-white/90 transition-colors">
            Initialize Setup <ChevronRight size={20} />
          </button>
        </div>
      )
    },
    {
      title: "Biometric Data",
      subtitle: "Input your physical parameters for metabolic scaling.",
      icon: <User size={32} />,
      content: (
        <div className="space-y-6 py-8">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-white/70 uppercase tracking-widest">Height (CM)</label>
              <input 
                type="number" value={data.height || ""} 
                onChange={e => setData({...data, height: e.target.value === "" ? 0 : Number(e.target.value)})}
                className="w-full bg-white/10 border border-white/20 p-4 rounded-xl focus:border-white/50 outline-none text-white font-medium" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-white/70 uppercase tracking-widest">Weight (KG)</label>
              <input 
                type="number" value={data.weight || ""} 
                onChange={e => setData({...data, weight: e.target.value === "" ? 0 : Number(e.target.value)})}
                className="w-full bg-white/10 border border-white/20 p-4 rounded-xl focus:border-white/50 outline-none text-white font-medium" 
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-white/70 uppercase tracking-widest">Gender Orientation</label>
            <div className="grid grid-cols-3 gap-2">
              {["Male", "Female", "Other"].map(opt => (
                <button
                  key={opt}
                  onClick={() => setData({...data, gender: opt})}
                  className={cx(
                    "p-3 rounded-xl border text-sm font-bold transition-all",
                    data.gender === opt ? "bg-white text-black border-white" : "bg-white/10 border-white/10 text-white/80 hover:bg-white/15"
                  )}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
          <button onClick={next} className="w-full bg-white text-black py-4 rounded-2xl font-bold mt-4 hover:bg-white/90 transition-colors">Next</button>
        </div>
      )
    },
    {
      title: "Primary Goal",
      subtitle: "Define your main objective for system optimization.",
      icon: <Target size={32} />,
      content: (
        <div className="space-y-3 py-8">
          {["Lose Weight", "Gain Muscle", "Maintenance", "Be Healthier", "Performance"].map(opt => (
            <button
              key={opt}
              onClick={() => setData({...data, goal: opt})}
              className={cx(
                "w-full p-5 rounded-2xl border transition-all text-left flex justify-between items-center group",
                data.goal === opt ? "bg-white/20 border-white" : "bg-white/10 border-white/10 hover:border-white/30"
              )}
            >
              <span className={cx("font-bold", data.goal === opt ? "text-white" : "text-white/80 group-hover:text-white")}>{opt}</span>
              {data.goal === opt && <div className="h-4 w-4 bg-white rounded-full shadow-[0_0_10px_white]" />}
            </button>
          ))}
          <button onClick={next} className="w-full bg-white text-black py-4 rounded-2xl font-bold mt-4 hover:bg-white/90">Next</button>
        </div>
      )
    },
    {
      title: "Regional Context",
      subtitle: "Cultural and geographic parameters for nutrition.",
      icon: <Globe size={32} />,
      content: (
        <div className="space-y-6 py-8">
          <div>
            <label className="text-xs font-bold text-white/70 uppercase tracking-widest mb-3 block">Region & Cuisine Preference</label>
            <div className="grid grid-cols-2 gap-2">
              {["Asian", "Mediterranean", "Latin American", "Nordic", "Middle Eastern", "Western"].map(opt => (
                <button
                  key={opt}
                  onClick={() => toggle('cuisines', opt)}
                  className={cx(
                    "p-3 rounded-xl border text-sm font-bold transition-all",
                    data.cuisines.includes(opt) ? "bg-white/20 border-white text-white" : "bg-white/10 border-white/10 text-white/80 hover:bg-white/15"
                  )}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs font-bold text-white/70 uppercase tracking-widest mb-3 block">Religious Dietary Constraints</label>
            <div className="grid grid-cols-2 gap-2">
              {["Halal", "Kosher", "Hindu (No Beef)", "Buddhist (Veg)"].map(opt => (
                <button
                  key={opt}
                  onClick={() => toggle('religiousRestrictions', opt)}
                  className={cx(
                    "p-3 rounded-xl border text-sm font-bold transition-all",
                    data.religiousRestrictions.includes(opt) ? "bg-white/20 border-white text-white" : "bg-white/10 border-white/10 text-white/80 hover:bg-white/15"
                  )}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
          <button onClick={next} className="w-full bg-white text-black py-4 rounded-2xl font-bold mt-4 hover:bg-white/90 transition-colors">Next</button>
        </div>
      )
    },
    {
      title: "Dietary Logic",
      subtitle: "What kind of diet do you follow?",
      icon: <Heart size={32} />,
      content: (
        <div className="space-y-4 py-8">
          {["Vegetarian", "Vegan", "Paleo", "Keto", "High Protein", "No Meat"].map(opt => (
            <button
              key={opt}
              onClick={() => toggle('dietaryPreferences', opt)}
              className={cx(
                "w-full p-4 rounded-2xl border transition-all text-left flex justify-between items-center group",
                data.dietaryPreferences.includes(opt) ? "bg-white/20 border-white" : "bg-white/10 border-white/10 hover:border-white/30"
              )}
            >
              <span className="font-bold text-white/90 group-hover:text-white transition-colors">{opt}</span>
              {data.dietaryPreferences.includes(opt) && <div className="h-2 w-2 rounded-full bg-white shadow-[0_0_8px_white]" />}
            </button>
          ))}
          <button onClick={next} className="w-full bg-white text-black py-4 rounded-2xl font-bold mt-4 hover:bg-white/90">Next</button>
        </div>
      )
    },
    {
      title: "Health & Safety",
      subtitle: "Any allergies or health conditions we should know about?",
      icon: <ShieldAlert size={32} />,
      content: (
        <div className="space-y-8 py-8">
          <div>
            <label className="text-xs font-bold text-white/70 uppercase tracking-wider">Allergies</label>
            <div className="grid grid-cols-3 gap-2 mt-3">
              {["Nuts", "Dairy", "Gluten", "Shellfish", "Soy", "Eggs", "Other"].map(opt => (
                <button
                  key={opt}
                  onClick={() => toggle('allergies', opt)}
                  className={cx(
                    "p-3 rounded-xl border text-sm font-bold transition-all",
                    data.allergies.includes(opt) ? "bg-[#ff375f]/30 border-[#ff375f] text-white" : "bg-white/10 border-white/10 text-white/80 hover:bg-white/15"
                  )}
                >
                  {opt}
                </button>
              ))}
            </div>
            {data.allergies.includes("Other") && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mt-3">
                <input 
                  type="text" 
                  placeholder="Specify other allergies..."
                  value={data.customAllergy}
                  onChange={e => setData({...data, customAllergy: e.target.value})}
                  className="w-full bg-white/10 border border-white/20 p-3 rounded-xl outline-none text-white text-sm focus:border-white/40"
                />
              </motion.div>
            )}
          </div>
          <div>
            <label className="text-xs font-bold text-white/70 uppercase tracking-wider">Health Conditions</label>
            <div className="grid grid-cols-2 gap-2 mt-3">
              {["Back Pain", "Knee Issues", "Heart Condition", "HBP", "Asthma", "Other"].map(opt => (
                <button
                  key={opt}
                  onClick={() => toggle('healthConditions', opt)}
                  className={cx(
                    "p-3 rounded-xl border text-sm font-bold transition-all text-left",
                    data.healthConditions.includes(opt) ? "bg-[#ff375f]/30 border-[#ff375f] text-white" : "bg-white/10 border-white/10 text-white/80 hover:bg-white/15"
                  )}
                >
                  {opt}
                </button>
              ))}
            </div>
            {data.healthConditions.includes("Other") && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mt-3">
                <input 
                  type="text" 
                  placeholder="Specify other conditions..."
                  value={data.customHealthCondition}
                  onChange={e => setData({...data, customHealthCondition: e.target.value})}
                  className="w-full bg-white/10 border border-white/20 p-3 rounded-xl outline-none text-white text-sm focus:border-white/40"
                />
              </motion.div>
            )}
          </div>
          <button onClick={next} className="w-full bg-white text-black py-4 rounded-2xl font-bold hover:bg-white/90 transition-colors">Next</button>
        </div>
      )
    },
    {
      title: "Daily Targets",
      subtitle: "Set your baseline performance goals.",
      icon: <Footprints size={32} />,
      content: (
        <div className="space-y-6 py-8">
          <div>
            <label className="text-sm font-bold text-white/80">Daily Calorie Target</label>
            <input 
              type="range" min="1500" max="4000" step="50" 
              value={data.calorieTarget} 
              onChange={e => setData({...data, calorieTarget: Number(e.target.value)})}
              className="w-full accent-white mt-2 cursor-pointer" 
            />
            <p className="text-right font-mono text-2xl text-white font-bold">{data.calorieTarget} <span className="text-sm font-normal text-white/60">kcal</span></p>
          </div>
          <div>
            <label className="text-sm font-bold text-white/80">Daily Protein Target</label>
            <input 
              type="range" min="50" max="300" step="5" 
              value={data.proteinTarget} 
              onChange={e => setData({...data, proteinTarget: Number(e.target.value)})}
              className="w-full accent-white mt-2 cursor-pointer" 
            />
            <p className="text-right font-mono text-2xl text-white font-bold">{data.proteinTarget}<span className="text-sm font-normal text-white/60">g</span></p>
          </div>
          <button 
            onClick={() => onComplete({...data, completedOnboarding: true})} 
            className="w-full bg-white text-black py-4 rounded-2xl font-bold mt-4 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:bg-white/90 transition-colors"
          >
            Finish Setup
          </button>
        </div>
      )
    }
  ];

  const current = steps[step - 1];

  return (
    <div className="fixed inset-0 bg-[#070713] z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#ff375f]/15 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#32d74b]/10 blur-[120px] rounded-full" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg bg-[#12121f] border border-white/20 shadow-2xl rounded-[32px] p-8 relative"
      >
        {step > 1 && (
          <button onClick={prev} className="absolute top-8 left-8 text-white/60 hover:text-white transition-colors bg-white/5 p-2 rounded-full">
            <ArrowLeft size={20} />
          </button>
        )}
        
        <div className="flex flex-col items-center text-center mt-4">
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-white mb-6 border border-white/5">
            {current.icon}
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2">{current.title}</h1>
          <p className="text-white/70">{current.subtitle}</p>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
          >
            {current.content}
          </motion.div>
        </AnimatePresence>

        <div className="flex gap-1 justify-center mt-4">
          {steps.map((_, i) => (
            <div key={i} className={cx("h-1 rounded-full transition-all", i + 1 === step ? "w-8 bg-white" : "w-2 bg-white/20")} />
          ))}
        </div>
      </motion.div>
    </div>
  );
};
