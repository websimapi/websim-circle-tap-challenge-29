import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Audio, Img, spring, useVideoConfig, Sequence } from "remotion";
import { useAudioData } from "@remotion/media-utils";
const Visualizer = ({ audioData, radius, lineWidth, color, viewBoxSize }) => {
  if (!audioData) {
    return null;
  }
  let bass = 0;
  for (let i = 0; i < 5; i++) {
    bass += audioData[i];
  }
  bass /= 5;
  const pulseAmount = bass / 255;
  if (pulseAmount <= 0.1) {
    return null;
  }
  const rawColor = color || "hsl(120, 100%, 60%)";
  const pulseColor = rawColor.replace(")", `, ${pulseAmount * 0.3})`).replace("hsl", "hsla");
  const transparentColor = rawColor.replace(")", ", 0)").replace("hsl", "hsla");
  const outerRadius = radius + lineWidth / 2;
  const maxOuterPulse = lineWidth * 0.8;
  const pulseOuterRadius = outerRadius + pulseAmount * maxOuterPulse;
  const innerRadius = radius - lineWidth / 2;
  const maxInnerPulse = innerRadius * 0.7;
  const pulseInnerRadius = innerRadius - pulseAmount * maxInnerPulse;
  return /* @__PURE__ */ jsxDEV("svg", { viewBox: `-${viewBoxSize / 2} -${viewBoxSize / 2} ${viewBoxSize} ${viewBoxSize}`, style: { position: "absolute", width: "100%", height: "100%", overflow: "visible" }, children: [
    /* @__PURE__ */ jsxDEV("defs", { children: [
      /* @__PURE__ */ jsxDEV("radialGradient", { id: "outerPulseGradient", cx: "50%", cy: "50%", r: "50%", fx: "50%", fy: "50%", children: [
        /* @__PURE__ */ jsxDEV("stop", { offset: `${(outerRadius / pulseOuterRadius * 100).toFixed(2)}%`, stopColor: "transparent" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 41,
          columnNumber: 21
        }),
        /* @__PURE__ */ jsxDEV("stop", { offset: `${(outerRadius / pulseOuterRadius * 100 * 1.05).toFixed(2)}%`, stopColor: pulseColor }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 42,
          columnNumber: 21
        }),
        /* @__PURE__ */ jsxDEV("stop", { offset: "100%", stopColor: transparentColor }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 43,
          columnNumber: 21
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 40,
        columnNumber: 18
      }),
      /* @__PURE__ */ jsxDEV("radialGradient", { id: "innerPulseGradient", cx: "50%", cy: "50%", r: "50%", fx: "50%", fy: "50%", children: [
        /* @__PURE__ */ jsxDEV("stop", { offset: `${(pulseInnerRadius / innerRadius * 100).toFixed(2)}%`, stopColor: transparentColor }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 46,
          columnNumber: 21
        }),
        /* @__PURE__ */ jsxDEV("stop", { offset: `${(pulseInnerRadius / innerRadius * 100 * 0.95).toFixed(2)}%`, stopColor: pulseColor }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 47,
          columnNumber: 21
        }),
        /* @__PURE__ */ jsxDEV("stop", { offset: "100%", stopColor: "transparent" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 48,
          columnNumber: 21
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 45,
        columnNumber: 18
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 39,
      columnNumber: 13
    }),
    /* @__PURE__ */ jsxDEV("circle", { cx: "0", cy: "0", r: pulseOuterRadius, fill: "url(#outerPulseGradient)" }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 51,
      columnNumber: 13
    }),
    /* @__PURE__ */ jsxDEV("circle", { cx: "0", cy: "0", r: innerRadius, fill: "url(#innerPulseGradient)" }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 52,
      columnNumber: 13
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 38,
    columnNumber: 9
  });
};
const GameCanvas = ({ frameData, config, audioData }) => {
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
        audioData,
        radius,
        lineWidth,
        color: targetColor || colors.success,
        viewBoxSize
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 68,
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
          lineNumber: 77,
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
          lineNumber: 86,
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
          lineNumber: 96,
          columnNumber: 21
        }
      ) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 95,
        columnNumber: 17
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 75,
      columnNumber: 13
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 67,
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
    lineNumber: 125,
    columnNumber: 9
  });
};
const EndScreenOverlay = ({ score, level, user, isGameOver }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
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
      /* @__PURE__ */ jsxDEV(Img, { src: user.avatar_url, style: { width: "50px", height: "50px", borderRadius: "50%" } }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 163,
        columnNumber: 21
      }),
      /* @__PURE__ */ jsxDEV("span", { style: { fontSize: "24px", fontWeight: "bold", textShadow: "2px 2px 4px #000" }, children: user.username }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 164,
        columnNumber: 21
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 162,
      columnNumber: 18
    }),
    /* @__PURE__ */ jsxDEV("div", { style: { position: "absolute", top: "30px", right: "20px", fontSize: "24px", fontWeight: "bold", textShadow: "2px 2px 4px #000", transform: `scale(${scaleIn})`, textAlign: "right" }, children: [
      /* @__PURE__ */ jsxDEV("div", { children: finalScoreText }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 171,
        columnNumber: 17
      }),
      /* @__PURE__ */ jsxDEV("div", { children: finalLevelText }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 172,
        columnNumber: 17
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 170,
      columnNumber: 13
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 159,
    columnNumber: 9
  });
};
const ReplayComposition = ({ replayData }) => {
  const frame = useCurrentFrame();
  const MUSIC_SRC = "/Infinite Orbit - Track 1 (Extended 2) - Sonauto.ogg";
  const audioData = useAudioData(MUSIC_SRC);
  if (!replayData || !replayData.frames || replayData.frames.length < 2) {
    return /* @__PURE__ */ jsxDEV(AbsoluteFill, { style: { backgroundColor: "#1a1a2e", color: "white", justifyContent: "center", alignItems: "center" }, children: "Loading replay..." }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 184,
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
      lineNumber: 220,
      columnNumber: 21
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 219,
      columnNumber: 17
    }),
    /* @__PURE__ */ jsxDEV(AbsoluteFill, { style: { justifyContent: "center", alignItems: "center" }, children: [
      /* @__PURE__ */ jsxDEV(LevelDisplay, { level, isVisible: !showEndScreen || isDuringEndScreen }, `level-${level}`, false, {
        fileName: "<stdin>",
        lineNumber: 228,
        columnNumber: 17
      }),
      /* @__PURE__ */ jsxDEV("div", { style: { width: "90%", height: "auto", aspectRatio: "1 / 1" }, children: /* @__PURE__ */ jsxDEV(GameCanvas, { frameData: currentFrameData, config, audioData }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 230,
        columnNumber: 21
      }) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 229,
        columnNumber: 17
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 227,
      columnNumber: 13
    }),
    showEndScreen && /* @__PURE__ */ jsxDEV(EndScreenOverlay, { score, level, user: currentUser, isGameOver }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 235,
      columnNumber: 32
    }),
    /* @__PURE__ */ jsxDEV(Audio, { src: MUSIC_SRC, volume: 0.3 }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 238,
      columnNumber: 13
    }),
    /* @__PURE__ */ jsxDEV(Audio, { src: "/start_sound.mp3", volume: 0.5 }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 239,
      columnNumber: 13
    }),
    successFrames.map((f, i) => {
      const frameForAudio = Math.round((f.timestamp - startTime) / 1e3 * 30);
      if (frameForAudio < gameEndFrame) {
        return /* @__PURE__ */ jsxDEV(Sequence, { from: frameForAudio, children: /* @__PURE__ */ jsxDEV(Audio, { src: "/success.mp3" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 247,
          columnNumber: 25
        }) }, `success-${i}`, false, {
          fileName: "<stdin>",
          lineNumber: 246,
          columnNumber: 22
        });
      }
      return null;
    }),
    isGameOver && /* @__PURE__ */ jsxDEV(Sequence, { from: gameEndFrame - 1, children: /* @__PURE__ */ jsxDEV(Audio, { src: "/fail.mp3" }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 256,
      columnNumber: 21
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 255,
      columnNumber: 17
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 216,
    columnNumber: 9
  });
};
export {
  ReplayComposition
};
