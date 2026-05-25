import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { Text, View } from "react-native";
import { Colors, Gradients, Radius } from "../lib/theme";

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(value, max));
}

function normalizeScore(score: number) {
  return clamp((score + 10) / 20, 0, 1);
}

function getScoreLabel(score: number) {
  if (score < -6) return "Far Left";
  if (score < -2) return "Left";
  if (score <= 2) return "Center";
  if (score <= 6) return "Right";
  return "Far Right";
}

function getGradient(score: number) {
  if (score < -2) return Gradients.sunset;
  if (score > 2) return Gradients.right;
  return Gradients.neutral;
}

interface Props {
  score: number;
}

export function PoliticalMeter({ score }: Props) {
  const [width, setWidth] = useState(0);
  const position = normalizeScore(score);
  const fillWidth = width * position;
  const thumbLeft = clamp(fillWidth - 16, 0, Math.max(0, width - 32));

  return (
    <View className="bg-surface1 rounded-xl border border-hairline px-lg py-md">
      <View className="flex-row items-center justify-between">
        <Text className="text-micro font-bold uppercase text-ink-muted">Political Meter</Text>
        <Text className="text-body-sm font-semibold uppercase text-ink">{getScoreLabel(score)}</Text>
      </View>

      <View
        className="relative mt-md h-[32px] justify-center"
        onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
      >
        <View className="h-[4px] w-full rounded-pill bg-surface2" />
        <View
          className="absolute h-[8px] w-hair bg-ink opacity-15"
          style={{ left: width / 2, top: 12 }}
        />
        <LinearGradient
          colors={[...getGradient(score)]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={{
            position: "absolute",
            left: 0,
            width: fillWidth,
            height: 4,
            borderRadius: Radius.pill,
          }}
        />
        <View
          className="absolute h-[32px] w-[32px] items-center justify-center rounded-pill border bg-surface2"
          style={{
            left: thumbLeft,
            borderColor: "rgba(255,255,255,0.3)",
            shadowColor: Colors.canvas,
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.35,
            shadowRadius: 14,
            elevation: 8,
          }}
        >
          <Text className="text-[10px] font-bold text-ink">{score > 0 ? `+${score}` : score}</Text>
        </View>
      </View>

      <View className="mt-xs flex-row items-center justify-between">
        <Text className="text-micro font-bold uppercase text-ink-muted">Left</Text>
        <Text className="text-micro font-bold uppercase text-ink-muted">Center</Text>
        <Text className="text-micro font-bold uppercase text-ink-muted">Right</Text>
      </View>
    </View>
  );
}

export function CompactPoliticalMeter({ score }: Props) {
  const [width, setWidth] = useState(0);
  const position = normalizeScore(score);
  const fillWidth = width * position;
  const thumbLeft = clamp(fillWidth - 7, 0, Math.max(0, width - 14));
  const accentColor =
    score < -2 ? Colors.gradOrange : score > 2 ? Colors.gradViolet : Colors.inkMuted;

  return (
    <View
      className="relative h-[14px] justify-center"
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
    >
      <View className="h-[3px] w-full rounded-pill bg-surface2" />
      <View
        className="absolute h-[5px] w-hair bg-ink opacity-15"
        style={{ left: width / 2, top: 4.5 }}
      />
      <View
        style={{
          position: "absolute",
          left: 0,
          width: fillWidth,
          height: 3,
          borderRadius: Radius.pill,
          backgroundColor: accentColor,
          opacity: 0.4,
        }}
      />
      <View
        className="absolute h-[14px] w-[14px] rounded-pill border bg-surface2"
        style={{ left: thumbLeft, borderColor: "rgba(255,255,255,0.3)" }}
      />
    </View>
  );
}
