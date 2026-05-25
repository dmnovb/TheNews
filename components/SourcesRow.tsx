import { ScrollView, Text, Pressable } from "react-native";
import { MOCK_SOURCES } from "../lib/mock-data";
import type { NewsSource } from "../lib/types";
import { Colors } from "../lib/theme";

interface Props {
  selectedSourceId?: string | null;
  onSelect?: (source: NewsSource) => void;
}

export function SourcesRow({ selectedSourceId, onSelect }: Props) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
      {MOCK_SOURCES.map((source) => {
        const active = selectedSourceId === source.id;
        return (
          <Pressable
            key={source.id}
            onPress={() => onSelect?.(source)}
            className="rounded-pill border px-md py-xs"
            style={{
              backgroundColor: active ? "rgba(0,153,255,0.15)" : Colors.surface1,
              borderColor: active ? "rgba(0,153,255,0.4)" : Colors.hairline,
            }}
          >
            <Text className={active ? "text-body-sm font-semibold text-ink" : "text-body-sm text-ink-muted"}>
              {source.name}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
