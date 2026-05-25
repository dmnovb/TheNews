import { useEffect } from "react";
import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Colors, scoreToBucket, Space } from "../../lib/theme";
import type { LeanBucket } from "../../lib/theme";
import { useArticlesStore } from "../../store/articles";
import { useSavedStore } from "../../store/saved";

type Histogram = Record<LeanBucket, number>;

function useReadingStats() {
  const articles = useArticlesStore((state) => state.articles);
  const savedIds = useSavedStore((state) => state.savedIds);
  const readArticles = articles.filter((article) => savedIds.has(article.id));
  const totalMinutes = readArticles.reduce((sum, article) => sum + (article.readingTimeMinutes ?? 5), 0);
  const avgBias =
    readArticles.length > 0
      ? readArticles.reduce((sum, article) => sum + article.biasScore, 0) / readArticles.length
      : 0;
  const histogram: Histogram = {
    "far-left": 0,
    left: 0,
    center: 0,
    right: 0,
    "far-right": 0,
  };

  for (const article of readArticles) {
    histogram[scoreToBucket(article.biasScore)] += 1;
  }

  const verdict =
    Math.abs(avgBias) < 0.5
      ? "Balanced"
      : avgBias < -6
        ? "Far Left"
        : avgBias < -2
          ? "Left-Leaning"
          : avgBias < 0
            ? "Slightly Left"
            : avgBias < 2
              ? "Slightly Right"
              : avgBias < 6
                ? "Right-Leaning"
                : "Far Right";
  const verdictDetail =
    readArticles.length === 0
      ? "Save articles to see your reading balance."
      : `Across ${readArticles.length} ${readArticles.length === 1 ? "story" : "stories"} this week, your reading sits ${Math.abs(avgBias).toFixed(1)} points ${avgBias < 0 ? "left" : "right"} of center.`;

  return { readArticles, totalMinutes, avgBias, histogram, verdict, verdictDetail };
}

function LeanHistogram({ histogram }: { histogram: Histogram; avgBias: number }) {
  const buckets: Array<{ key: LeanBucket; label: string; color: string }> = [
    { key: "far-left", label: "FAR LEFT", color: Colors.leanLeft },
    { key: "left", label: "LEFT", color: Colors.leanLeft },
    { key: "center", label: "CENTER", color: Colors.leanCenter },
    { key: "right", label: "RIGHT", color: Colors.leanRight },
    { key: "far-right", label: "FAR RIGHT", color: Colors.leanRight },
  ];
  const maxCount = Math.max(...Object.values(histogram), 1);
  const maxBarHeight = 48;

  return (
    <View className="gap-sm">
      <View className="flex-row items-end justify-between" style={{ height: maxBarHeight }}>
        {buckets.map(({ key, color }) => {
          const count = histogram[key] ?? 0;
          const height = count > 0 ? (count / maxCount) * maxBarHeight : 2;

          return (
            <View key={key} style={{ flex: 1, alignItems: "center" }}>
              <View
                style={{
                  width: "60%",
                  height: Math.max(2, height),
                  borderRadius: 2,
                  backgroundColor: count > 0 ? color : Colors.surface2,
                }}
              />
            </View>
          );
        })}
      </View>

      <View className="flex-row justify-between">
        {buckets.map(({ key }) => (
          <Text
            key={key}
            style={{
              flex: 1,
              textAlign: "center",
              fontFamily: "Geist_600SemiBold",
              fontSize: 11,
              color: Colors.inkMuted,
            }}
          >
            {histogram[key] ?? 0}
          </Text>
        ))}
      </View>

      <View className="flex-row justify-between">
        {buckets.map(({ key, label, color }) => (
          <Text
            key={key}
            style={{
              flex: 1,
              textAlign: "center",
              fontFamily: "Geist_500Medium",
              fontSize: 7,
              letterSpacing: 0.4,
              color,
            }}
          >
            {label}
          </Text>
        ))}
      </View>
    </View>
  );
}

