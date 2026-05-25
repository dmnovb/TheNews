import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Pressable, Text, View } from "react-native";
import { categoryColor } from "../lib/categories";
import { Colors } from "../lib/theme";
import type { Article } from "../lib/types";
import { useSavedStore } from "../store/saved";
import { LeanDot } from "./LeanDot";

interface Props {
  article: Article;
  onPress: (article: Article) => void;
}

export function HeroArticle({ article, onPress }: Props) {
  const { isSaved, toggleSaved } = useSavedStore();
  const catColor = categoryColor(article.category);

  return (
    <Pressable
      onPress={() => onPress(article)}
      style={({ pressed }) => ({ opacity: pressed ? 0.95 : 1 })}
      className="overflow-hidden rounded-xl border border-hairline"
    >
      <View style={{ height: 280 }}>
        <Image
          source={{ uri: article.imageUrl }}
          contentFit="cover"
          style={{ position: "absolute", inset: 0, backgroundColor: Colors.surface2 }}
        />
        <LinearGradient
          colors={["transparent", "rgba(9,9,9,0.7)", Colors.canvas]}
          locations={[0.2, 0.6, 1]}
          style={{ position: "absolute", inset: 0 }}
        />
        <View style={{ position: "absolute", bottom: 0, left: 0, right: 0 }} className="gap-sm px-lg pb-lg">
          <View className="flex-row items-center gap-xs">
            <View style={{ width: 7, height: 7, borderRadius: 3.5, backgroundColor: catColor }} />
            <Text
              style={{
                fontFamily: "Geist_600SemiBold",
                fontSize: 9,
                letterSpacing: 1.4,
                color: catColor,
              }}
            >
              {article.category.toUpperCase()}
            </Text>
          </View>

          <Text
            numberOfLines={3}
            style={{
              fontFamily: "Newsreader_600SemiBold",
              fontSize: 22,
              lineHeight: 28,
              color: Colors.ink,
              letterSpacing: -0.4,
            }}
          >
            {article.title}
          </Text>

          <Text
            numberOfLines={2}
            style={{ fontFamily: "Geist_400Regular", fontSize: 13, lineHeight: 18, color: Colors.inkMuted }}
          >
            {article.summary}
          </Text>

          <View className="flex-row items-center justify-between gap-sm">
            <View className="min-w-0 flex-1 flex-row items-center gap-xs">
              <LeanDot score={article.biasScore} size={5} />
              <Text
                numberOfLines={1}
                style={{
                  flex: 1,
                  fontFamily: "Geist_400Regular",
                  fontSize: 10,
                  color: Colors.inkMuted,
                  letterSpacing: 0.5,
                }}
              >
                {article.source.name.toUpperCase()} · {article.timeAgo}
                {article.readingTimeMinutes ? ` · ${article.readingTimeMinutes}M READ` : ""}
              </Text>
            </View>
            <Pressable
              onPress={(event) => {
                event.stopPropagation();
                toggleSaved(article.id);
              }}
              hitSlop={8}
            >
              <Ionicons
                name={isSaved(article.id) ? "bookmark" : "bookmark-outline"}
                size={16}
                color={isSaved(article.id) ? Colors.ink : Colors.inkMuted}
              />
            </Pressable>
          </View>
        </View>
      </View>
    </Pressable>
  );
}
