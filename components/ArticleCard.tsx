import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import type { Article } from "../lib/types";
import { categoryColor } from "../lib/categories";
import { Colors } from "../lib/theme";
import { useSavedStore } from "../store/saved";
import { LeanDot } from "./LeanDot";

interface Props {
  article: Article;
  onPress: (article: Article) => void;
}

export function ArticleCard({ article, onPress }: Props) {
  const { isSaved, toggleSaved } = useSavedStore();
  const catColor = categoryColor(article.category);

  return (
    <Pressable
      onPress={() => onPress(article)}
      style={({ pressed }) => ({ opacity: pressed ? 0.92 : 1 })}
      className="overflow-hidden rounded-lg border border-hairline bg-surface1"
    >
      <Image
        source={{ uri: article.imageUrl }}
        contentFit="cover"
        style={{ height: 130, width: "100%", backgroundColor: Colors.surface2 }}
      />

      <View className="gap-xs px-md pb-md pt-sm">
        <View className="flex-row items-center justify-between">
          <View className="min-w-0 flex-1 flex-row items-center gap-xs">
            <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: catColor }} />
            <Text
              numberOfLines={1}
              style={{
                fontFamily: "Geist_600SemiBold",
                fontSize: 9,
                letterSpacing: 1.2,
                color: catColor,
              }}
            >
              {article.category.toUpperCase()}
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
              size={14}
              color={isSaved(article.id) ? Colors.ink : Colors.inkMuted}
            />
          </Pressable>
        </View>

        <Text
          numberOfLines={3}
          style={{
            fontFamily: "Newsreader_500Medium",
            fontSize: 15,
            lineHeight: 20,
            color: Colors.ink,
            letterSpacing: -0.2,
          }}
        >
          {article.title}
        </Text>

        <View className="min-w-0 flex-row items-center gap-xs">
          <LeanDot score={article.biasScore} size={5} />
          <Text
            numberOfLines={1}
            style={{
              flex: 1,
              fontFamily: "Geist_400Regular",
              fontSize: 10,
              color: Colors.inkMuted,
              letterSpacing: 0.3,
            }}
          >
            {article.source.name.toUpperCase()} · {article.timeAgo}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
