import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Linking, Pressable, ScrollView, Text, View } from "react-native";
import type { NativeScrollEvent, NativeSyntheticEvent } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { getArticleById } from "../../lib/api";
import { categoryColor } from "../../lib/categories";
import { Colors, Fonts, leanColor, Radius, scoreToBucket, Space } from "../../lib/theme";
import type { Article } from "../../lib/types";
import { useArticlesStore } from "../../store/articles";
import { useSavedStore } from "../../store/saved";

const LEAN_LABELS = ["FAR LEFT", "LEFT", "CENTER", "RIGHT", "FAR RIGHT"];
const MAX_KEY_QUOTES = 2;
const TARGET_PARAGRAPH_WORDS = 85;
const ARTICLE_HEADER_HEIGHT = 44;
const ARTICLE_HEADER_LABEL_INSET = 104;

const headerIconButtonStyle = {
  width: 44,
  height: 44,
  alignItems: "center",
  justifyContent: "center",
} as const;

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function LeanSlider({ score }: { score: number }) {
  const [trackWidth, setTrackWidth] = useState(0);
  const normalizedPosition = clamp((score + 10) / 20, 0, 1);
  const color = leanColor(score);
  const thumbSize = 20;
  const thumbOffset = clamp(
    normalizedPosition * trackWidth - thumbSize / 2,
    0,
    Math.max(0, trackWidth - thumbSize),
  );

  return (
    <View className="gap-sm">
      <View style={{ height: thumbSize }} onLayout={(event) => setTrackWidth(event.nativeEvent.layout.width)}>
        {trackWidth > 0 ? (
          <>
            <View
              style={{
                position: "absolute",
                top: thumbSize / 2 - 1.5,
                left: 0,
                right: 0,
                height: 3,
                borderRadius: 2,
                backgroundColor: Colors.surface1,
              }}
            />
            <View
              style={{
                position: "absolute",
                top: thumbSize / 2 - 1.5,
                left: 0,
                width: normalizedPosition * trackWidth,
                height: 3,
                borderRadius: 2,
                backgroundColor: color,
                opacity: 0.6,
              }}
            />
            <View
              style={{
                position: "absolute",
                top: thumbSize / 2 - 5,
                left: trackWidth / 2 - 0.5,
                width: 1,
                height: 10,
                backgroundColor: Colors.ink,
                opacity: 0.15,
              }}
            />
            <View
              style={{
                position: "absolute",
                top: 0,
                left: thumbOffset,
                width: thumbSize,
                height: thumbSize,
                borderRadius: thumbSize / 2,
                backgroundColor: Colors.surface2,
                borderWidth: 1.5,
                borderColor: color,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.3,
                shadowRadius: 4,
                elevation: 3,
              }}
            />
          </>
        ) : null}
      </View>

      <View className="flex-row justify-between">
        {LEAN_LABELS.map((label) => (
          <Text
            key={label}
            style={{
              fontFamily: Fonts.sansMedium,
              fontSize: 7,
              letterSpacing: 0.4,
              color: Colors.inkMuted,
              opacity: 0.6,
            }}
          >
            {label}
          </Text>
        ))}
      </View>
    </View>
  );
}

function CredibilityBar({ score }: { score: number }) {
  const barWidth = 60;
  const normalizedScore = clamp(score, 0, 100);

  return (
    <View className="flex-row items-center justify-between gap-lg">
      <Text
        style={{
          fontFamily: Fonts.sans,
          fontSize: 11,
          letterSpacing: 0.6,
          color: Colors.inkMuted,
        }}
      >
        SOURCE CREDIBILITY
      </Text>
      <View className="flex-row items-center gap-sm">
        <View style={{ width: barWidth, height: 4, borderRadius: 2, backgroundColor: Colors.surface2 }}>
          <View
            style={{
              width: (normalizedScore / 100) * barWidth,
              height: 4,
              borderRadius: 2,
              backgroundColor: "#4a8a6a",
            }}
          />
        </View>
        <Text style={{ fontFamily: Fonts.sansSemi, fontSize: 14, color: Colors.ink }}>
          {normalizedScore}
        </Text>
      </View>
    </View>
  );
}

