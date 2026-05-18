import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronRight, ArrowLeft, Sparkles, Heart, ShieldAlert, Footprints, User, Target, Globe, Camera } from "lucide-react";
import { cx } from "../constants";

interface OnboardingProps {
  onComplete: (data: any) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [useRecs, setUseRecs] = useState(true);
  const [data, setData] = useState({
    height: 175,
    weight: 70,
    age: 25,
    targetWeight: 70,
    gender: "Male",
    goal: "Be healthier",
    region: "Global",
    cuisines: [] as string[],
    religiousRestrictions: [] as string[],
    dietaryPreferences: [] as string[],
    allergies: [] as string[],
    healthConditions: [] as string[],
    customAllergy: "",
    customHealthCondition: "",
    profilePicture: "",
    profilePictureType: "initials" as "initials" | "avatar" | "character" | "custom",
    calorieTarget: 2200,
    proteinTarget: 170
  });

  const next = () => setStep(s => s + 1);
  const prev = () => setStep(s => s - 1);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setData({
          ...data,
          profilePicture: reader.result as string,
          profilePictureType: "custom"
        });
      };
      reader.readAsDataURL(file);
    }
  };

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
      title: "Digital Identity",
      subtitle: "Choose how you're represented in the OS nodes.",
      icon: <User size={32} />,
      content: (
        <div className="space-y-6 py-4">
          <div className="flex flex-col items-center">
            <div className="w-24 h-24 rounded-3xl bg-white/10 border border-white/20 flex items-center justify-center text-4xl mb-6 overflow-hidden relative group">
              {data.profilePictureType === 'custom' && data.profilePicture ? (
                <img src={data.profilePicture} className="w-full h-full object-cover" />
              ) : (
                <span className="text-white">{data.profilePicture || "👤"}</span>
              )}
              <label className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                <Camera size={24} className="text-white" />
                <input type="file" hidden accept="image/*" onChange={handleFileUpload} />
              </label>
            </div>
            
            <div className="w-full space-y-4">
              <div>
                <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest block mb-2">Avatars</label>
                <div className="grid grid-cols-5 gap-2">
                  {["🤖", "👽", "🦊", "🦁", "🐼"].map(icon => (
                    <button
                      key={icon}
                      onClick={() => setData({...data, profilePicture: icon, profilePictureType: 'avatar'})}
                      className={cx(
                        "h-12 rounded-xl border flex items-center justify-center text-xl transition-all",
                        data.profilePicture === icon && data.profilePictureType === 'avatar' ? "bg-white/20 border-white" : "bg-white/5 border-white/5 hover:bg-white/10"
                      )}
                    >
                      {icon}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest block mb-2">Characters</label>
                <div className="grid grid-cols-5 gap-2">
                  {["⚡", "🔥", "❄️", "🍃", "💎"].map(icon => (
                    <button
                      key={icon}
                      onClick={() => setData({...data, profilePicture: icon, profilePictureType: 'character'})}
                      className={cx(
                        "h-12 rounded-xl border flex items-center justify-center text-xl transition-all",
                        data.profilePicture === icon && data.profilePictureType === 'character' ? "bg-white/20 border-white" : "bg-white/5 border-white/5 hover:bg-white/10"
                      )}
                    >
                      {icon}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <button 
                  onClick={() => setData({...data, profilePicture: "", profilePictureType: 'initials'})}
                  className={cx(
                    "w-full p-4 rounded-xl border text-sm font-bold transition-all",
                    data.profilePictureType === 'initials' ? "bg-white text-black border-white" : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10"
                  )}
                >
                  Use my Initials
                </button>
              </div>
            </div>
          </div>
          <button onClick={next} className="w-full bg-white text-black py-4 rounded-2xl font-bold hover:bg-white/90">Next</button>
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
            <div className="space-y-2">
              <label className="text-xs font-bold text-white/70 uppercase tracking-widest">Age (Years)</label>
              <input 
                type="number" value={data.age || ""} 
                onChange={e => setData({...data, age: e.target.value === "" ? 0 : Number(e.target.value)})}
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
      title: "Target Parameters",
      subtitle: "Optimize your baseline performance goals.",
      icon: <Footprints size={32} />,
      content: (() => {
        // Advanced logic move into render scope for live updates
        const isMale = data.gender === "Male";
        const bmr = (10 * data.weight) + (6.25 * data.height) - (5 * data.age) + (isMale ? 5 : -161);
        const tdee = Math.round(bmr * 1.375); // Assuming light activity

        let recCalories = tdee;
        if (data.goal === "Lose Weight") recCalories = tdee - 500;
        if (data.goal === "Gain Muscle") recCalories = tdee + 300;

        const recProtein = Math.round(data.weight * (data.goal === "Gain Muscle" ? 2.0 : 1.6));

        // Duration estimation
        const weightDiff = Math.abs(data.targetWeight - data.weight);
        const weeklyChange = 0.5; // Average safe change kg/week
        const weeksToGoal = weightDiff > 0 ? Math.ceil(weightDiff / weeklyChange) : 0;

        const currentCals = useRecs ? recCalories : data.calorieTarget;
        const currentProtein = useRecs ? recProtein : data.proteinTarget;

        return (
          <div className="space-y-5 py-2">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-white/70 uppercase tracking-widest">Target Weight (KG)</label>
                <input 
                  type="number" value={data.targetWeight || ""} 
                  onChange={e => setData({...data, targetWeight: e.target.value === "" ? 0 : Number(e.target.value)})}
                  className="w-full bg-white/10 border border-white/20 p-4 rounded-xl focus:border-white/50 outline-none text-white font-medium" 
                />
              </div>
              <div className="space-y-2 flex flex-col justify-center">
                <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Est. Duration</label>
                <p className="text-lg font-bold text-white leading-tight">{weeksToGoal || "--"} <span className="text-xs text-white/50 block">Weeks to Achieve</span></p>
              </div>
            </div>

            <div className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-between">
              <div>
                <p className="font-bold text-white text-sm">Use Recommended Targets</p>
                <p className="text-xs text-white/50">Scientifically calculated based on BMR/TDEE</p>
              </div>
              <button 
                onClick={() => setUseRecs(!useRecs)}
                className={cx(
                  "w-12 h-6 rounded-full transition-all relative",
                  useRecs ? "bg-white" : "bg-white/10"
                )}
              >
                <div className={cx("absolute top-1 w-4 h-4 rounded-full transition-all", useRecs ? "bg-black left-7" : "bg-white/40 left-1")} />
              </button>
            </div>

            <div className={cx("space-y-4 transition-all", useRecs ? "opacity-50 pointer-events-none" : "opacity-100")}>
              <div>
                <label className="text-sm font-bold text-white/80">Daily Calorie Target</label>
                <input 
                  type="range" min="1200" max="4500" step="50" 
                  value={currentCals} 
                  onChange={e => setData({...data, calorieTarget: Number(e.target.value)})}
                  className="w-full accent-white mt-1 cursor-pointer" 
                />
                <p className="text-right font-mono text-xl text-white font-bold">{currentCals} <span className="text-xs font-normal text-white/60">kcal</span></p>
              </div>

              <div>
                <label className="text-sm font-bold text-white/80">Daily Protein Target</label>
                <input 
                  type="range" min="40" max="350" step="5" 
                  value={currentProtein} 
                  onChange={e => setData({...data, proteinTarget: Number(e.target.value)})}
                  className="w-full accent-white mt-1 cursor-pointer" 
                />
                <p className="text-right font-mono text-xl text-white font-bold">{currentProtein}<span className="text-xs font-normal text-white/60">g</span></p>
              </div>
            </div>

            <button 
              onClick={() => onComplete({
                ...data, 
                calorieTarget: currentCals,
                proteinTarget: currentProtein,
                completedOnboarding: true
              })} 
              className="w-full bg-white text-black py-4 rounded-2xl font-bold mt-2 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:bg-white/90 transition-colors"
            >
              Finish Setup
            </button>
          </div>
        );
      })()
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
