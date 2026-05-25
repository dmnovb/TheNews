import { View } from "react-native";
import { leanColor } from "../lib/theme";

interface Props {
  score: number;
  size?: number;
}

export function LeanDot({ score, size = 6 }: Props) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: leanColor(score),
      }}
    />
  );
}
