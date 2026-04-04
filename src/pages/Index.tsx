import { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Volume2, VolumeX } from "lucide-react";
import { toast } from "sonner";

const AUDIO_URL =
  "https://cdn.pixabay.com/audio/2024/11/28/audio_3a4e5a1595.mp3";

const letterParagraphs = [
  { type: "greeting", text: "My Love, My Ife ❤️," },
  {
    type: "body",
    text: "I need you to truly hear me—not just my words, but my heart behind them.",
  },
  {
    type: "body",
    text: "I know I haven't been as available as I should be. I know there are moments when it feels like I'm distant, like I'm not giving you enough of me. But please understand this isn't because I don't care. It's not because you don't matter. It's because I'm trying… trying my best to balance everything, even when it gets overwhelming.",
  },
  {
    type: "body",
    text: "And in all of this, one thing has never changed—you.",
  },
  {
    type: "emphasis",
    lines: [
      "You are still my Ife.",
      "My love.",
      "My heart lock.",
      "My one and only.",
    ],
  },
  {
    type: "body",
    text: "Everything I do, every effort I make, is with the intention of building something better for us. I want to make you happy. I want to treat you right. I want to be the person you can always count on, even when I'm not physically there every moment.",
  },
  {
    type: "body",
    text: "Please don't mistake my absence for lack of love.\nBecause the truth is… I love you deeply. More than I sometimes even know how to express.",
  },
  {
    type: "body",
    text: "I don't want to lose you.\nNot now. Not ever.",
  },
  {
    type: "body",
    text: "So I'm asking you—stay with me. Be patient with me. Trust me. Believe in what we have, even in moments when it feels uncertain.",
  },
  {
    type: "body",
    text: "Because you are not just someone in my life…\nYou are the one.",
  },
  {
    type: "body",
    text: "And I'm still here. Still choosing you. Always.",
  },
  { type: "closing", text: "Forever yours," },
  { type: "signature", text: "Your Love ❤️" },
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

// Wax seal component
function WaxSeal({ onClick }: { onClick: () => void }) {
  return (
    <motion.button
      onClick={onClick}
      className="wax-seal cursor-pointer"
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

// Ornamental divider
function Ornament() {
  return (
    <div className="ornament-divider my-6">
      <span style={{ fontFamily: "'Great Vibes', cursive", fontSize: "1.2rem" }}>
        ❦
      </span>
    </div>
  );
}

// Letter paragraph renderer
function LetterBlock({
  para,
  index,
}: {
  para: (typeof letterParagraphs)[number];
  index: number;
}) {
  const delay = 1.5 + index * 0.35;

  if (para.type === "greeting") {
    return (
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 0.8 }}
        className="letter-greeting text-3xl sm:text-4xl mb-8"
      >
        {para.text}
      </motion.h2>
    );
  }

  if (para.type === "emphasis" && "lines" in para) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 0.8 }}
        className="my-6 pl-4 sm:pl-6"
        style={{ borderLeft: "2px solid hsl(var(--gold) / 0.4)" }}
      >
        {para.lines!.map((line, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: delay + 0.15 * i, duration: 0.6 }}
            className="letter-text text-lg sm:text-xl italic"
          >
            {line}
          </motion.p>
        ))}
      </motion.div>
    );
  }

  if (para.type === "closing") {
    return (
      <>
        <Ornament />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay, duration: 0.8 }}
          className="letter-text text-lg mt-8 mb-1"
        >
          {para.text}
        </motion.p>
      </>
    );
  }

  if (para.type === "signature") {
    return (
      <motion.p
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay, duration: 0.8 }}
        className="letter-signature text-3xl sm:text-4xl mt-2 mb-4"
      >
        {para.text}
      </motion.p>
    );
  }

  // Body
  return (
    <motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.8 }}
      className="letter-text mb-5 whitespace-pre-line"
    >
      {para.text}
    </motion.p>
  );
}

