import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ArticleRow } from "../../components/ArticleRow";
import { Colors, Space } from "../../lib/theme";
import type { Article } from "../../lib/types";
import { useArticlesStore } from "../../store/articles";
import { useSavedStore } from "../../store/saved";

export default function SavedScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { articles, fetchArticles, selectArticle } = useArticlesStore();
  const savedIds = useSavedStore((state) => state.savedIds);
  const saved = articles.filter((article) => savedIds.has(article.id));

  useEffect(() => {
    if (articles.length === 0) {
      fetchArticles();
    }
  }, [articles.length, fetchArticles]);

  function goToArticle(article: Article) {
    selectArticle(article.id);
    router.push({ pathname: "/article/[id]", params: { id: article.id } });
  }

  return (
    <View className="flex-1 bg-canvas">
      <View
        className="gap-xxs border-b border-hairline bg-canvas px-lg"
        style={{ paddingTop: insets.top + Space.sm, paddingBottom: Space.lg }}
      >
        <Text
          style={{
            fontFamily: "Geist_600SemiBold",
            fontSize: 9,
            letterSpacing: 1.6,
            color: Colors.inkMuted,
          }}
        >
          READING LIST
        </Text>
        <Text
          style={{
            fontFamily: "Newsreader_600SemiBold",
            fontSize: 30,
            color: Colors.ink,
            letterSpacing: -0.6,
          }}
        >
          Saved
        </Text>
        {saved.length > 0 ? (
          <Text style={{ fontFamily: "Geist_400Regular", fontSize: 13, color: Colors.inkMuted }}>
            {saved.length} {saved.length === 1 ? "story" : "stories"} for later
          </Text>
        ) : null}
      </View>

      {saved.length === 0 ? (
        <View className="flex-1 items-center justify-center gap-md px-xl">
          <Ionicons name="bookmark-outline" size={48} color={Colors.inkMuted} style={{ opacity: 0.4 }} />
          <Text
            style={{
              fontFamily: "Newsreader_500Medium",
              fontSize: 18,
              color: Colors.ink,
              textAlign: "center",
            }}
          >
            Nothing saved yet
          </Text>
          <Text
            style={{
              fontFamily: "Geist_400Regular",
              fontSize: 14,
              color: Colors.inkMuted,
              textAlign: "center",
              lineHeight: 20,
            }}
          >
            Tap the bookmark icon on any article to save it for later.
          </Text>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: insets.bottom + Space.lg }}
        >
          {saved.map((article) => (
            <ArticleRow key={article.id} article={article} onPress={goToArticle} />
          ))}
        </ScrollView>
      )}
    </View>
  );
}