function sourceInitials(sourceName: string) {
  const words = sourceName.trim().split(/\s+/).filter(Boolean);
  if (words.length <= 1) {
    return sourceName.replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase();
  }
  return words
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function AuthorRow({ article }: { article: Article }) {
  return (
    <View className="flex-row items-center gap-md">
      <View
        style={{
          width: 40,
          height: 40,
          borderRadius: 20,
          backgroundColor: Colors.surface2,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text style={{ fontFamily: Fonts.sansSemi, fontSize: 13, color: Colors.ink }}>
          {sourceInitials(article.source.name)}
        </Text>
      </View>
      <View className="min-w-0 flex-1 gap-xxs">
        <Text style={{ fontFamily: Fonts.sansMedium, fontSize: 14, color: Colors.ink }}>
          Staff Reporter
        </Text>
        <Text
          numberOfLines={1}
          style={{ fontFamily: Fonts.sans, fontSize: 10, letterSpacing: 0.5, color: Colors.inkMuted }}
        >
          {article.source.name.toUpperCase()} · {article.timeAgo}
          {article.readingTimeMinutes ? ` · ${article.readingTimeMinutes}M READ` : ""}
        </Text>
      </View>
    </View>
  );
}

function PaywallNotice({ sourceName, url }: { sourceName: string; url: string }) {
  return (
    <View
      className="items-center gap-sm rounded-xl border border-hairline px-lg py-lg"
      style={{ backgroundColor: Colors.surface2 }}
    >
      <Ionicons name="lock-closed-outline" size={28} color={Colors.inkMuted} />
      <Text style={{ fontFamily: Fonts.serifMedium, fontSize: 17, color: Colors.ink, textAlign: "center" }}>
        Full article on {sourceName}
      </Text>
      <Text
        style={{
          fontFamily: Fonts.sans,
          fontSize: 13,
          color: Colors.inkMuted,
          textAlign: "center",
          lineHeight: 19,
        }}
      >
        This article is behind a paywall. Read it on the {sourceName} website.
      </Text>
      <Pressable
        onPress={() => Linking.openURL(url)}
        className="mt-xs rounded-pill px-xl py-sm"
        style={{ borderWidth: 1, borderColor: Colors.accent }}
      >
        <Text style={{ fontFamily: Fonts.sansMedium, fontSize: 13, color: Colors.accent }}>
          Read on {sourceName}
        </Text>
      </Pressable>
    </View>
  );
}

function wordCount(text: string) {
  return text.split(/\s+/).filter(Boolean).length;
}

function normalizeBodyText(text: string) {
  return text
    .replace(/\r\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function splitSentences(text: string) {
  const sentences = text.match(/[^.!?]+(?:[.!?]+["”]?|$)/g) ?? [text];
  return sentences.map((sentence) => sentence.trim()).filter(Boolean);
}

function splitArticleParagraphs(body: string) {
  const normalized = normalizeBodyText(body);
  const explicitParagraphs = normalized
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.replace(/\s+/g, " ").trim())
    .filter(Boolean);

  if (explicitParagraphs.length > 1) return explicitParagraphs;

  const sentences = splitSentences(normalized.replace(/\s+/g, " "));
  const paragraphs: string[] = [];
  let current: string[] = [];
  let currentWords = 0;

  for (const sentence of sentences) {
    const sentenceWords = wordCount(sentence);
    const startsQuote = sentence.startsWith('"') || sentence.startsWith("\u201c");

    if (startsQuote && current.length > 0) {
      paragraphs.push(current.join(" "));
      current = [];
      currentWords = 0;
    }

    current.push(sentence);
    currentWords += sentenceWords;

    if (startsQuote || currentWords >= TARGET_PARAGRAPH_WORDS) {
      paragraphs.push(current.join(" "));
      current = [];
      currentWords = 0;
    }
  }

  if (current.length > 0) {
    paragraphs.push(current.join(" "));
  }

  return paragraphs.length > 0 ? paragraphs : [normalized];
}

function extractKeyQuotes(body: string) {
  const quotes: string[] = [];
  const seen = new Set<string>();
  const text = body.replace(/\s+/g, " ");
  const quotePattern = /["\u201c]([^"\u201d]{28,220})["\u201d]/g;
  let match: RegExpExecArray | null;

  while ((match = quotePattern.exec(text)) && quotes.length < MAX_KEY_QUOTES) {
    const quote = match[1].trim();
    if (quote.split(/\s+/).length < 5 || seen.has(quote)) continue;
    seen.add(quote);
    quotes.push(`\u201c${quote}\u201d`);
  }

  return quotes;
}

function PullQuote({ text, leanCol }: { text: string; leanCol: string }) {
  return (
    <View
      style={{
        borderLeftWidth: 3,
        borderLeftColor: leanCol,
        paddingLeft: Space.md,
        paddingVertical: Space.xs,
        marginVertical: Space.xs,
      }}
    >
      <Text
        style={{
          fontFamily: Fonts.serifItalic,
          fontSize: 17,
          lineHeight: 27,
          color: Colors.ink,
          letterSpacing: -0.1,
        }}
      >
        {text}
      </Text>
    </View>
  );
}

function ArticleBody({ body, leanCol }: { body: string; leanCol: string }) {
  const paragraphs = splitArticleParagraphs(body);
  const keyQuotes = extractKeyQuotes(body);
  const firstQuoteIndex = paragraphs.length > 1 ? 1 : 0;
  const secondQuoteIndex = paragraphs.length > 4 ? 4 : 2;
  const quoteSlots = new Map<number, string>();

  keyQuotes.forEach((quote, index) => {
    quoteSlots.set(index === 0 ? firstQuoteIndex : secondQuoteIndex, quote);
  });

  return (
    <View style={{ gap: Space.xl }}>
      {paragraphs.map((paragraph, index) => {
        const text = paragraph.trim();
        const isPullquote = text.startsWith('"') || text.startsWith("\u201c");

        if (isPullquote) {
          return (
            <PullQuote key={`paragraph-${index}`} text={text} leanCol={leanCol} />
          );
        }

        return (
          <View key={`paragraph-${index}`} style={{ gap: Space.lg }}>
            <Text
              style={{
                fontFamily: Fonts.serif,
                fontSize: 16,
                lineHeight: 27,
                color: Colors.ink,
                letterSpacing: -0.1,
              }}
            >
              {text}
            </Text>
            {quoteSlots.has(index) ? (
              <PullQuote text={quoteSlots.get(index)!} leanCol={leanCol} />
            ) : null}
          </View>
        );
      })}
    </View>
  );
}

export default function ArticleDetailScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [fetchedArticle, setFetchedArticle] = useState<Article | undefined>();
  const [headerShadowVisible, setHeaderShadowVisible] = useState(false);
  const articles = useArticlesStore((state) => state.articles);
  const article = articles.find((item) => item.id === id) ?? fetchedArticle;
  const { isSaved, toggleSaved } = useSavedStore();

  useEffect(() => {
    if (!id || article) return;
    getArticleById(id)
      .then(setFetchedArticle)
      .catch(() => setFetchedArticle(undefined));
  }, [article, id]);

  if (!article) {
    return (
      <View className="flex-1 items-center justify-center bg-canvas">
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <Text style={{ fontFamily: Fonts.sans, fontSize: 14, color: Colors.inkMuted }}>Back</Text>
        </Pressable>
      </View>
    );
  }

  const catColor = categoryColor(article.category);
  const leanBucket = scoreToBucket(article.biasScore);
  const leanLabel = {
    "far-left": "Far Left",
    left: "Left",
    center: "Center",
    right: "Right",
    "far-right": "Far Right",
  }[leanBucket];
  const leanCol = leanColor(article.biasScore);

  function handleScroll(event: NativeSyntheticEvent<NativeScrollEvent>) {
    const shouldShowShadow = event.nativeEvent.contentOffset.y > 6;
    setHeaderShadowVisible((current) => (current === shouldShowShadow ? current : shouldShowShadow));
  }

  return (
    <View className="flex-1 bg-canvas">
      <ScrollView
        showsVerticalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        contentContainerStyle={{
          paddingTop: insets.top + ARTICLE_HEADER_HEIGHT + Space.md,
          paddingBottom: insets.bottom + Space.xl,
          paddingHorizontal: Space.lg,
          gap: Space.lg,
        }}
      >
        <View className="flex-row items-center gap-xs">
          <View style={{ width: 7, height: 7, borderRadius: 3.5, backgroundColor: catColor }} />
          <Text style={{ fontFamily: Fonts.sansSemi, fontSize: 9, letterSpacing: 1.4, color: catColor }}>
            {article.category.toUpperCase()}
          </Text>
        </View>

        <Text
          style={{
            fontFamily: Fonts.serifSemi,
            fontSize: 28,
            lineHeight: 34,
            color: Colors.ink,
            letterSpacing: -0.6,
          }}
        >
          {article.title}
        </Text>

        <Text
          style={{
            fontFamily: Fonts.serifItalic,
            fontSize: 16,
            lineHeight: 24,
            color: Colors.inkMuted,
            letterSpacing: -0.1,
          }}
        >
          {article.summary}
        </Text>

        <AuthorRow article={article} />

        <View>
          <Image
            source={{ uri: article.imageUrl }}
            contentFit="cover"
            style={{
              width: "100%",
              aspectRatio: 16 / 9,
              borderRadius: Radius.lg,
              backgroundColor: Colors.surface2,
            }}
          />
          <Text
            style={{
              fontFamily: Fonts.sans,
              fontSize: 9,
              letterSpacing: 0.8,
              color: Colors.inkMuted,
              marginTop: Space.xs,
            }}
          >
            PHOTO · STAFF
          </Text>
        </View>

        <View style={{ height: 1, backgroundColor: Colors.hairline }} />

        <View
          style={{
            backgroundColor: Colors.surface2,
            borderRadius: Radius.xl,
            padding: Space.lg,
            gap: Space.md,
          }}
        >
          <View className="flex-row items-center justify-between">
            <Text
              style={{
                fontFamily: Fonts.sansSemi,
                fontSize: 9,
                letterSpacing: 1.4,
                color: Colors.inkMuted,
              }}
            >
              EDITORIAL LEAN
            </Text>
            <Text style={{ fontFamily: Fonts.sansSemi, fontSize: 12, color: leanCol }}>{leanLabel}</Text>
          </View>
          <LeanSlider score={article.biasScore} />
        </View>

        {article.source.credibility != null ? <CredibilityBar score={article.source.credibility} /> : null}

        <View style={{ height: 1, backgroundColor: Colors.hairline }} />

        {article.bodySource === "teaser_only" ? (
          <PaywallNotice sourceName={article.source.name} url={article.url} />
        ) : article.body ? (
          <ArticleBody body={article.body} leanCol={leanCol} />
        ) : (
          <Text style={{ fontFamily: Fonts.sans, fontSize: 15, lineHeight: 24, color: Colors.inkMuted }}>
            {article.summary}
          </Text>
        )}
      </ScrollView>

      <View
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: insets.top + ARTICLE_HEADER_HEIGHT,
          paddingTop: insets.top,
          paddingHorizontal: Space.lg,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: Colors.canvas,
          zIndex: 10,
          elevation: headerShadowVisible ? 4 : 0,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: headerShadowVisible ? 0.18 : 0,
          shadowRadius: 10,
        }}
      >
        <View
          style={{
            position: "absolute",
            top: insets.top,
            bottom: 0,
            left: ARTICLE_HEADER_LABEL_INSET,
            right: ARTICLE_HEADER_LABEL_INSET,
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          <Text
            numberOfLines={1}
            style={{
              fontFamily: Fonts.sansSemi,
              fontSize: 10,
              letterSpacing: 1.2,
              color: Colors.inkMuted,
            }}
          >
            {article.source.name.toUpperCase()}
          </Text>
        </View>
        <Pressable onPress={() => router.back()} style={headerIconButtonStyle}>
          <Ionicons name="chevron-back" size={24} color={Colors.ink} />
        </Pressable>
        <View className="flex-row items-center">
          <Pressable style={headerIconButtonStyle}>
            <Ionicons name="share-outline" size={22} color={Colors.inkMuted} />
          </Pressable>
          <Pressable onPress={() => toggleSaved(article.id)} style={headerIconButtonStyle}>
            <Ionicons
              name={isSaved(article.id) ? "bookmark" : "bookmark-outline"}
              size={22}
              color={isSaved(article.id) ? Colors.ink : Colors.inkMuted}
            />
          </Pressable>
        </View>
        <View
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 1,
            backgroundColor: leanCol,
            opacity: 0.6,
          }}
        />
      </View>
    </View>
  );
}