// Decision buttons
function DecisionButtons() {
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

  const delay = 1.5 + letterParagraphs.length * 0.35 + 0.5;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 1 }}
      className="mt-10 text-center space-y-5"
    >
      <p
        className="text-lg"
        style={{
          fontFamily: "'Dancing Script', cursive",
          color: "hsl(var(--ink))",
        }}
      >
        Will you stay with me? ❤️
      </p>

      <AnimatePresence mode="wait">
        {chosen === null ? (
          <motion.div
            key="buttons"
            className="flex gap-6 justify-center"
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <motion.button
              whileHover={{ scale: 1.08, boxShadow: "0 0 25px hsl(42 80% 50% / 0.5)" }}
              whileTap={{ scale: 0.95 }}
              onClick={handleYes}
              className="btn-glow px-8 py-3 rounded-lg font-medium shadow-lg"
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
          <motion.div
            key="yes-response"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-3"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <Heart className="w-12 h-12 mx-auto" style={{ color: "hsl(var(--wax-red))", fill: "hsl(var(--wax-red))" }} />
            </motion.div>
            <p className="letter-signature text-2xl">Forever & Always ❤️</p>
          </motion.div>
        ) : (
          <motion.div
            key="no-response"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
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
  const [muted, setMuted] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio(AUDIO_URL);
    audio.loop = true;
    audio.volume = 0.2;
    audioRef.current = audio;
    return () => {
      audio.pause();
      audio.src = "";
    };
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

  // Intro — sealed letter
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
          {/* Envelope shape */}
          <motion.div
            className="mx-auto w-72 sm:w-80 rounded-lg p-8 relative"
            style={{
              background: "linear-gradient(170deg, hsl(36 40% 82%), hsl(34 35% 72%))",
              boxShadow: "0 20px 60px hsl(0 0% 0% / 0.4), inset 0 0 30px hsl(33 30% 50% / 0.2)",
              border: "1px solid hsl(33 25% 60% / 0.3)",
            }}
          >
            {/* Envelope flap */}
            <div
              className="absolute -top-1 left-0 right-0 h-20"
              style={{
                background: "linear-gradient(180deg, hsl(34 38% 75%), transparent)",
                clipPath: "polygon(0 0, 50% 70%, 100% 0)",
                opacity: 0.6,
              }}
            />

            <div className="pt-8 space-y-6">
              <p
                className="text-lg"
                style={{
                  fontFamily: "'Dancing Script', cursive",
                  color: "hsl(25 50% 25%)",
                }}
              >
                A letter for you…
              </p>

              <WaxSeal onClick={handleOpen} />

              <p
                className="text-sm"
                style={{
                  fontFamily: "'Dancing Script', cursive",
                  color: "hsl(25 40% 40%)",
                }}
              >
                Break the seal to read
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  // Letter
  return (
    <div className="min-h-screen parchment-bg overflow-x-hidden relative py-8 px-4">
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

      {/* Letter paper */}
      <motion.div
        initial={{ opacity: 0, scaleY: 0.01 }}
        animate={{ opacity: 1, scaleY: 1 }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "top center" }}
        className="max-w-2xl mx-auto"
      >
        <div className="parchment-paper burnt-edge rounded-sm p-8 sm:p-12 md:p-16 relative">
          {/* Top ornament */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ delay: 1, duration: 1 }}
            className="text-center mb-8"
            style={{ color: "hsl(var(--gold))" }}
          >
            <span style={{ fontFamily: "'Great Vibes', cursive", fontSize: "2rem" }}>
              ❦ ❦ ❦
            </span>
          </motion.div>

          {/* Letter content */}
          {letterParagraphs.map((para, i) => (
            <LetterBlock key={i} para={para} index={i} />
          ))}

          {/* Decision */}
          <DecisionButtons />

          {/* Bottom ornament */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            transition={{ delay: letterParagraphs.length * 0.35 + 2, duration: 1 }}
            className="text-center mt-12"
            style={{ color: "hsl(var(--gold))" }}
          >
            <span style={{ fontFamily: "'Great Vibes', cursive", fontSize: "1.5rem" }}>
              ∞ ❤️ ∞
            </span>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
