import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Volume2, VolumeX, ArrowRight, Sparkles } from "lucide-react";

const config = {
  receiver: "Bidemi",
  sender: "From your bby Nifemi ❤️",
  steps: [
    "Hey Bidemi ❤️",
    "I've been thinking about us a lot lately...",
    "And honestly, I'm really sorry 😔",
    "You didn't deserve how I acted",
    "I truly miss what we had ❤️",
    "I'm ready to be better, for real this time 💕",
  ],
};

const FORMSPREE_URL = "https://formspree.io/f/your-id";

// Ambient background music (royalty-free gentle piano loop)
const AUDIO_URL =
  "https://cdn.pixabay.com/audio/2024/11/28/audio_3a4e5a1595.mp3";

const Index = () => {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [closed, setClosed] = useState(false);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(true);
  const [muted, setMuted] = useState(true);
  const [started, setStarted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Init audio
  useEffect(() => {
    const audio = new Audio(AUDIO_URL);
    audio.loop = true;
    audio.volume = 0.3;
    audioRef.current = audio;
    return () => {
      audio.pause();
      audio.src = "";
    };
  }, []);

  // Typewriter — fixed: use a ref-based index to avoid closure issues
  useEffect(() => {
    setText("");
    setTyping(true);
    const current = config.steps[step];
    let i = 0;

    const interval = setInterval(() => {
      if (i < current.length) {
        setText(current.substring(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
        setTyping(false);
      }
    }, 40);

    return () => clearInterval(interval);
  }, [step]);

  // Floating hearts
  useEffect(() => {
    const emojis = ["❤️", "💕", "💗", "✨", "💖"];
    const interval = setInterval(() => {
      const heart = document.createElement("div");
      heart.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
      heart.className = "floating-heart";
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.fontSize = 12 + Math.random() * 16 + "px";
      heart.style.animationDuration = 3 + Math.random() * 3 + "s";
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 6000);
    }, 600);
    return () => clearInterval(interval);
  }, []);

  const handleStart = () => {
    setStarted(true);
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

  const next = () => {
    if (step < config.steps.length - 1) setStep(step + 1);
    else setDone(true);
  };

  const sendResponse = async (answer: string) => {
    try {
      await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: answer,
          receiver: config.receiver,
          sender: config.sender,
          time: new Date().toLocaleString(),
        }),
      });
    } catch (err) {
      console.log("Error sending response:", err);
    }
  };

  const handleYes = () => {
    sendResponse("YES ❤️");
    setClosed(true);
  };

  const handleNo = () => {
    sendResponse("NO 😔");
    setStep(0);
    setDone(false);
  };

  // Intro screen
  if (!started) {
    return (
      <div
        className="h-screen flex items-center justify-center overflow-hidden"
        style={{ background: "var(--gradient-bg)" }}
      >
        <motion.div
          initial={{ scale: 0, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="text-center space-y-8"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="inline-block"
          >
            <Heart className="w-16 h-16 text-primary fill-primary mx-auto" />
          </motion.div>

          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-foreground">
              A letter for {config.receiver}
            </h1>
            <p className="text-muted-foreground text-sm">
              Tap to open your letter
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleStart}
            className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-medium shadow-lg inline-flex items-center gap-2"
            style={{ boxShadow: "var(--glow-primary)" }}
          >
            <Sparkles className="w-4 h-4" />
            Open Letter
          </motion.button>
        </motion.div>

        <style>{floatingHeartCSS}</style>
      </div>
    );
  }

  // Thank you screen
  if (closed) {
    return (
      <div
        className="h-screen flex items-center justify-center overflow-hidden"
        style={{ background: "var(--gradient-bg)" }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="text-center space-y-6 p-8"
        >
          <motion.div
            animate={{ scale: [1, 1.3, 1], rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <Heart className="w-20 h-20 text-primary fill-primary mx-auto" />
          </motion.div>
          <h2 className="text-2xl font-bold text-foreground">
            Thank you for giving me another chance ❤️
          </h2>
          <p className="text-muted-foreground text-sm">{config.sender}</p>
        </motion.div>
        <style>{floatingHeartCSS}</style>
      </div>
    );
  }

  return (
    <div
      className="h-screen flex flex-col items-center justify-center overflow-hidden font-sans relative"
      style={{ background: "var(--gradient-bg)" }}
    >
      {/* Mute toggle */}
      <button
        onClick={toggleMute}
        className="absolute top-4 right-4 z-50 p-2 rounded-full bg-card/80 backdrop-blur-sm border border-border shadow-sm text-muted-foreground hover:text-foreground transition"
      >
        {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
      </button>

      {/* Progress dots */}
      <div className="flex gap-2 mb-6">
        {config.steps.map((_, i) => (
          <motion.div
            key={i}
            className={`h-2 rounded-full transition-all duration-300 ${
              i <= step ? "bg-primary" : "bg-border"
            }`}
            animate={{ width: i === step ? 24 : 8 }}
          />
        ))}
      </div>

      {/* Main card */}
      <motion.div
        layout
        className="w-[90%] max-w-md bg-card/90 backdrop-blur-md rounded-3xl p-6 shadow-2xl border border-border relative overflow-hidden"
        style={{ boxShadow: "var(--glow-soft)" }}
      >
        {/* Decorative corner */}
        <div className="absolute -top-8 -right-8 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
        <div className="absolute -bottom-8 -left-8 w-20 h-20 bg-primary/5 rounded-full blur-2xl" />

        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="relative z-10"
            >
              {/* Sender label */}
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center">
                  <Heart className="w-4 h-4 text-primary fill-primary" />
                </div>
                <div>
                  <p className="text-xs font-medium text-secondary-foreground">
                    {config.sender}
                  </p>
                  <p className="text-[10px] text-muted-foreground">just now</p>
                </div>
              </div>

              {/* Message bubble */}
              <div className="bg-secondary/80 backdrop-blur-sm p-5 rounded-2xl rounded-tl-sm mb-6 border border-primary/10">
                <p className="text-foreground text-lg leading-relaxed min-h-[2em]">
                  {text}
                  {typing && (
                    <motion.span
                      animate={{ opacity: [1, 0] }}
                      transition={{ repeat: Infinity, duration: 0.6 }}
                      className="text-primary"
                    >
                      |
                    </motion.span>
                  )}
                </p>
              </div>

              {/* Step counter */}
              <p className="text-xs text-muted-foreground text-center mb-3">
                {step + 1} of {config.steps.length}
              </p>

              {/* Next button */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={next}
                disabled={typing}
                className="bg-primary text-primary-foreground px-6 py-3 rounded-2xl w-full font-medium shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 transition-opacity"
                style={{ boxShadow: "var(--glow-primary)" }}
              >
                {step < config.steps.length - 1 ? (
                  <>
                    Continue <ArrowRight className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    Read my question <Heart className="w-4 h-4" />
                  </>
                )}
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="end"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="text-center space-y-6 py-4 relative z-10"
            >
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                <Heart className="w-12 h-12 text-primary fill-primary mx-auto" />
              </motion.div>

              <h2 className="text-xl font-bold text-foreground">
                Will you forgive me? ❤️
              </h2>
              <p className="text-sm text-muted-foreground">
                I promise to do better this time
              </p>

              <div className="flex gap-4 justify-center pt-2">
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleYes}
                  className="bg-primary text-primary-foreground px-8 py-3 rounded-2xl font-medium shadow-lg animate-pulse"
                  style={{ boxShadow: "var(--glow-primary)" }}
                >
                  Yes ❤️
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleNo}
                  className="bg-muted text-muted-foreground px-8 py-3 rounded-2xl font-medium border border-border"
                >
                  No 😔
                </motion.button>
              </div>

              <p className="text-xs text-muted-foreground pt-2">
                {config.sender}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <style>{floatingHeartCSS}</style>
    </div>
  );
};

const floatingHeartCSS = `
  .floating-heart {
    position: fixed;
    bottom: -20px;
    animation: heart-float linear forwards;
    pointer-events: none;
    z-index: 0;
    opacity: 0.7;
  }
  @keyframes heart-float {
    0% { transform: translateY(0) rotate(0deg); opacity: 0.7; }
    50% { opacity: 1; }
    100% { transform: translateY(-110vh) rotate(20deg); opacity: 0; }
  }
`;

export default Index;
