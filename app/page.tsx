"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "@fontsource/caveat";
import "@fontsource/satisfy";
import "@fontsource/permanent-marker";
import "@fontsource/oleo-script";
import "@fontsource/dancing-script";
import "@fontsource/lobster";

const words = [
  { text: "Mahekkkk", font: "Caveat, cursive" },
  { text: "Princess", font: "Satisfy, cursive" },
  { text: "Bbg", font: "Permanent Marker, cursive" },
  { text: "Honey", font: "Oleo Script, cursive" },
  { text: "Darling", font: "dancing script, cursive" },
  { text: "Kitten", font: "Permanent Marker, cursive" },
];

export default function Home() {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [theme, setTheme] = useState("light");
  const [showDarkModeText, setShowDarkModeText] = useState(false);
  const [selectedOption, setSelectedOption] = useState("");
  const [showMissedYouText, setShowMissedYouText] = useState(false);
  const [showGoOutText, setShowGoOutText] = useState(false);
  const [showGoOutOptions, setShowGoOutOptions] = useState(false);
  const [showYesResponse, setShowYesResponse] = useState(false);
  const [showNoResponse, setShowNoResponse] = useState(false);
  const [showGreatResponse, setShowGreatResponse] = useState(false);
  const [showMehhResponse, setShowMehhResponse] = useState(false);
  const [showRomanticQuestion, setShowRomanticQuestion] = useState(false);
  const [showRomanticOptions, setShowRomanticOptions] = useState(false);
  const [showRomanticYesResponse, setShowRomanticYesResponse] = useState(false);
  const [showRomanticNoResponse, setShowRomanticNoResponse] = useState(false);
  const [showRomanticKissResponse, setShowRomanticKissResponse] =
    useState(false);
  const [showFinalScreen, setshowFinalScreen] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const wordInterval = setInterval(() => {
      setCurrentWordIndex((prev) => {
        if (prev === words.length - 1) {
          setTimeout(() => {
            setTheme("dark");
            setTimeout(() => setShowDarkModeText(true), 500);
          }, 5000);
          return prev;
        }
        return prev + 1;
      });
    }, 1600);

    return () => clearInterval(wordInterval);
  }, []);

  // Initialize audio
  useEffect(() => {
    audioRef.current = new Audio("/blue.mp3"); // Default song
    audioRef.current.loop = true;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    };
  }, []);

  const handlePlayMusic = () => {
    if (audioRef.current) {
      audioRef.current.play();
      setIsMusicPlaying(true);
    }
  };

  const changeSong = (songFile: string) => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current.src = songFile;
      audioRef.current.play();
    }
  };

  const handleReset = () => {
    setSelectedOption("");
    setShowMissedYouText(false);
    setShowGoOutText(false);
    setShowGoOutOptions(false);
    setShowYesResponse(false);
    setShowNoResponse(false);
    setShowGreatResponse(false);
    setShowMehhResponse(false);
    setShowRomanticQuestion(false);
    setShowRomanticOptions(false);
    setShowRomanticYesResponse(false);
    setShowRomanticNoResponse(false);
    setShowRomanticKissResponse(false);
    changeSong("/blue.mp3"); // Reset to default song
  };

  const handleBack = () => {
    setSelectedOption(""); // Reset the selected option
    setShowRomanticQuestion(true); // Show the romantic question screen
    setShowRomanticOptions(true); // Show the options
    setShowRomanticYesResponse(false); // Hide the "Ha bahout" response
    setShowRomanticNoResponse(false); // Hide the "Nope" response
    setShowRomanticKissResponse(false); // Hide the "Just kiss me already" response
    changeSong("/blue.mp3"); // Reset to default song
  };

  useEffect(() => {
    if (selectedOption === "Apki Yad Arahii Thi Bahut 🥺") {
      setTimeout(() => {
        setShowMissedYouText(true);
        setTimeout(() => {
          setShowGoOutText(true);
          setTimeout(() => {
            setShowGoOutOptions(true);
          }, 2000);
        }, 2000);
      }, 5000); // Adjust the delay as needed
    } else if (selectedOption === "Great 😊") {
      setShowGreatResponse(true);
      changeSong("/happy.mp3"); // Change to happy song
    } else if (selectedOption === "Mehh 😕") {
      setShowMehhResponse(true);
      changeSong("/sad.mp3"); // Change to sad song
    } else if (selectedOption === "Click here after you're done") {
      setShowRomanticQuestion(true);
      setTimeout(() => {
        setShowRomanticOptions(true);
      }, 2000);
    } else if (selectedOption === "Ha bahout") {
      setShowRomanticYesResponse(true);
      changeSong("/co2.mp3");
    } else if (selectedOption === "Nope") {
      setShowRomanticNoResponse(true);
      changeSong("/choad.mp3");
    } else if (selectedOption === "Just kiss me already") {
      setShowRomanticKissResponse(true);
      changeSong("/daddy.mp3");
    } else if (selectedOption === "Click here when done") {
      setshowFinalScreen(true); // Show the final screen
      changeSong("/jane.mp3");
    }
  }, [selectedOption]);

  const handleYesClick = () => {
    setShowYesResponse(true);
    changeSong("/un.mp3"); // Change to romantic song
  };

  const handleNoClick = () => {
    setShowNoResponse(true);
    changeSong("/sad2.mp3"); // Change to sad song
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center transition-all duration-1000 relative overflow-hidden ${
        theme === "light"
          ? "bg-pink-100 text-pink-600"
          : "bg-gray-900 text-blue-300"
      }`}
    >
      {/* Play Music Button */}
      {!isMusicPlaying && (
        <motion.button
          className="absolute top-4 right-4 text-2xl px-6 py-3 rounded-lg font-bold transition-all duration-500 bg-blue-600 text-white"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handlePlayMusic}
        >
          Play Music 🎵
        </motion.button>
      )}

      {/* Floating hearts (only show if not in Go Out screen) */}
      {!showGoOutOptions &&
        !showYesResponse &&
        !showNoResponse &&
        !showGreatResponse &&
        !showMehhResponse &&
        !showRomanticQuestion && (
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(10)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-2xl"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                initial={{ opacity: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  y: "-100vh",
                }}
                transition={{
                  duration: Math.random() * 5 + 3,
                  repeat: Infinity,
                }}
              >
                {theme === "light" ? "❤️" : "💙"}
              </motion.div>
            ))}
          </div>
        )}

      {/* Main Text (only show if not in Go Out screen) */}
      {!showGoOutOptions &&
        !showYesResponse &&
        !showNoResponse &&
        !showGreatResponse &&
        !showMehhResponse &&
        !showRomanticQuestion && (
          <AnimatePresence mode="wait">
            {!selectedOption ? (
              !showDarkModeText ? (
                <h1 className="text-6xl font-extrabold z-10 font-lobster">
                  Helloooooo{" "}
                  <motion.span
                    key={currentWordIndex}
                    style={{ fontFamily: words[currentWordIndex].font }}
                    className="text-red-500"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.8 }}
                  >
                    {words[currentWordIndex].text}
                  </motion.span>
                </h1>
              ) : (
                <motion.h1
                  className="text-6xl font-extrabold z-10 text-blue-300"
                  style={{
                    fontFamily: "Satisfy, cursive",
                    textShadow: "0px 0px 10px rgba(173, 216, 230, 0.8)",
                  }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                >
                  How have you beeenn? 💙
                </motion.h1>
              )
            ) : null}
          </AnimatePresence>
        )}

      {/* Options (only show if not in Go Out screen) */}
      {!selectedOption &&
        showDarkModeText &&
        !showGoOutOptions &&
        !showYesResponse &&
        !showNoResponse &&
        !showGreatResponse &&
        !showMehhResponse &&
        !showRomanticQuestion && (
          <div className="absolute bottom-40 flex gap-6">
            {[
              "Great 😊",
              "Mehh 😕",
              "Apki Yad Arahii Thi Bahut 🥺",
              "Click here after you're done",
            ].map((text, index) => (
              <motion.button
                key={index}
                className="text-2xl px-6 py-3 rounded-lg font-bold transition-all duration-500"
                style={{
                  fontFamily: "Caveat, cursive",
                  background: "rgba(255, 255, 255, 0.1)",
                  backdropFilter: "blur(10px)",
                }}
                whileHover={{ scale: 1.2, rotate: index === 1 ? -3 : 3 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSelectedOption(text)}
              >
                {text}
              </motion.button>
            ))}
          </div>
        )}

      {/* Melted Folded Part */}
      {selectedOption === "Apki Yad Arahii Thi Bahut 🥺" &&
        !showGoOutOptions && (
          <motion.div
            key="melted"
            className="absolute inset-0 flex items-center justify-center text-6xl font-extrabold text-white"
            style={{ background: "rgb(255, 80, 80)" }}
            initial={{ clipPath: "circle(0% at 100% 100%)" }}
            animate={{ clipPath: "circle(150% at 100% 100%)" }}
            exit={{ clipPath: "circle(0% at 100% 100%)" }}
            transition={{ duration: 1 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="text-center"
            >
              <motion.p
                className="text-white text-7xl"
                style={{ fontFamily: "Permanent Marker, cursive" }}
              >
                MELTED.
              </motion.p>
              <motion.p
                className="text-white text-7xl"
                style={{ fontFamily: "Permanent Marker, cursive" }}
              >
                FOLDED.
              </motion.p>
              {showMissedYouText && (
                <motion.p
                  className="text-white text-4xl mt-4"
                  style={{ fontFamily: "Caveat, cursive" }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5, duration: 1 }}
                >
                  I missed you more btw. 😤
                </motion.p>
              )}
            </motion.div>
          </motion.div>
        )}

      {showGoOutText && (
        <motion.p
          className="text-4xl font-bold text-red-600 text-center"
          style={{ fontFamily: "Caveat, cursive" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        ></motion.p>
      )}

      {/* Go Out Screen (clears everything else) */}
      {showGoOutOptions && (
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.p
            className="text-6xl font-extrabold text-center"
            style={{ fontFamily: "Caveat, cursive" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            So darling, would you like to go out with me? &lt;333
            <br />
            Hope to do lots of fun things together!
          </motion.p>
          <motion.div
            className="flex gap-6 mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
          >
            <motion.button
              className="text-2xl px-6 py-3 rounded-lg font-bold transition-all duration-500"
              style={{
                fontFamily: "Caveat, cursive",
                background: "rgba(255, 255, 255, 0.1)",
                backdropFilter: "blur(10px)",
              }}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleYesClick}
            >
              Yes 💙
            </motion.button>
            <motion.button
              className="text-2xl px-6 py-3 rounded-lg font-bold transition-all duration-500"
              style={{
                fontFamily: "Caveat, cursive",
                background: "rgba(255, 255, 255, 0.1)",
                backdropFilter: "blur(10px)",
              }}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleNoClick}
            >
              No 💔
            </motion.button>
          </motion.div>
        </motion.div>
      )}

      {/* Yes Response */}
      {showYesResponse && (
        <motion.div
          key="yes-response"
          className="absolute inset-0 flex flex-col items-center justify-center bg-pink-100"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {/* Heart-shaped balloons */}
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-6xl"
              style={{
                left: `${Math.random() * 100}%`,
                bottom: `${Math.random() * 100}%`,
              }}
              initial={{ y: "100vh" }}
              animate={{ y: "-100vh" }}
              transition={{
                duration: Math.random() * 5 + 5,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            >
              💙
            </motion.div>
          ))}
          <motion.p
            className="text-6xl font-extrabold text-pink-600 text-center"
            style={{ fontFamily: "Satisfy, cursive" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1 }}
          >
            OMG GUYSSSS SHE SAID YESSSS!!! 😭😭😭💙💙💙✨✨✨
            <br />
            Where? When? What? Shit I have so much to prepare for...
          </motion.p>
          <motion.p
            className="text-4xl font-bold text-pink-600 mt-4"
            style={{ fontFamily: "Caveat, cursive" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 1 }}
          >
            Trust me honey, I&apos;ll make sure you never forget these days.
          </motion.p>
          <motion.button
            className="mt-8 text-2xl px-6 py-3 rounded-lg font-bold transition-all duration-500 bg-pink-600 text-white"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleReset}
          >
            Reset
          </motion.button>
        </motion.div>
      )}

      {/* No Response */}
      {showNoResponse && (
        <motion.div
          key="no-response"
          className="absolute inset-0 flex flex-col items-center justify-center bg-gray-900"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.p
            className="text-4xl font-bold text-blue-300 text-center"
            style={{ fontFamily: "Caveat, cursive" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            Are you sure? I&apos;ll be really sad :(
          </motion.p>
          <motion.button
            className="mt-8 text-2xl px-6 py-3 rounded-lg font-bold transition-all duration-500 bg-blue-600 text-white"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleReset}
          >
            Reset
          </motion.button>
        </motion.div>
      )}

      {/* Great Response */}
      {showGreatResponse && (
        <motion.div
          key="great-response"
          className="absolute inset-0 flex flex-col items-center justify-center bg-green-100"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.p
            className="text-6xl font-extrabold text-green-600 text-center"
            style={{ fontFamily: "Satisfy, cursive" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            YAYYY! Glad to hear that you&apos;ve been doing great! Be that way
            girlll.
            <br />{" "}
            <span className="text-green">
              Did anyone tell you that you have a beautiful smile?
              <br /> Cause you really do and should smile more.
            </span>
            <br /> I&apos;ll be sure to keep you in good spirits <br />
            (with me ofc)💚
          </motion.p>
          <motion.button
            className="mt-8 text-2xl px-6 py-3 rounded-lg font-bold transition-all duration-500 bg-green-600 text-white"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleReset}
          >
            Reset
          </motion.button>
        </motion.div>
      )}

      {/* Mehh Response */}
      {showMehhResponse && (
        <motion.div
          key="mehh-response"
          className="absolute inset-0 flex flex-col items-center justify-center bg-yellow-100"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.p
            className="text-6xl font-extrabold text-yellow-600 text-center"
            style={{ fontFamily: "Caveat, cursive" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            Aww Mehh-ek what happened? 😭 Tell me more about it sweetheart.{" "}
            <br />
            The least I can do is listen to your problems. And if you want (iff)
            maybe we can think of a solution together.
            <br /> Just know that I&apos;m here for you always.
          </motion.p>
          <motion.button
            className="mt-8 text-2xl px-6 py-3 rounded-lg font-bold transition-all duration-500 bg-yellow-600 text-white"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleReset}
          >
            Reset
          </motion.button>
        </motion.div>
      )}

      {/* Romantic Question */}
      {showRomanticQuestion && (
        <motion.div
          key="romantic-question"
          className="absolute inset-0 flex flex-col items-center justify-center bg-purple-100"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.p
            className="text-6xl font-extrabold text-purple-600 text-center"
            style={{ fontFamily: "Caveat, cursive" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            Huna me romantic? 💜
          </motion.p>
          {showRomanticOptions && (
            <motion.div
              className="flex gap-6 mt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
            >
              {[
                "Ha bahout",
                "Nope",
                "Just kiss me already",
                "Click here when done",
              ].map((text, index) => (
                <motion.button
                  key={index}
                  className="text-2xl px-6 py-3 rounded-lg font-bold transition-all duration-500"
                  style={{
                    fontFamily: "Caveat, cursive",
                    background: "rgba(255, 255, 255, 0.1)",
                    backdropFilter: "blur(10px)",
                  }}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedOption(text)}
                >
                  {text}
                </motion.button>
              ))}
            </motion.div>
          )}
        </motion.div>
      )}

      {/* Romantic Yes Response */}
      {showRomanticYesResponse && (
        <motion.div
          key="romantic-yes-response"
          className="absolute inset-0 flex flex-col items-center justify-center bg-purple-100"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.p
            className="text-6xl font-extrabold text-purple-600 text-center"
            style={{ fontFamily: "Caveat, cursive" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            I know right. Just for you though. And I hope you be just as with
            me. <br />
            ONLY ME.
          </motion.p>
          <motion.p
            className="text-4xl font-bold text-purple-600 mt-4"
            style={{ fontFamily: "Caveat, cursive" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1 }}
          >
            Also thank you for the tshirt love.
          </motion.p>
          <motion.button
            className="mt-8 text-2xl px-6 py-3 rounded-lg font-bold transition-all duration-500 bg-purple-600 text-white"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleBack}
          >
            Back
          </motion.button>
        </motion.div>
      )}

      {/* Romantic No Response */}
      {showRomanticNoResponse && (
        <motion.div
          key="romantic-no-response"
          className="absolute inset-0 flex flex-col items-center justify-center bg-purple-100"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.p
            className="text-6xl font-extrabold text-purple-600 text-center"
            style={{ fontFamily: "Caveat, cursive" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            Aww ok bae I&apos;ll try to do something better next time. Will meet
            those standards for sure. &lt;333
          </motion.p>
          <motion.p
            className="text-4xl font-bold text-purple-600 mt-4"
            style={{ fontFamily: "Caveat, cursive" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1 }}
          >
            Btw thank you for the tshirt sweetheart.
          </motion.p>
          <motion.button
            className="mt-8 text-2xl px-6 py-3 rounded-lg font-bold transition-all duration-500 bg-purple-600 text-white"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleBack}
          >
            Back
          </motion.button>
        </motion.div>
      )}

      {/* Romantic Kiss Response */}
      {showRomanticKissResponse && (
        <motion.div
          key="romantic-kiss-response"
          className="absolute inset-0 flex flex-col items-center justify-center bg-purple-100"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.p
            className="text-6xl font-extrabold text-purple-600 text-center"
            style={{ fontFamily: "Caveat, cursive" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            It was a trap. There is nothing here. You are getting kissed now
            baby for real. Daddy&apos;s home and it&apos;s time to play.
            <br /> DO NOT RESIST.
          </motion.p>
          <motion.p
            className="text-4xl font-bold text-purple-600 mt-4"
            style={{ fontFamily: "Caveat, cursive" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1 }}
          >
            Also thank you for the tshirt love.
          </motion.p>
          <motion.button
            className="mt-8 text-2xl px-6 py-3 rounded-lg font-bold transition-all duration-500 bg-purple-600 text-white"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleBack}
          >
            Back
          </motion.button>
        </motion.div>
      )}

      {/* Final Screen */}
      {showFinalScreen && (
        <motion.div
          key="final-screen"
          className="absolute inset-0 flex flex-col items-center justify-center bg-black text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {/* Your Paragraph */}
          <motion.p
            className="text-4xl font-bold text-center mb-8"
            style={{ fontFamily: "Caveat, cursive" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            Finally, wanted to say that I know I can be annoying sometimes (but
            atleast I&apos;m funny and smart hehe), so thank you for putting up
            with me now and in future (yes I&apos;m not going anywhere so deal
            with it). That was all for now. Hope you liked it. <br />
            Byeee 💖
          </motion.p>

          {/* Picture Gallery */}
          <div className="grid grid-cols-2 gap-8">
            {["pic3.jpg", "pic2.jpg"].map((pic, index) => (
              <motion.div
                key={index}
                className="relative"
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: index * 0.5, duration: 1 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <img
                  src={pic}
                  alt={`Us ${index + 1}`}
                  className="w-64 h-64 object-cover rounded-lg shadow-2xl"
                  style={{ boxShadow: "0px 0px 20px rgba(255, 255, 255, 0.5)" }}
                />
                <motion.div className="absolute inset-0 bg-black opacity-0 hover:opacity-30 rounded-lg transition-opacity duration-300" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
