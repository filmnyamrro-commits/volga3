import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { CAT_SKINS } from '../data/gameData';
import { CatMood } from '../types/game';

interface SillyCatAvatarProps {
  skinId: string;
  mood?: CatMood;
  isTalking?: boolean;
  isBot?: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES = {
  xs: 'w-9 h-9',
  sm: 'w-11 h-11',
  md: 'w-16 h-16',
  lg: 'w-28 h-28',
};

export const SillyCatAvatar: React.FC<SillyCatAvatarProps> = ({
  skinId,
  mood = 'idle',
  isTalking = false,
  isBot = false,
  size = 'md',
  className = '',
}) => {
  const skin = CAT_SKINS.find((s) => s.id === skinId) ?? CAT_SKINS[0];
  const [blinking, setBlinking] = useState(false);

  // Occasional natural eye blink
  useEffect(() => {
    const blinkLoop = window.setInterval(() => {
      setBlinking(true);
      window.setTimeout(() => setBlinking(false), 140);
    }, 3400);
    return () => window.clearInterval(blinkLoop);
  }, []);

  const fur = isBot ? '#CBD5E1' : skin.furColor;
  const outline = isBot ? '#312059' : '#120E1D';
  const earInner = isBot ? '#38BDF8' : skin.earInner;
  const coat = isBot ? '#64748B' : skin.coatColor;
  const trim = isBot ? '#22D3EE' : skin.coatTrim;

  const activeTalk = isTalking || mood === 'talking';

  return (
    <motion.div
      className={`relative inline-flex items-center justify-center select-none ${SIZE_CLASSES[size]} ${className}`}
      animate={
        activeTalk
          ? { y: [0, -3.5, 0], rotate: [0, -3, 3, 0] }
          : mood === 'happy'
          ? { y: [0, -6, 0], scale: [1, 1.06, 1] }
          : mood === 'oops'
          ? { rotate: [-4, 4, -4, 0] }
          : { y: [0, -1.5, 0] }
      }
      transition={{
        duration: activeTalk ? 0.42 : mood === 'happy' ? 0.6 : 2.6,
        repeat: activeTalk || mood === 'idle' ? Infinity : 1,
        ease: 'easeInOut',
      }}
    >
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full drop-shadow-sm"
        aria-label={isBot ? 'Robo-Mittens' : skin.name}
      >
        {/* Wagging Tail */}
        <motion.path
          d="M89 95c15-4 20-17 13-25"
          fill="none"
          stroke={fur}
          strokeWidth="10"
          strokeLinecap="round"
          animate={{ rotate: [-7, 10, -7] }}
          transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '89px', originY: '95px' }}
        />
        <motion.path
          d="M89 95c15-4 20-17 13-25"
          fill="none"
          stroke={outline}
          strokeWidth="3"
          strokeLinecap="round"
          animate={{ rotate: [-7, 10, -7] }}
          transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '89px', originY: '95px' }}
        />

        {/* Lab Coat / Body */}
        <path
          d="M32 109c2-18 12-26 28-26s26 8 28 26H32Z"
          fill={coat}
          stroke={outline}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Coat Center Line & Lapel */}
        <path d="M60 83v26" stroke={trim} strokeWidth="4" strokeLinecap="round" />
        <path
          d="M46 85l14 13 14-13"
          fill="none"
          stroke={outline}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Cat Ears */}
        <path
          d="M27 52L22 21l25 14Z"
          fill={fur}
          stroke={outline}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M30 45L26 27l15 8Z" fill={earInner} />
        <path
          d="M93 52l5-31-25 14Z"
          fill={fur}
          stroke={outline}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M90 45l4-18-15 8Z" fill={earInner} />

        {/* Head */}
        <ellipse
          cx="60"
          cy="61"
          rx="34"
          ry="29"
          fill={fur}
          stroke={outline}
          strokeWidth="3"
        />

        {/* Soft Rosy Cheeks */}
        <ellipse cx="35" cy="67" rx="5.5" ry="3.2" fill="#FB7185" opacity="0.8" />
        <ellipse cx="85" cy="67" rx="5.5" ry="3.2" fill="#FB7185" opacity="0.8" />

        {/* Eyes: Bright Yellow Eyes for SillyCat (Cyan Visor for Bot) */}
        {isBot ? (
          <>
            <rect
              x="34"
              y="48"
              width="52"
              height="16"
              rx="8"
              fill="#0F172A"
              stroke={outline}
              strokeWidth="2.5"
            />
            <circle cx="47" cy="56" r="4" fill="#22D3EE" />
            <circle cx="73" cy="56" r="4" fill="#22D3EE" />
          </>
        ) : blinking ? (
          <>
            <path
              d="M38 58q6.5 4.5 13 0"
              fill="none"
              stroke="#FACC15"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M69 58q6.5 4.5 13 0"
              fill="none"
              stroke="#FACC15"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </>
        ) : mood === 'oops' ? (
          <>
            <path
              d="M40 52l9 9m0-9l-9 9"
              stroke="#FACC15"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M71 52l9 9m0-9l-9 9"
              stroke="#FACC15"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            {/* Left Yellow Eye */}
            <circle
              cx="45"
              cy="57"
              r="8.2"
              fill="#FACC15"
              stroke="#120E1D"
              strokeWidth="1.5"
            />
            <ellipse cx="45.5" cy="57.5" rx="4.4" ry="5.5" fill="#18122B" />
            <circle cx="43.5" cy="54.2" r="2.2" fill="#FFFFFF" />
            <circle cx="47.5" cy="60" r="1.1" fill="#FEF08A" />

            {/* Right Yellow Eye */}
            <circle
              cx="75"
              cy="57"
              r="8.2"
              fill="#FACC15"
              stroke="#120E1D"
              strokeWidth="1.5"
            />
            <ellipse cx="74.5" cy="57.5" rx="4.4" ry="5.5" fill="#18122B" />
            <circle cx="72.5" cy="54.2" r="2.2" fill="#FFFFFF" />
            <circle cx="76.5" cy="60" r="1.1" fill="#FEF08A" />
          </>
        )}

        {/* NO MOUTH (Clean smooth black face below the eyes!) */}

        {/* Whiskers */}
        {!isBot && (
          <path
            d="M20 60l11 2M19 66l11-1M100 60l-11 2M101 66l-11-1"
            stroke="#A78BFA"
            strokeOpacity="0.65"
            strokeWidth="2"
            strokeLinecap="round"
          />
        )}

        {/* Signature Cute Pink Bow on Ear (Always shown for SillyCat!) */}
        {!isBot && (
          <motion.g
            animate={activeTalk ? { rotate: [-5, 6, -5] } : { rotate: 0 }}
            transition={{ duration: 0.35, repeat: activeTalk ? Infinity : 0 }}
            style={{ originX: '37px', originY: '31px' }}
          >
            <g transform="translate(37, 31) rotate(-22)">
              {/* Left Bow Loop */}
              <path
                d="M-2 0c-8-8-14-6-14 0s6 8 14 0Z"
                fill="#F472B6"
                stroke="#120E1D"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              {/* Right Bow Loop */}
              <path
                d="M2 0c8-8 14-6 14 0s-6 8-14 0Z"
                fill="#F472B6"
                stroke="#120E1D"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              {/* Polka Dot Highlights */}
              <circle cx="-9" cy="-1.5" r="1.5" fill="#FCE7F3" />
              <circle cx="9" cy="-1.5" r="1.5" fill="#FCE7F3" />
              {/* Center Knot */}
              <circle
                cx="0"
                cy="0"
                r="4.2"
                fill="#EC4899"
                stroke="#120E1D"
                strokeWidth="2.2"
              />
            </g>
          </motion.g>
        )}

        {/* Bot Antenna */}
        {isBot && (
          <>
            <path
              d="M60 32V17"
              stroke="#312059"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle
              cx="60"
              cy="14"
              r="5"
              fill="#22D3EE"
              stroke="#312059"
              strokeWidth="2.5"
            />
          </>
        )}

        {/* Extra Unlockable Skin Accessories */}
        {!isBot && skin.hatType === 'pinkGlasses' && (
          <g>
            <circle
              cx="45"
              cy="57"
              r="11"
              fill="#FBCFE8"
              fillOpacity="0.22"
              stroke="#F472B6"
              strokeWidth="2.6"
            />
            <circle
              cx="75"
              cy="57"
              r="11"
              fill="#FBCFE8"
              fillOpacity="0.22"
              stroke="#F472B6"
              strokeWidth="2.6"
            />
            <path d="M56 57h8" stroke="#F472B6" strokeWidth="2.6" />
          </g>
        )}

        {!isBot && skin.hatType === 'astro' && (
          <g>
            <circle
              cx="60"
              cy="57"
              r="42"
              fill="#BAE6FD"
              fillOpacity="0.16"
              stroke="#22D3EE"
              strokeWidth="2.8"
            />
            <path
              d="M32 37c6-7 16-11 28-11"
              stroke="#FFFFFF"
              strokeWidth="2.6"
              strokeLinecap="round"
              opacity="0.75"
            />
          </g>
        )}

        {!isBot && skin.hatType === 'lightning' && (
          <g>
            <path
              d="M62 11l-8 13h6l-2 9 9-13h-6l1-9Z"
              fill="#FACC15"
              stroke="#120E1D"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </g>
        )}

        {!isBot && skin.hatType === 'wizard' && (
          <g>
            <path
              d="M42 33h36l-5-3-13-19-13 19-5 3Z"
              fill="#7C3AED"
              stroke="#120E1D"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path
              d="M60 17l1.5 3 3.2.4-2.3 2.2.6 3.2-3-1.6-3 1.6.6-3.2-2.3-2.2 3.2-.4L60 17Z"
              fill="#FDE047"
            />
          </g>
        )}

        {!isBot && skin.hatType === 'crown' && (
          <g>
            <path
              d="M44 33l4-12 8 7 4-10 4 10 8-7 4 12H44Z"
              fill="#FACC15"
              stroke="#120E1D"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <circle cx="60" cy="25" r="2.2" fill="#EC4899" />
          </g>
        )}

        {!isBot && skin.hatType === 'beret' && (
          <g>
            <ellipse
              cx="63"
              cy="28"
              rx="20"
              ry="9.5"
              transform="rotate(-8 63 28)"
              fill="#C4B5FD"
              stroke="#120E1D"
              strokeWidth="2.4"
            />
            <path
              d="M61 17l3-4"
              stroke="#120E1D"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="71" cy="27" r="2.6" fill="#5EEAD4" stroke="#120E1D" strokeWidth="1.5" />
          </g>
        )}

        {!isBot && skin.hatType === 'beakerHat' && (
          <g>
            <path
              d="M53 13h14l2 17c.2 1.6-1 3-2.6 3H53.6c-1.6 0-2.8-1.4-2.6-3l2-17Z"
              fill="#ECFEFF"
              stroke="#120E1D"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M52 24h16l1 6H51l1-6Z"
              fill="#22D3EE"
              fillOpacity="0.85"
            />
            <rect x="51" y="10" width="18" height="3.8" rx="1.8" fill="#A5F3FC" stroke="#120E1D" strokeWidth="2" />
            <circle cx="57" cy="21" r="1.8" fill="#67E8F9" />
            <circle cx="63" cy="18" r="1.4" fill="#A5F3FC" />
          </g>
        )}

        {!isBot && skin.hatType === 'halo' && (
          <g>
            <ellipse
              cx="60"
              cy="17"
              rx="20"
              ry="5.5"
              fill="none"
              stroke="#FDE047"
              strokeWidth="4.2"
            />
            <ellipse
              cx="60"
              cy="17"
              rx="20"
              ry="5.5"
              fill="none"
              stroke="#F472B6"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <path
              d="M27 26l1.5 3.2 3.2 1.5-3.2 1.5-1.5 3.2-1.5-3.2-3.2-1.5 3.2-1.5Z"
              fill="#FDE047"
            />
            <path
              d="M93 23l1.3 2.6 2.6 1.3-2.6 1.3-1.3 2.6-1.3-2.6-2.6-1.3 2.6-1.3Z"
              fill="#67E8F9"
            />
          </g>
        )}

        {!isBot && skin.hatType === 'tiara' && (
          <g>
            <path
              d="M42 33l5-10 7 6 6-14 6 14 7-6 5 10H42Z"
              fill="#67E8F9"
              stroke="#120E1D"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <polygon
              points="60,18 63,24 60,29 57,24"
              fill="#F472B6"
              stroke="#120E1D"
              strokeWidth="1.4"
            />
            <circle cx="48" cy="28" r="2" fill="#FDE047" />
            <circle cx="72" cy="28" r="2" fill="#FDE047" />
            <path
              d="M28 24l1.5 3 3 1.5-3 1.5-1.5 3-1.5-3-3-1.5 3-1.5Z"
              fill="#A5F3FC"
            />
            <path
              d="M92 26l1.2 2.4 2.4 1.2-2.4 1.2-1.2 2.4-1.2-2.4-2.4-1.2 2.4-1.2Z"
              fill="#FDE047"
            />
          </g>
        )}

        {!isBot && skin.hatType === 'kpopHeadset' && (
          <g>
            {/* Pastel Idol Headband */}
            <path
              d="M27 56c1-21 15-31 33-31s32 10 33 31"
              fill="none"
              stroke="#5EEAD4"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            <path
              d="M32 45c7-13 17-19 28-19s21 6 28 19"
              fill="none"
              stroke="#F472B6"
              strokeWidth="1.8"
              strokeDasharray="4 4"
              strokeLinecap="round"
            />
            {/* Glowing Idol Earpiece on Right Cheek */}
            <rect
              x="89"
              y="47"
              width="10"
              height="19"
              rx="5"
              fill="#22D3EE"
              stroke="#120E1D"
              strokeWidth="2.2"
            />
            <circle cx="94" cy="56.5" r="2.6" fill="#F472B6" />
            {/* Sleek Stage Mic Arm (stays clear of smooth mouthless face) */}
            <path
              d="M92 64c-3 8-9 12-16 13"
              fill="none"
              stroke="#120E1D"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <ellipse
              cx="74"
              cy="77"
              rx="4"
              ry="2.8"
              fill="#F472B6"
              stroke="#120E1D"
              strokeWidth="1.6"
            />
            {/* Stage Star & Heart Sparkles */}
            <path
              d="M22 20c0-2.4 2.2-3.8 4-2.2 1.8-1.6 4-.2 4 2.2 0 3.2-4 5.8-4 5.8s-4-2.6-4-5.8Z"
              fill="#F472B6"
              stroke="#120E1D"
              strokeWidth="1.4"
            />
            <path
              d="M96 20l1.4 2.8 2.8 1.4-2.8 1.4-1.4 2.8-1.4-2.8-2.8-1.4 2.8-1.4Z"
              fill="#FDE047"
            />
          </g>
        )}
      </svg>
    </motion.div>
  );
};
