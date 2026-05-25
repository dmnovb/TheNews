import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ArticleCard } from "../../components/ArticleCard";
import { ArticleRow } from "../../components/ArticleRow";
import { HeroArticle } from "../../components/HeroArticle";
import { Colors, Space } from "../../lib/theme";
import type { Article } from "../../lib/types";
import { useArticlesStore } from "../../store/articles";

function MastheadHeader() {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="flex-row items-center justify-between border-b border-hairline bg-canvas px-lg"
      style={{ paddingTop: insets.top + Space.sm, paddingBottom: Space.md }}
    >
      <Text
        style={{
          fontFamily: "Newsreader_600SemiBold",
          fontSize: 22,
          color: Colors.ink,
          letterSpacing: -0.5,
        }}
      >
        TheNews
      </Text>
      <Pressable hitSlop={8}>
        <Ionicons name="notifications-outline" size={20} color={Colors.inkMuted} />
      </Pressable>
    </View>
  );
}

function SectionHeader({ label, sub }: { label: string; sub?: string }) {
  return (
    <View className="flex-row items-center gap-sm px-lg py-sm">
      <Text
        style={{
          fontFamily: "Geist_600SemiBold",
          fontSize: 10,
          letterSpacing: 1.4,
          color: Colors.inkMuted,
        }}
      >
        {label.toUpperCase()}
      </Text>
      {sub ? (
        <>
          <View className="h-3 w-hair bg-hairline" />
          <Text
            style={{
              fontFamily: "Geist_400Regular",
              fontSize: 10,
              color: Colors.inkMuted,
              opacity: 0.6,
            }}
          >
            {sub}
          </Text>
        </>
      ) : null}
    </View>
  );
}

function LoadingRows() {
  return (
    <View className="gap-sm px-lg pt-lg">
      <View className="h-[280px] rounded-xl bg-surface1" />
      <View className="flex-row gap-xs">
        <View className="h-[250px] flex-1 rounded-lg bg-surface1" />
        <View className="h-[250px] flex-1 rounded-lg bg-surface1" />
      </View>
    </View>
  );
}

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { articles, loading, fetchArticles, selectArticle } = useArticlesStore();
  const hero = articles[0];
  const briefing = articles.slice(1, 3);
  const deeper = articles.slice(3);

  useEffect(() => {
    fetchArticles();
  }, [fetchArticles]);

  function goToArticle(article: Article) {
    selectArticle(article.id);
    router.push({ pathname: "/article/[id]", params: { id: article.id } });
  }

  return (
    <View className="flex-1 bg-canvas">
      <MastheadHeader />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + Space.lg }}
      >
        {loading && articles.length === 0 ? (
          <LoadingRows />
        ) : (
          <>
            {hero ? (
              <View className="px-lg pb-md pt-lg">
                <HeroArticle article={hero} onPress={goToArticle} />
              </View>
            ) : null}

            {briefing.length > 0 ? (
              <>
                <SectionHeader label="Morning Briefing" sub="Today" />
                <View className="flex-row gap-xs px-lg pb-md">
                  {briefing.map((article) => (
                    <View key={article.id} className="flex-1">
                      <ArticleCard article={article} onPress={goToArticle} />
                    </View>
                  ))}
                </View>
              </>
            ) : null}

            {deeper.length > 0 ? (
              <>
                <SectionHeader label="More Stories" />
                {deeper.map((article) => (
                  <ArticleRow key={article.id} article={article} onPress={goToArticle} />
                ))}
              </>
            ) : null}
          </>
        )}
      </ScrollView>
    </View>
  );
}
