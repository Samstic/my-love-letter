import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Volume2, VolumeX, ArrowRight } from "lucide-react";
import { toast } from "sonner";

const AUDIO_URL =
  "https://cdn.pixabay.com/audio/2024/11/28/audio_3a4e5a1595.mp3";

const steps = [
  {
    type: "greeting",
    text: "My Love, My Ife ❤️,",
  },
  {
    type: "body",
    text: "I need you to truly hear me—not just my words, but my heart behind them.",
  },
  {
    type: "body",
    text: "I know I haven't been as available as I should be. I know there are moments when it feels like I'm distant, like I'm not giving you enough of me.\n\nBut please understand this isn't because I don't care. It's not because you don't matter. It's because I'm trying… trying my best to balance everything, even when it gets overwhelming.",
  },
  {
    type: "body",
    text: "And in all of this, one thing has never changed—you.",
  },
  {
    type: "emphasis",
    text: "You are still my Ife.\nMy love.\nMy heart lock.\nMy one and only.",
  },
  {
    type: "body",
    text: "Everything I do, every effort I make, is with the intention of building something better for us.\n\nI want to make you happy. I want to treat you right. I want to be the person you can always count on, even when I'm not physically there every moment.",
  },
  {
    type: "body",
    text: "Please don't mistake my absence for lack of love.\n\nBecause the truth is… I love you deeply. More than I sometimes even know how to express.",
  },
  {
    type: "body",
    text: "I don't want to lose you.\nNot now. Not ever.",
  },
  {
    type: "body",
    text: "So I'm asking you—stay with me. Be patient with me. Trust me.\n\nBelieve in what we have, even in moments when it feels uncertain.",
  },
  {
    type: "body",
    text: "Because you are not just someone in my life…\nYou are the one.\n\nAnd I'm still here. Still choosing you. Always.",
  },
  {
    type: "closing",
    text: "Forever yours,\nYour Love ❤️",
  },
];

// Dust particles
function DustParticles() {
  useEffect(() => {
    const interval = setInterval(() => {
      const p = document.createElement("div");
      p.className = "dust-particle";
      p.style.left = Math.random() * 100 + "vw";
      p.style.animationDuration = 6 + Math.random() * 6 + "s";
      p.style.width = p.style.height = 2 + Math.random() * 3 + "px";
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 12000);
    }, 400);
    return () => clearInterval(interval);
  }, []);
  return null;
}

// Wax seal
function WaxSeal({ onClick }: { onClick: () => void }) {
  return (
    <motion.button
      onClick={onClick}
      className="wax-seal cursor-pointer mx-auto"
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.5 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      aria-label="Open the letter"
    >
      ♥
    </motion.button>
  );
}

// Typewriter hook
function useTypewriter(text: string, speed = 30) {
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    setDisplayed("");
    setTyping(true);
    let i = 0;
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.substring(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
        setTyping(false);
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);

  return { displayed, typing };
}

// Phase card content
function PhaseContent({ step, onNext, isLast }: { step: typeof steps[number]; onNext: () => void; isLast: boolean }) {
  const { displayed, typing } = useTypewriter(step.text, 28);

  const isGreeting = step.type === "greeting";
  const isEmphasis = step.type === "emphasis";
  const isClosing = step.type === "closing";

  return (
    <motion.div
      key={step.text}
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -30, scale: 0.97 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center"
    >
      {/* Text area */}
      <div className="w-full text-center px-2 min-h-[120px] flex items-center justify-center">
        {isGreeting ? (
          <h2 className="letter-greeting text-3xl sm:text-4xl leading-relaxed">
            {displayed}
            {typing && <CursorBlink />}
          </h2>
        ) : isEmphasis ? (
          <div
            className="text-left pl-4 sm:pl-6 w-full"
            style={{ borderLeft: "2px solid hsl(var(--gold) / 0.5)" }}
          >
            <p className="letter-text text-xl sm:text-2xl italic whitespace-pre-line leading-[2.2]">
              {displayed}
              {typing && <CursorBlink />}
            </p>
          </div>
        ) : isClosing ? (
          <div className="space-y-2">
            <div className="ornament-divider mb-6">
              <span style={{ fontFamily: "'Great Vibes', cursive", fontSize: "1.2rem" }}>❦</span>
            </div>
            <p className="letter-signature text-2xl sm:text-3xl whitespace-pre-line leading-[2]">
              {displayed}
              {typing && <CursorBlink />}
            </p>
          </div>
        ) : (
          <p className="letter-text text-xl sm:text-2xl whitespace-pre-line leading-[2] text-left w-full">
            {displayed}
            {typing && <CursorBlink />}
          </p>
        )}
      </div>

      {/* Next button — only visible after typing finishes */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: typing ? 0 : 1 }}
        transition={{ duration: 0.4 }}
        className="mt-8"
      >
        {!typing && (
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 25px hsl(42 80% 50% / 0.4)" }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="btn-glow px-8 py-3 rounded-lg font-medium shadow-lg flex items-center gap-2"
            style={{
              background: "linear-gradient(135deg, hsl(0 55% 45%), hsl(0 65% 35%))",
              color: "hsl(0 20% 90%)",
              fontFamily: "'Dancing Script', cursive",
              fontSize: "1.15rem",
              border: "1px solid hsl(0 40% 55% / 0.3)",
            }}
          >
            {isLast ? (
              <>Read my question <Heart className="w-4 h-4" /></>
            ) : (
              <>Continue <ArrowRight className="w-4 h-4" /></>
            )}
          </motion.button>
        )}
      </motion.div>
    </motion.div>
  );
}

