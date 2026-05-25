import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ArticleRow } from "../../components/ArticleRow";
import { SearchField } from "../../components/SearchField";
import { CATEGORIES, type CategoryMeta } from "../../lib/categories";
import { NEWS_SOURCES } from "../../lib/source-meta";
import { Colors, leanColor, Space } from "../../lib/theme";
import type { Article, Category, NewsSource } from "../../lib/types";
import { useArticlesStore } from "../../store/articles";

function chunk<T>(items: T[], size: number) {
  const rows: T[][] = [];
  for (let index = 0; index < items.length; index += size) {
    rows.push(items.slice(index, index + size));
  }
  return rows;
}

function CategoryCell({
  category,
  storyCount,
  onPress,
}: {
  category: CategoryMeta;
  storyCount: number;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      className="gap-xs rounded-xl border border-hairline bg-surface1 px-md py-md"
      style={({ pressed }) => ({
        opacity: pressed ? 0.85 : 1,
        flex: 1,
        borderLeftWidth: 3,
        borderLeftColor: category.color,
      })}
    >
      <Text
        style={{
          fontFamily: "Newsreader_500Medium",
          fontSize: 16,
          color: Colors.ink,
          letterSpacing: -0.2,
        }}
      >
        {category.label}
      </Text>
      <Text
        style={{
          fontFamily: "Geist_400Regular",
          fontSize: 10,
          letterSpacing: 0.8,
          color: Colors.inkMuted,
        }}
      >
        {storyCount} STORIES
      </Text>
    </Pressable>
  );
}

function SourceCard({ source }: { source: NewsSource }) {
  const biasBaseline = source.biasBaseline ?? 0;
  const leanLabel =
    biasBaseline < -2 ? "LEFT-LEANING" : biasBaseline > 2 ? "RIGHT-LEANING" : "CENTER";
  const leanCol = leanColor(biasBaseline);
  const initials = source.name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <View className="flex-row items-center gap-md rounded-xl border border-hairline bg-surface1 px-md py-md">
      <View
        className="items-center justify-center rounded-md"
        style={{ width: 40, height: 40, backgroundColor: Colors.surface2 }}
      >
        <Text style={{ fontFamily: "Geist_600SemiBold", fontSize: 13, color: Colors.ink }}>{initials}</Text>
      </View>

      <View className="flex-1">
        <Text style={{ fontFamily: "Geist_500Medium", fontSize: 14, color: Colors.ink }}>
          {source.name}
        </Text>
        <View className="mt-xxs flex-row items-center gap-xs">
          <Text
            style={{
              fontFamily: "Geist_400Regular",
              fontSize: 10,
              color: Colors.inkMuted,
              letterSpacing: 0.5,
            }}
          >
            CRED {source.credibility ?? "-"}
          </Text>
          <Text style={{ color: Colors.inkMuted, fontSize: 10 }}>·</Text>
          <Text
            style={{
              fontFamily: "Geist_600SemiBold",
              fontSize: 10,
              color: leanCol,
              letterSpacing: 0.5,
            }}
          >
            {leanLabel}
          </Text>
        </View>
      </View>
    </View>
  );
}

export default function DiscoverScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);
  const { articles, fetchArticles, selectArticle } = useArticlesStore();

  useEffect(() => {
    if (articles.length === 0) {
      fetchArticles();
    }
  }, [articles.length, fetchArticles]);

  const storyCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const article of articles) {
      counts[article.category] = (counts[article.category] ?? 0) + 1;
    }
    return counts;
  }, [articles]);

  const filtered = useMemo(() => {
    let result = articles;

    if (activeCategory && !query.trim()) {
      result = result.filter((article) => article.category === activeCategory);
    }

    if (query.trim()) {
      const q = query.toLowerCase();
      result = articles.filter(
        (article) =>
          article.title.toLowerCase().includes(q) ||
          article.summary.toLowerCase().includes(q) ||
          article.source.name.toLowerCase().includes(q) ||
          article.category.toLowerCase().includes(q),
      );
    }

    return result;
  }, [activeCategory, articles, query]);

  const showGrid = !query.trim() && !activeCategory;

  function goToArticle(article: Article) {
    selectArticle(article.id);
    router.push({ pathname: "/article/[id]", params: { id: article.id } });
  }

  return (
    <View className="flex-1 bg-canvas">
      <View
        className="gap-sm border-b border-hairline bg-canvas px-lg"
        style={{ paddingTop: insets.top + Space.sm, paddingBottom: Space.md }}
      >
        <Text
          style={{
            fontFamily: "Newsreader_600SemiBold",
            fontSize: 28,
            color: Colors.ink,
            letterSpacing: -0.6,
          }}
        >
          Discover
        </Text>
        <SearchField value={query} onChangeText={setQuery} />
      </View>

      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + Space.lg }}
      >
        {showGrid ? (
          <>
            <View className="gap-xs px-lg pt-lg">
              {chunk(CATEGORIES, 2).map((pair) => (
                <View key={pair.map((category) => category.label).join("-")} className="flex-row gap-xs">
                  {pair.map((category) => (
                    <CategoryCell
                      key={category.label}
                      category={category}
                      storyCount={storyCounts[category.label] ?? 0}
                      onPress={() => setActiveCategory(category.label)}
                    />
                  ))}
                </View>
              ))}
            </View>

            <View className="gap-sm px-lg pt-xl">
              <Text
                style={{
                  fontFamily: "Geist_600SemiBold",
                  fontSize: 10,
                  letterSpacing: 1.4,
                  color: Colors.inkMuted,
                }}
              >
                TRUSTED SOURCES
              </Text>
              {NEWS_SOURCES.map((source) => (
                <SourceCard key={source.id} source={source} />
              ))}
            </View>
          </>
        ) : (
          <>
            {activeCategory && !query.trim() ? (
              <Pressable
                onPress={() => setActiveCategory(null)}
                className="flex-row items-center gap-xs px-lg pb-sm pt-md"
              >
                <Ionicons name="arrow-back" size={14} color={Colors.inkMuted} />
                <Text style={{ fontFamily: "Geist_400Regular", fontSize: 13, color: Colors.inkMuted }}>
                  {activeCategory}
                </Text>
              </Pressable>
            ) : null}

            {filtered.length === 0 ? (
              <View className="items-center justify-center gap-md px-lg pt-xxl">
                <Ionicons name="search-outline" size={40} color={Colors.inkMuted} />
                <Text style={{ fontFamily: "Geist_400Regular", fontSize: 15, color: Colors.inkMuted }}>
                  No results{query ? ` for "${query}"` : ""}
                </Text>
              </View>
            ) : (
              filtered.map((article) => (
                <ArticleRow key={article.id} article={article} onPress={goToArticle} />
              ))
            )}
          </>
        )}
      </ScrollView>
    </View>
  );
}
