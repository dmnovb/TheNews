import { Text, View } from "react-native";
import { leanColor, scoreToBucket, type LeanBucket } from "../lib/theme";

const TICKS: { bucket: LeanBucket; label: string }[] = [
  { bucket: "far-left", label: "FAR LEFT" },
  { bucket: "left", label: "LEFT" },
  { bucket: "center", label: "CENTER" },
  { bucket: "right", label: "RIGHT" },
  { bucket: "far-right", label: "FAR RIGHT" },
];

interface Props {
  score: number;
}

export function LeanScale({ score }: Props) {
  const activeBucket = scoreToBucket(score);
  const color = leanColor(score);

  return (
    <View className="flex-row items-start justify-between">
      {TICKS.map(({ bucket, label }) => {
        const isActive = bucket === activeBucket;
        return (
          <View key={bucket} className="items-center gap-xs" style={{ flex: 1 }}>
            <View
              style={{
                width: 10,
                height: 10,
                borderRadius: 5,
                backgroundColor: isActive ? color : "transparent",
                borderWidth: 1.5,
                borderColor: isActive ? color : `${color}33`,
              }}
            />
            <Text
              className="text-center"
              style={{
                fontFamily: "Geist_500Medium",
                color: isActive ? color : "#999999",
                fontSize: 8,
                letterSpacing: 0.5,
                opacity: isActive ? 1 : 0.5,
              }}
            >
              {label}
            </Text>
          </View>
        );
      })}
    </View>
  );
}