function SettingRow({ label, value }: { label: string; value: string }) {
  return (
    <View className="flex-row items-center justify-between border-b border-hairline py-md">
      <Text style={{ fontFamily: "Geist_400Regular", fontSize: 15, color: Colors.ink }}>{label}</Text>
      <Text style={{ fontFamily: "Geist_500Medium", fontSize: 13, color: Colors.inkMuted }}>{value}</Text>
    </View>
  );
}

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { readArticles, totalMinutes, avgBias, histogram, verdict, verdictDetail } = useReadingStats();
  const { articles, fetchArticles } = useArticlesStore();
  const topicOptions = ["Politics", "Economy", "World", "Tech", "Climate"];

  useEffect(() => {
    if (articles.length === 0) {
      fetchArticles();
    }
  }, [articles.length, fetchArticles]);

  return (
    <ScrollView
      className="flex-1 bg-canvas"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingTop: insets.top + Space.sm, paddingBottom: insets.bottom + Space.xl }}
    >
      <View className="gap-sm border-b border-hairline px-lg pb-xl">
        <Text
          style={{
            fontFamily: "Newsreader_400Regular",
            fontSize: 28,
            color: Colors.ink,
            letterSpacing: -0.5,
          }}
        >
          Mara Bishop
        </Text>
        <Text
          style={{
            fontFamily: "Geist_600SemiBold",
            fontSize: 9,
            letterSpacing: 1.6,
            color: Colors.inkMuted,
          }}
        >
          THIS WEEK
        </Text>
        <View className="flex-row gap-xl">
          <View>
            <Text style={{ fontFamily: "Newsreader_600SemiBold", fontSize: 32, color: Colors.ink }}>
              {readArticles.length}
            </Text>
            <Text
              style={{
                fontFamily: "Geist_400Regular",
                fontSize: 10,
                letterSpacing: 0.8,
                color: Colors.inkMuted,
              }}
            >
              ARTICLES
            </Text>
          </View>
          <View>
            <Text style={{ fontFamily: "Newsreader_600SemiBold", fontSize: 32, color: Colors.ink }}>
              {totalMinutes}m
            </Text>
            <Text
              style={{
                fontFamily: "Geist_400Regular",
                fontSize: 10,
                letterSpacing: 0.8,
                color: Colors.inkMuted,
              }}
            >
              READING
            </Text>
          </View>
        </View>
      </View>

      <View className="gap-md border-b border-hairline px-lg py-xl">
        <View>
          <Text
            style={{
              fontFamily: "Newsreader_500Medium",
              fontSize: 22,
              color: Colors.ink,
              letterSpacing: -0.3,
            }}
          >
            {verdict}
          </Text>
          <Text
            style={{
              fontFamily: "Geist_400Regular",
              fontSize: 13,
              color: Colors.inkMuted,
              lineHeight: 19,
              marginTop: 4,
            }}
          >
            {verdictDetail}
          </Text>
        </View>
        <Text
          style={{
            fontFamily: "Geist_600SemiBold",
            fontSize: 9,
            letterSpacing: 1.4,
            color: Colors.inkMuted,
          }}
        >
          YOUR READING LEAN
        </Text>
        <LeanHistogram histogram={histogram} avgBias={avgBias} />
      </View>

      <View className="gap-sm border-b border-hairline px-lg py-xl">
        <Text
          style={{
            fontFamily: "Geist_600SemiBold",
            fontSize: 9,
            letterSpacing: 1.4,
            color: Colors.inkMuted,
          }}
        >
          NOTIFICATIONS
        </Text>
        <SettingRow label="Morning Briefing" value="6:30 AM" />
      </View>

      <View className="gap-sm border-b border-hairline px-lg py-xl">
        <View className="flex-row items-center justify-between">
          <Text
            style={{
              fontFamily: "Geist_600SemiBold",
              fontSize: 9,
              letterSpacing: 1.4,
              color: Colors.inkMuted,
            }}
          >
            TOPICS YOU FOLLOW
          </Text>
          <Text style={{ fontFamily: "Geist_500Medium", fontSize: 10, color: Colors.inkMuted }}>
            {topicOptions.length} SELECTED
          </Text>
        </View>
        <View className="flex-row flex-wrap gap-xs">
          {topicOptions.map((topic) => (
            <View key={topic} className="rounded-pill border border-hairline bg-surface1 px-md py-xs">
              <Text style={{ fontFamily: "Geist_500Medium", fontSize: 12, color: Colors.ink }}>{topic}</Text>
            </View>
          ))}
        </View>
      </View>

      <View className="gap-xs px-lg py-xl">
        <Text
          style={{
            fontFamily: "Geist_600SemiBold",
            fontSize: 9,
            letterSpacing: 1.4,
            color: Colors.inkMuted,
            marginBottom: Space.xs,
          }}
        >
          SETTINGS
        </Text>
        <SettingRow label="Highlight loaded language" value="ON" />
        <SettingRow label="Show source credibility" value="ON" />
        <SettingRow label="Appearance" value="DARK" />
      </View>
    </ScrollView>
  );
}
