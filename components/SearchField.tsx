import { Ionicons } from "@expo/vector-icons";
import { TextInput, View } from "react-native";
import { Colors } from "../lib/theme";

interface Props {
  value: string;
  onChangeText: (value: string) => void;
}

export function SearchField({ value, onChangeText }: Props) {
  return (
    <View className="flex-row items-center gap-sm rounded-xl border border-hairline bg-surface1 px-md py-sm">
      <Ionicons name="search" size={18} color={Colors.inkMuted} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder="Search stories, topics..."
        placeholderTextColor={Colors.inkMuted}
        returnKeyType="search"
        autoCapitalize="none"
        autoCorrect={false}
        className="flex-1 text-body text-ink"
        style={{ fontFamily: "Geist_400Regular" }}
      />
    </View>
  );
}
