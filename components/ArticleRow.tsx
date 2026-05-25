import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Pressable, Text, View } from "react-native";
import { categoryColor } from "../lib/categories";
import { Colors, Radius } from "../lib/theme";
import type { Article } from "../lib/types";
import { useSavedStore } from "../store/saved";
import { LeanDot } from "./LeanDot";

interface Props {
  article: Article;
  onPress: (article: Article) => void;
}

export function ArticleRow({ article, onPress }: Props) {
  const { isSaved, toggleSaved } = useSavedStore();
  const catColor = categoryColor(article.category);

  return (
    <Pressable
      onPress={() => onPress(article)}
      style={({ pressed }) => ({ opacity: pressed ? 0.9 : 1 })}
      className="flex-row items-start gap-md border-b border-hairline px-lg py-md"
    >
      <Image
        source={{ uri: article.imageUrl }}
        contentFit="cover"
        style={{ width: 72, height: 72, borderRadius: Radius.md, backgroundColor: Colors.surface2 }}
      />

      <View className="min-w-0 flex-1 gap-xs">
        <View className="flex-row items-center gap-xs">
          <View style={{ width: 5, height: 5, borderRadius: 2.5, backgroundColor: catColor }} />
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

        <Text
          numberOfLines={2}
          style={{
            fontFamily: "Newsreader_500Medium",
            fontSize: 15,
            lineHeight: 20,
            color: Colors.ink,
            letterSpacing: -0.15,
          }}
        >
          {article.title}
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
                letterSpacing: 0.3,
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
              size={13}
              color={isSaved(article.id) ? Colors.ink : Colors.inkMuted}
            />
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}