function CursorBlink() {
  return (
    <motion.span
      animate={{ opacity: [1, 0] }}
      transition={{ repeat: Infinity, duration: 0.6 }}
      style={{ color: "hsl(var(--gold))" }}
    >
      |
    </motion.span>
  );
}

// Decision phase
function DecisionPhase() {
  const [chosen, setChosen] = useState<string | null>(null);

  const handleYes = () => {
    setChosen("yes");
    toast("You chose YES ❤️", {
      description: "Love wins. Always and forever.",
      duration: 8000,
      style: {
        background: "hsl(36 45% 88%)",
        color: "hsl(25 50% 18%)",
        border: "1px solid hsl(42 80% 50% / 0.4)",
        fontFamily: "'Dancing Script', cursive",
        fontSize: "1.1rem",
        boxShadow: "0 0 30px hsl(42 80% 50% / 0.2)",
      },
    });
  };

  const handleNo = () => {
    setChosen("no");
    toast("You chose NO 💔", {
      description: "But love never truly ends…",
      duration: 8000,
      style: {
        background: "hsl(36 45% 88%)",
        color: "hsl(25 50% 18%)",
        border: "1px solid hsl(0 40% 50% / 0.4)",
        fontFamily: "'Dancing Script', cursive",
        fontSize: "1.1rem",
      },
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 180 }}
      className="text-center space-y-8"
    >
      <motion.div
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        <Heart className="w-14 h-14 mx-auto" style={{ color: "hsl(var(--wax-red))", fill: "hsl(var(--wax-red))" }} />
      </motion.div>

      <p className="letter-greeting text-2xl sm:text-3xl">
        Will you stay with me? ❤️
      </p>
      <p className="letter-text text-lg" style={{ color: "hsl(var(--ink) / 0.6)" }}>
        I promise to do better this time
      </p>

      <AnimatePresence mode="wait">
        {chosen === null ? (
          <motion.div key="btns" className="flex gap-6 justify-center pt-2" exit={{ opacity: 0 }}>
            <motion.button
              whileHover={{ scale: 1.08, boxShadow: "0 0 25px hsl(42 80% 50% / 0.5)" }}
              whileTap={{ scale: 0.95 }}
              onClick={handleYes}
              className="btn-glow px-8 py-3 rounded-lg font-medium shadow-lg animate-pulse"
              style={{
                background: "linear-gradient(135deg, hsl(0 55% 45%), hsl(0 65% 35%))",
                color: "hsl(0 20% 90%)",
                fontFamily: "'Dancing Script', cursive",
                fontSize: "1.2rem",
                border: "1px solid hsl(0 40% 55% / 0.3)",
              }}
            >
              Yes ❤️
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleNo}
              className="px-8 py-3 rounded-lg font-medium border"
              style={{
                background: "hsl(33 25% 25%)",
                color: "hsl(35 20% 65%)",
                fontFamily: "'Dancing Script', cursive",
                fontSize: "1.2rem",
                borderColor: "hsl(33 25% 35%)",
              }}
            >
              No 💔
            </motion.button>
          </motion.div>
        ) : chosen === "yes" ? (
          <motion.div key="yes" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="space-y-3">
            <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1.5 }}>
              <Heart className="w-12 h-12 mx-auto" style={{ color: "hsl(var(--wax-red))", fill: "hsl(var(--wax-red))" }} />
            </motion.div>
            <p className="letter-signature text-2xl">Forever & Always ❤️</p>
          </motion.div>
        ) : (
          <motion.div key="no" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <p className="letter-text text-lg italic" style={{ color: "hsl(var(--ink) / 0.6)" }}>
              My heart waits for you, always…
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Index() {
  const [opened, setOpened] = useState(false);
  const [phase, setPhase] = useState(0);
  const [showDecision, setShowDecision] = useState(false);
  const [muted, setMuted] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio(AUDIO_URL);
    audio.loop = true;
    audio.volume = 0.2;
    audioRef.current = audio;
    return () => { audio.pause(); audio.src = ""; };
  }, []);

  const handleOpen = () => {
    setOpened(true);
    if (audioRef.current) {
      audioRef.current.play().then(() => setMuted(false)).catch(() => {});
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    if (muted) {
      audioRef.current.play().then(() => setMuted(false)).catch(() => {});
    } else {
      audioRef.current.pause();
      setMuted(true);
    }
  };

  const handleNext = () => {
    if (phase < steps.length - 1) {
      setPhase(phase + 1);
    } else {
      setShowDecision(true);
    }
  };

  // Intro — sealed envelope
  if (!opened) {
    return (
      <div className="h-screen flex items-center justify-center parchment-bg overflow-hidden relative">
        <DustParticles />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center space-y-8"
        >
          <motion.div
            className="mx-auto w-72 sm:w-80 rounded-lg p-8 relative"
            style={{
              background: "linear-gradient(170deg, hsl(36 40% 82%), hsl(34 35% 72%))",
              boxShadow: "0 20px 60px hsl(0 0% 0% / 0.4), inset 0 0 30px hsl(33 30% 50% / 0.2)",
              border: "1px solid hsl(33 25% 60% / 0.3)",
            }}
          >
            <div
              className="absolute -top-1 left-0 right-0 h-20"
              style={{
                background: "linear-gradient(180deg, hsl(34 38% 75%), transparent)",
                clipPath: "polygon(0 0, 50% 70%, 100% 0)",
                opacity: 0.6,
              }}
            />
            <div className="pt-8 space-y-6">
              <p style={{ fontFamily: "'Dancing Script', cursive", color: "hsl(25 50% 25%)", fontSize: "1.15rem" }}>
                A letter for you…
              </p>
              <WaxSeal onClick={handleOpen} />
              <p style={{ fontFamily: "'Dancing Script', cursive", color: "hsl(25 40% 40%)", fontSize: "0.9rem" }}>
                Break the seal to read
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  // Main — phase by phase
  return (
    <div className="h-screen flex flex-col items-center justify-center parchment-bg overflow-hidden relative px-4">
      <DustParticles />

      {/* Mute toggle */}
      <button
        onClick={toggleMute}
        className="fixed top-4 right-4 z-50 p-2.5 rounded-full transition-colors"
        style={{
          background: "hsl(var(--card) / 0.9)",
          border: "1px solid hsl(var(--border))",
          color: "hsl(var(--foreground))",
        }}
      >
        {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
      </button>

      {/* Progress dots */}
      {!showDecision && (
        <div className="flex gap-2 mb-6">
          {steps.map((_, i) => (
            <motion.div
              key={i}
              className="h-1.5 rounded-full"
              animate={{
                width: i === phase ? 24 : 8,
                background: i <= phase ? "hsl(var(--gold))" : "hsl(var(--border))",
              }}
              transition={{ duration: 0.3 }}
            />
          ))}
        </div>
      )}

      {/* Card */}
      <motion.div
        layout
        className="w-full max-w-lg parchment-paper burnt-edge rounded-md relative overflow-hidden"
        style={{ padding: "2rem 1.5rem" }}
        initial={{ opacity: 0, scaleY: 0.5 }}
        animate={{ opacity: 1, scaleY: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Decorative corner glows */}
        <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full blur-2xl" style={{ background: "hsl(var(--gold) / 0.1)" }} />
        <div className="absolute -bottom-8 -left-8 w-20 h-20 rounded-full blur-2xl" style={{ background: "hsl(var(--gold) / 0.05)" }} />

        {/* Top ornament */}
        <div className="text-center mb-6" style={{ color: "hsl(var(--gold) / 0.5)" }}>
          <span style={{ fontFamily: "'Great Vibes', cursive", fontSize: "1.5rem" }}>❦</span>
        </div>

        <AnimatePresence mode="wait">
          {!showDecision ? (
            <PhaseContent
              key={phase}
              step={steps[phase]}
              onNext={handleNext}
              isLast={phase === steps.length - 1}
            />
          ) : (
            <DecisionPhase key="decision" />
          )}
        </AnimatePresence>

        {/* Step counter */}
        {!showDecision && (
          <p className="text-center mt-6 text-sm" style={{ fontFamily: "'Dancing Script', cursive", color: "hsl(var(--ink) / 0.4)" }}>
            {phase + 1} of {steps.length}
          </p>
        )}

        {/* Bottom ornament */}
        <div className="text-center mt-4" style={{ color: "hsl(var(--gold) / 0.3)" }}>
          <span style={{ fontFamily: "'Great Vibes', cursive", fontSize: "1.2rem" }}>❦</span>
        </div>
      </motion.div>
    </div>
  );
}
