import React, { useState } from 'react';

export const LabDecorations: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none" aria-hidden="true">
      {/* Pastel Cartoon Lab Background Image */}
      {!imgError && (
        <img
          src="/src/assets/images/pastel_lab_background_1795760370395.jpg"
          alt=""
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="absolute inset-0 w-full h-full object-cover opacity-30 scale-105"
        />
      )}

      {/* Soft Pastel Gradient Veil */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 15% 18%, rgba(233, 213, 255, 0.72), transparent 46%), radial-gradient(circle at 86% 16%, rgba(165, 243, 252, 0.68), transparent 44%), radial-gradient(circle at 80% 85%, rgba(251, 207, 232, 0.65), transparent 46%), radial-gradient(circle at 18% 82%, rgba(254, 240, 138, 0.55), transparent 45%), linear-gradient(160deg, rgba(245, 243, 255, 0.85) 0%, rgba(236, 254, 255, 0.82) 55%, rgba(253, 242, 248, 0.85) 100%)',
        }}
      />

      {/* Floating Pastel Bubbles */}
      <div className="animate-float-bubble absolute top-[12%] left-[5%] w-12 h-12 rounded-full bg-cyan-200/50 border-2 border-white/80" />
      <div
        className="animate-float-bubble absolute top-[26%] right-[4%] w-16 h-16 rounded-full bg-pink-200/45 border-2 border-white/80"
        style={{ animationDelay: '1.2s' }}
      />
      <div
        className="animate-float-bubble absolute bottom-[18%] left-[7%] w-10 h-10 rounded-full bg-yellow-200/55 border-2 border-white/80"
        style={{ animationDelay: '2.1s' }}
      />
      <div
        className="animate-float-bubble absolute bottom-[10%] right-[12%] w-14 h-14 rounded-full bg-purple-200/50 border-2 border-white/80"
        style={{ animationDelay: '0.7s' }}
      />

      {/* Twinkling Science Stars */}
      <svg className="animate-twinkle absolute top-[9%] left-[24%] w-7 h-7 text-yellow-400/80" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l2.4 6.2L21 10l-5.2 4 1.6 6.5L12 17l-5.4 3.5L8.2 14 3 10l6.6-1.8L12 2Z" />
      </svg>
      <svg
        className="animate-twinkle absolute top-[18%] right-[22%] w-6 h-6 text-pink-400/75"
        style={{ animationDelay: '1.4s' }}
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 2l2.4 6.2L21 10l-5.2 4 1.6 6.5L12 17l-5.4 3.5L8.2 14 3 10l6.6-1.8L12 2Z" />
      </svg>
      <svg
        className="animate-twinkle absolute bottom-[22%] right-[6%] w-8 h-8 text-cyan-400/70"
        style={{ animationDelay: '2.4s' }}
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 2l2.4 6.2L21 10l-5.2 4 1.6 6.5L12 17l-5.4 3.5L8.2 14 3 10l6.6-1.8L12 2Z" />
      </svg>

      {/* Orbiting Atom Decoration */}
      <svg className="animate-orbit absolute top-[54%] left-[2%] w-20 h-20 opacity-35" viewBox="0 0 64 64" fill="none">
        <ellipse cx="32" cy="32" rx="26" ry="10" transform="rotate(30 32 32)" stroke="#8B5CF6" strokeWidth="2.5" />
        <ellipse cx="32" cy="32" rx="26" ry="10" transform="rotate(-30 32 32)" stroke="#06B6D4" strokeWidth="2.5" />
        <ellipse cx="32" cy="32" rx="26" ry="10" transform="rotate(90 32 32)" stroke="#EC4899" strokeWidth="2.5" />
        <circle cx="32" cy="32" r="5" fill="#FACC15" />
      </svg>
    </div>
  );
};
