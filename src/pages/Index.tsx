import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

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

const Index = () => {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [closed, setClosed] = useState(false);
  const [text, setText] = useState("");

  // Typewriter
  useEffect(() => {
    setText("");
    let i = 0;
    const current = config.steps[step];
    const interval = setInterval(() => {
      if (i < current.length) {
        setText((prev) => prev + current.charAt(i));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 35);
    return () => clearInterval(interval);
  }, [step]);

  // Floating hearts
  useEffect(() => {
    const interval = setInterval(() => {
      const heart = document.createElement("div");
      heart.innerHTML = "❤️";
      heart.className = "floating-heart";
      heart.style.left = Math.random() * 100 + "vw";
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 4000);
    }, 800);
    return () => clearInterval(interval);
  }, []);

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

  if (closed) {
    return (
      <div className="h-screen flex items-center justify-center bg-background">
        <motion.p
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="text-primary text-2xl font-semibold"
        >
          Thank you for giving me another chance ❤️
        </motion.p>
      </div>
    );
  }

  return (
    <div
      className="h-screen flex items-center justify-center overflow-hidden font-sans"
      style={{ background: "var(--gradient-bg)" }}
    >
      <div className="w-[90%] max-w-md bg-card rounded-3xl p-6 shadow-xl border border-border">
        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
            >
              <div className="bg-secondary p-4 rounded-2xl text-left mb-6">
                <p className="text-sm text-secondary-foreground mb-2">
                  {config.sender}
                </p>
                <p className="text-foreground">{text}</p>
              </div>

              <button
                onClick={next}
                className="bg-primary text-primary-foreground px-6 py-2 rounded-full w-full hover:scale-105 transition font-medium"
              >
                Next ❤️
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="end"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-6"
            >
              <h2 className="text-xl text-foreground font-semibold">
                Will you forgive me? ❤️
              </h2>

              <div className="flex gap-4 justify-center">
                <button
                  onClick={handleYes}
                  className="bg-primary text-primary-foreground px-5 py-2 rounded-full animate-pulse font-medium"
                >
                  Yes ❤️
                </button>
                <button
                  onClick={handleNo}
                  className="bg-muted text-muted-foreground px-5 py-2 rounded-full hover:scale-105 transition"
                >
                  No 😔
                </button>
              </div>

              <p className="text-sm text-muted-foreground mt-4">
                {config.sender}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        .floating-heart {
          position: fixed;
          bottom: 0;
          font-size: 18px;
          animation: heart-float 4s linear;
          pointer-events: none;
          z-index: 50;
        }
        @keyframes heart-float {
          0% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(-100vh); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default Index;
