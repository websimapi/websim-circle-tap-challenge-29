import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Audio, Img, spring, useVideoConfig, Sequence, staticFile } from "remotion";
import { useAudioData, visualizeAudio } from "@remotion/media-utils";
const Visualizer = ({ audioSrc, frame, fps, radius, lineWidth, color, viewBoxSize }) => {
  const audioData = useAudioData(audioSrc);
  if (!audioData) {
    return null;
  }
  const visualization = visualizeAudio({
    fps,
    frame,
    audioData,
    numberOfSamples: 256
  });
  if (!visualization) {
    return null;
  }
  let bass = 0;
  for (let i = 0; i < 5; i++) {
    bass += visualization[i];
  }
  bass /= 5;
  const pulseAmount = bass;
  if (pulseAmount <= 0.1) {
    return null;
  }
  const pulseColor = color.replace(")", `, ${pulseAmount * 0.3})`).replace("hsl", "hsla");
  const outerRadius = radius + lineWidth / 2;
  const maxOuterPulse = lineWidth * 0.8;
  const pulseOuterRadius = outerRadius + pulseAmount * maxOuterPulse;
  const innerRadius = radius - lineWidth / 2;
  const maxInnerPulse = innerRadius * 0.7;
  const pulseInnerRadius = innerRadius - pulseAmount * maxInnerPulse;
  return /* @__PURE__ */ jsxDEV("svg", { viewBox: `-${viewBoxSize / 2} -${viewBoxSize / 2} ${viewBoxSize} ${viewBoxSize}`, style: { position: "absolute", width: "100%", height: "100%" }, children: [
    /* @__PURE__ */ jsxDEV("defs", { children: [
      /* @__PURE__ */ jsxDEV("radialGradient", { id: `outerPulseGradient-${frame}`, cx: "50%", cy: "50%", r: "50%", children: [
        /* @__PURE__ */ jsxDEV("stop", { offset: "0%", stopColor: "transparent", stopOpacity: "0" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 53,
          columnNumber: 21
        }),
        /* @__PURE__ */ jsxDEV("stop", { offset: "80%", stopColor: pulseColor }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 54,
          columnNumber: 21
        }),
        /* @__PURE__ */ jsxDEV("stop", { offset: "100%", stopColor: "transparent", stopOpacity: "0" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 55,
          columnNumber: 21
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 52,
        columnNumber: 17
      }),
      /* @__PURE__ */ jsxDEV("radialGradient", { id: `innerPulseGradient-${frame}`, cx: "50%", cy: "50%", r: "50%", children: [
        /* @__PURE__ */ jsxDEV("stop", { offset: "0%", stopColor: "transparent", stopOpacity: "0" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 58,
          columnNumber: 21
        }),
        /* @__PURE__ */ jsxDEV("stop", { offset: "50%", stopColor: pulseColor }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 59,
          columnNumber: 21
        }),
        /* @__PURE__ */ jsxDEV("stop", { offset: "100%", stopColor: "transparent", stopOpacity: "0" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 60,
          columnNumber: 21
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 57,
        columnNumber: 18
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 51,
      columnNumber: 13
    }),
    /* @__PURE__ */ jsxDEV("circle", { cx: "0", cy: "0", r: pulseOuterRadius, fill: `url(#outerPulseGradient-${frame})` }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 63,
      columnNumber: 13
    }),
    /* @__PURE__ */ jsxDEV("circle", { cx: "0", cy: "0", r: innerRadius, fill: `url(#innerPulseGradient-${frame})` }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 64,
      columnNumber: 13
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 50,
    columnNumber: 9
  });
};
const GameCanvas = ({ frameData, config, audioSrc, frame, fps }) => {
  const { angle, targetStartAngle, targetSize, success, fail, targetColor } = frameData;
  const { difficulty, difficulties, colors } = config;
  const { trackWidthFactor } = difficulties[difficulty];
  const viewBoxSize = 110;
  const radius = 45;
  const lineWidth = radius * 2 * trackWidthFactor;
  return /* @__PURE__ */ jsxDEV("div", { style: { position: "relative", width: "100%", height: "100%" }, children: [
    /* @__PURE__ */ jsxDEV(
      Visualizer,
      {
        audioSrc,
        frame,
        fps,
        radius,
        lineWidth,
        color: targetColor || colors.success,
        viewBoxSize
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 80,
        columnNumber: 13
      }
    ),
    /* @__PURE__ */ jsxDEV("svg", { viewBox: `-${viewBoxSize / 2} -${viewBoxSize / 2} ${viewBoxSize} ${viewBoxSize}`, style: { position: "absolute", width: "100%", height: "100%" }, children: [
      /* @__PURE__ */ jsxDEV(
        "circle",
        {
          cx: "0",
          cy: "0",
          r: radius,
          fill: "none",
          stroke: colors.secondary,
          strokeWidth: lineWidth,
          strokeLinecap: "butt"
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 91,
          columnNumber: 17
        }
      ),
      targetSize > 0 && /* @__PURE__ */ jsxDEV(
        "path",
        {
          d: `M ${radius * Math.cos(targetStartAngle)} ${radius * Math.sin(targetStartAngle)} A ${radius} ${radius} 0 0 1 ${radius * Math.cos(targetStartAngle + targetSize)} ${radius * Math.sin(targetStartAngle + targetSize)}`,
          fill: "none",
          stroke: targetColor || colors.success,
          strokeWidth: lineWidth * 0.95,
          strokeLinecap: "round"
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 100,
          columnNumber: 21
        }
      ),
      /* @__PURE__ */ jsxDEV("g", { transform: `rotate(${angle * 180 / Math.PI + 90})`, children: /* @__PURE__ */ jsxDEV(
        "line",
        {
          x1: "0",
          y1: -(radius - lineWidth / 2),
          x2: "0",
          y2: -(radius + lineWidth / 2),
          stroke: colors.fail,
          strokeWidth: lineWidth / 2.5,
          strokeLinecap: "butt"
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 110,
          columnNumber: 21
        }
      ) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 109,
        columnNumber: 17
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 89,
      columnNumber: 13
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 79,
    columnNumber: 9
  });
};
const LevelDisplay = ({ level, isVisible }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scale = isVisible ? spring({
    frame,
    fps,
    config: {
      damping: 100,
      stiffness: 150
    }
  }) : 0;
  const opacity = isVisible ? interpolate(frame, [0, 15], [0, 0.5]) : 0;
  return /* @__PURE__ */ jsxDEV("div", { style: {
    position: "absolute",
    fontSize: "8rem",
    fontWeight: "bold",
    color: "rgba(220, 220, 220, 0.5)",
    textShadow: "0 0 10px rgba(0,0,0,0.5)",
    opacity,
    transform: `scale(${scale})`,
    zIndex: 1
  }, children: level }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 139,
    columnNumber: 9
  });
};
const EndScreenOverlay = ({ score, level, user, isGameOver }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [imageError, setImageError] = React.useState(false);
  const scaleIn = spring({
    frame,
    fps,
    config: {
      damping: 100,
      stiffness: 150
    }
  });
  const opacity = interpolate(frame, [0, 15], [0, 1]);
  const finalScoreText = `Final Score: ${score}`;
  const finalLevelText = `Level: ${level}`;
  return /* @__PURE__ */ jsxDEV(AbsoluteFill, { style: { padding: "20px", fontFamily: "Arial, sans-serif", color: "white", opacity }, children: [
    user && /* @__PURE__ */ jsxDEV("div", { style: { position: "absolute", top: "20px", left: "20px", display: "flex", alignItems: "center", gap: "10px", transform: `scale(${scaleIn})` }, children: [
      !imageError ? /* @__PURE__ */ jsxDEV(
        Img,
        {
          src: user.avatar_url,
          style: { width: "50px", height: "50px", borderRadius: "50%" },
          onError: () => setImageError(true)
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 179,
          columnNumber: 25
        }
      ) : /* @__PURE__ */ jsxDEV("div", { style: { width: "50px", height: "50px", borderRadius: "50%", backgroundColor: "#4a4a6a", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px", fontWeight: "bold" }, children: user.username.charAt(0).toUpperCase() }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 185,
        columnNumber: 25
      }),
      /* @__PURE__ */ jsxDEV("span", { style: { fontSize: "24px", fontWeight: "bold", textShadow: "2px 2px 4px #000" }, children: user.username }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 189,
        columnNumber: 21
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 177,
      columnNumber: 18
    }),
    /* @__PURE__ */ jsxDEV("div", { style: { position: "absolute", top: "30px", right: "20px", fontSize: "24px", fontWeight: "bold", textShadow: "2px 2px 4px #000", transform: `scale(${scaleIn})`, textAlign: "right" }, children: [
      /* @__PURE__ */ jsxDEV("div", { children: finalScoreText }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 196,
        columnNumber: 17
      }),
      /* @__PURE__ */ jsxDEV("div", { children: finalLevelText }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 197,
        columnNumber: 17
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 195,
      columnNumber: 13
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 174,
    columnNumber: 9
  });
};
const ReplayComposition = ({ replayData }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const MUSIC_SRC = staticFile("/Infinite Orbit - Track 1 (Extended 2) - Sonauto.ogg");
  if (!replayData || !replayData.frames || replayData.frames.length < 2) {
    return /* @__PURE__ */ jsxDEV(AbsoluteFill, { style: { backgroundColor: "#1a1a2e", color: "white", justifyContent: "center", alignItems: "center" }, children: "Loading replay..." }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 209,
      columnNumber: 16
    });
  }
  const { frames, config } = replayData;
  const { currentUser } = config;
  const startTime = frames[0].timestamp;
  const gameEndTime = frames[frames.length - 1].timestamp;
  const gameEndFrame = Math.ceil((gameEndTime - startTime) / 1e3 * 30);
  const currentTimestamp = startTime + frame / 30 * 1e3;
  let frameIndex;
  if (frame < gameEndFrame) {
    frameIndex = frames.findIndex((f) => f.timestamp >= currentTimestamp);
    if (frameIndex === -1) frameIndex = frames.length - 1;
  } else {
    frameIndex = frames.length - 1;
  }
  const currentFrameData = frames[frameIndex];
  const score = currentFrameData.score;
  const level = currentFrameData.level || 1;
  const isGameOver = frameIndex === frames.length - 1 && !currentFrameData.success;
  const showEndScreen = frame >= gameEndFrame;
  const isDuringEndScreen = frame >= gameEndFrame && frame < gameEndFrame + 90;
  const successFrames = frames.filter((f) => f.success);
  return /* @__PURE__ */ jsxDEV(AbsoluteFill, { style: { backgroundColor: "#1a1a2e" }, children: [
    !showEndScreen && /* @__PURE__ */ jsxDEV(AbsoluteFill, { style: { top: "5vh", justifyContent: "flex-start", alignItems: "center" }, children: /* @__PURE__ */ jsxDEV("div", { style: { fontSize: "clamp(1.5rem, 5vw, 2.5rem)", fontWeight: "bold", color: config.colors.fail.trim(), fontFamily: "Arial, sans-serif" }, children: [
      "Score: ",
      score
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 245,
      columnNumber: 21
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 244,
      columnNumber: 17
    }),
    /* @__PURE__ */ jsxDEV(AbsoluteFill, { style: { justifyContent: "center", alignItems: "center" }, children: [
      /* @__PURE__ */ jsxDEV(LevelDisplay, { level, isVisible: !showEndScreen || isDuringEndScreen }, `level-${level}`, false, {
        fileName: "<stdin>",
        lineNumber: 253,
        columnNumber: 17
      }),
      /* @__PURE__ */ jsxDEV("div", { style: { width: "90%", height: "auto", aspectRatio: "1 / 1" }, children: /* @__PURE__ */ jsxDEV(GameCanvas, { frameData: currentFrameData, config, audioSrc: MUSIC_SRC, frame, fps }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 255,
        columnNumber: 21
      }) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 254,
        columnNumber: 17
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 252,
      columnNumber: 13
    }),
    showEndScreen && /* @__PURE__ */ jsxDEV(EndScreenOverlay, { score, level, user: currentUser, isGameOver }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 260,
      columnNumber: 32
    }),
    /* @__PURE__ */ jsxDEV(Audio, { src: MUSIC_SRC, volume: 0.3 }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 263,
      columnNumber: 13
    }),
    /* @__PURE__ */ jsxDEV(Audio, { src: "/start_sound.mp3", volume: 0.5 }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 264,
      columnNumber: 13
    }),
    successFrames.map((f, i) => {
      const frameForAudio = Math.round((f.timestamp - startTime) / 1e3 * 30);
      if (frameForAudio < gameEndFrame) {
        return /* @__PURE__ */ jsxDEV(Sequence, { from: frameForAudio, children: /* @__PURE__ */ jsxDEV(Audio, { src: "/success.mp3" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 272,
          columnNumber: 25
        }) }, `success-${i}`, false, {
          fileName: "<stdin>",
          lineNumber: 271,
          columnNumber: 22
        });
      }
      return null;
    }),
    isGameOver && /* @__PURE__ */ jsxDEV(Sequence, { from: gameEndFrame - 1, children: /* @__PURE__ */ jsxDEV(Audio, { src: "/fail.mp3" }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 281,
      columnNumber: 21
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 280,
      columnNumber: 17
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 241,
    columnNumber: 9
  });
};
export {
  ReplayComposition
};
