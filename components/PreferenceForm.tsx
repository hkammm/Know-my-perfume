
import React, { useState } from 'react';
import { UserPreferences, Gender, TimeOfDay, Occasion, Intensity, Season, ScentNote } from '../types';
import { SCENT_NOTES_LIST, ICONS } from '../constants';

interface PreferenceFormProps {
  onComplete: (prefs: UserPreferences) => void;
}

const PreferenceForm: React.FC<PreferenceFormProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [prefs, setPrefs] = useState<UserPreferences>({
    gender: '',
    timeOfDay: '',
    occasion: '',
    scentNotes: [],
    intensity: '',
    season: ''
  });

  const totalSteps = 6;

  const handleNext = () => {
    if (step < totalSteps) setStep(step + 1);
    else onComplete(prefs);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const updatePref = (key: keyof UserPreferences, value: any) => {
    setPrefs(prev => ({ ...prev, [key]: value }));
  };

  const toggleScentNote = (note: ScentNote) => {
    setPrefs(prev => {
      const exists = prev.scentNotes.includes(note);
      return {
        ...prev,
        scentNotes: exists 
          ? prev.scentNotes.filter(n => n !== note)
          : [...prev.scentNotes, note]
      };
    });
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-3xl font-serif text-center mb-8">Who is this scent for?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {Object.values(Gender).map(g => (
                <button
                  key={g}
                  onClick={() => updatePref('gender', g)}
                  className={`p-6 border rounded-sm transition-all text-lg tracking-wide ${prefs.gender === g ? 'bg-black text-white border-black' : 'hover:border-amber-300'}`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-3xl font-serif text-center mb-8">When do you plan to wear it?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {Object.values(TimeOfDay).map(t => (
                <button
                  key={t}
                  onClick={() => updatePref('timeOfDay', t)}
                  className={`p-6 border rounded-sm transition-all text-lg tracking-wide ${prefs.timeOfDay === t ? 'bg-black text-white border-black' : 'hover:border-amber-300'}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-3xl font-serif text-center mb-8">Choose your occasion</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {Object.values(Occasion).map(o => (
                <button
                  key={o}
                  onClick={() => updatePref('occasion', o)}
                  className={`p-6 border rounded-sm transition-all text-lg tracking-wide ${prefs.occasion === o ? 'bg-black text-white border-black' : 'hover:border-amber-300'}`}
                >
                  {o}
                </button>
              ))}
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-3xl font-serif text-center mb-4">Select your preferred notes</h2>
            <p className="text-center text-gray-500 mb-8 italic">Choose as many as you like</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {SCENT_NOTES_LIST.map(note => (
                <button
                  key={note}
                  onClick={() => toggleScentNote(note as ScentNote)}
                  className={`p-4 border rounded-sm transition-all text-sm uppercase tracking-widest flex items-center justify-between ${prefs.scentNotes.includes(note as ScentNote) ? 'bg-amber-50 border-amber-400 text-amber-900 font-bold' : 'hover:border-amber-300'}`}
                >
                  {note}
                  {prefs.scentNotes.includes(note as ScentNote) && <ICONS.Check className="w-4 h-4" />}
                </button>
              ))}
            </div>
          </div>
        );
      case 5:
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-3xl font-serif text-center mb-8">Fragrance intensity</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {Object.values(Intensity).map(i => (
                <button
                  key={i}
                  onClick={() => updatePref('intensity', i)}
                  className={`p-6 border rounded-sm transition-all text-lg tracking-wide ${prefs.intensity === i ? 'bg-black text-white border-black' : 'hover:border-amber-300'}`}
                >
                  {i}
                </button>
              ))}
            </div>
          </div>
        );
      case 6:
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-3xl font-serif text-center mb-8">Preferred season</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {Object.values(Season).map(s => (
                <button
                  key={s}
                  onClick={() => updatePref('season', s)}
                  className={`p-6 border rounded-sm transition-all text-lg tracking-wide ${prefs.season === s ? 'bg-black text-white border-black' : 'hover:border-amber-300'}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const isCurrentStepValid = () => {
    switch (step) {
      case 1: return !!prefs.gender;
      case 2: return !!prefs.timeOfDay;
      case 3: return !!prefs.occasion;
      case 4: return prefs.scentNotes.length > 0;
      case 5: return !!prefs.intensity;
      case 6: return !!prefs.season;
      default: return false;
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <div className="mb-12">
        <div className="flex justify-between mb-2">
          <span className="text-xs uppercase tracking-widest text-amber-800 font-bold">Step {step} of {totalSteps}</span>
          <span className="text-xs uppercase tracking-widest text-gray-400">{Math.round((step/totalSteps)*100)}% Complete</span>
        </div>
        <div className="w-full h-1 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-amber-400 transition-all duration-500" 
            style={{ width: `${(step / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      <div className="min-h-[400px]">
        {renderStep()}
      </div>

      <div className="mt-16 flex justify-between">
        <button
          onClick={handleBack}
          disabled={step === 1}
          className={`flex items-center space-x-2 text-sm uppercase tracking-widest px-6 py-3 border rounded-sm transition-all ${step === 1 ? 'opacity-0 cursor-default' : 'hover:bg-gray-50'}`}
        >
          <ICONS.ChevronLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <button
          onClick={handleNext}
          disabled={!isCurrentStepValid()}
          className={`flex items-center space-x-2 text-sm uppercase tracking-widest px-8 py-3 rounded-sm transition-all ${isCurrentStepValid() ? 'bg-black text-white hover:bg-neutral-800' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
        >
          <span>{step === totalSteps ? 'Reveal My Scents' : 'Continue'}</span>
          {step !== totalSteps && <ICONS.ArrowRight className="w-4 h-4" />}
          {step === totalSteps && <ICONS.Sparkles className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
};

export default PreferenceForm;
