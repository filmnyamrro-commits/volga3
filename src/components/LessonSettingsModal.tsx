import React from 'react';
import { motion } from 'motion/react';
import { Check, GraduationCap, X } from 'lucide-react';
import { SCIENCE_CLASSES } from '../data/gameData';
import { ScienceClassId } from '../types/game';

interface LessonSettingsModalProps {
  selectedClass: ScienceClassId;
  onSelectClass: (classId: ScienceClassId) => void;
  onClose: () => void;
}

export const LessonSettingsModal: React.FC<LessonSettingsModalProps> = ({
  selectedClass,
  onSelectClass,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#241645]/45 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 14 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="w-full max-w-2xl max-h-[90vh] flex flex-col bg-white rounded-3xl border-4 border-cyan-300 shadow-[0_24px_60px_rgba(8,145,178,0.28)] overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="lesson-settings-title"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-cyan-100 via-purple-100 to-yellow-100 px-5 py-4 border-b-2 border-cyan-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-white border-2 border-cyan-300 flex items-center justify-center text-cyan-700 shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h2 id="lesson-settings-title" className="font-display text-2xl font-bold text-[#241645]">
                Science Lesson Settings
              </h2>
              <p className="text-xs font-bold text-purple-800">
                Choose a science lesson from Class 1 to Class 6 for all quiz spaces
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close lesson settings"
            className="w-10 h-10 rounded-2xl bg-white border-2 border-cyan-200 flex items-center justify-center text-[#241645] hover:bg-cyan-50 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Class 1 - Class 6 Grid */}
        <div className="p-5 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-3">
          {SCIENCE_CLASSES.map((lesson) => {
            const isSelected = selectedClass === lesson.id;
            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => onSelectClass(lesson.id)}
                className={`text-left rounded-2xl p-4 border-2 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-400 ${
                  isSelected
                    ? 'bg-gradient-to-br from-cyan-50 to-purple-50 border-cyan-600 shadow-sm'
                    : 'bg-white border-purple-200 hover:border-cyan-400 hover:bg-cyan-50/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-display font-bold text-base text-[#241645]">
                    {lesson.name}
                  </span>
                  {isSelected && (
                    <span className="w-6 h-6 rounded-full bg-cyan-600 text-white flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>

                <div className="text-xs font-extrabold text-purple-700 mb-1.5">
                  {lesson.subtitle}
                </div>

                <div className="text-[11px] font-bold text-slate-600 leading-snug">
                  {lesson.topics.join(' · ')}
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 bg-purple-50/70 border-t-2 border-purple-100 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-6 rounded-2xl bg-gradient-to-r from-cyan-600 to-purple-600 text-white font-display font-bold text-sm border-b-4 border-purple-900 hover:brightness-105 transition-all cursor-pointer"
          >
            Done
          </button>
        </div>
      </motion.div>
    </div>
  );
};
