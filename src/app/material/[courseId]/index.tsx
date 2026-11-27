import Ionicons from '@expo/vector-icons/Ionicons';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { NotFound } from '@/components/NotFound';
import { getCourse } from '@/content';
import { colors, darken, font, radius, space, tint } from '@/theme';

/** A course's study material: flashcards and one summary per week, opened from the home page. */
export default function MaterialScreen() {
  const { courseId } = useLocalSearchParams<{ courseId: string }>();
  const course = getCourse(courseId);
  if (!course) return <NotFound />;

  const termCount = course.material.reduce((n, t) => n + (t.keyTerms?.length ?? 0), 0);

  return (
    <>
      <Stack.Screen options={{ title: `${course.shortTitle} · Study material` }} />
      <ScrollView contentContainerStyle={styles.content}>
        {termCount > 0 && (
          <Pressable
            onPress={() => router.push({ pathname: '/flashcards/[courseId]', params: { courseId: course.id } })}
            style={({ pressed }) => [
              styles.flashcards,
              { backgroundColor: tint(course.color), borderColor: course.color, borderBottomColor: darken(course.color) },
              pressed && styles.pressed,
            ]}
          >
            <Ionicons name="albums" size={26} color={darken(course.color, 0.3)} />
            <View style={styles.flex}>
              <Text style={[styles.topicTitle, { color: darken(course.color, 0.4) }]}>Flashcards</Text>
              <Text style={styles.muted}>{termCount} key terms from all topics</Text>
            </View>
            <Ionicons name="chevron-forward" size={22} color={darken(course.color, 0.3)} />
          </Pressable>
        )}
        {course.material.map((topic) => (
          <Pressable
            key={topic.id}
            onPress={() =>
              router.push({
                pathname: '/material/[courseId]/[topicId]',
                params: { courseId: course.id, topicId: topic.id },
              })
            }
            style={({ pressed }) => [styles.topicCard, pressed && styles.pressed]}
          >
            <View style={styles.flex}>
              <View style={styles.weekRow}>
                {topic.week != null && <Text style={[styles.week, { color: course.color }]}>WEEK {topic.week}</Text>}
                {topic.fromNotes && <Text style={styles.notesTag}>FROM STUDENT NOTES</Text>}
              </View>
              <Text style={styles.topicTitle}>{topic.title}</Text>
              <Text style={styles.muted}>{topic.summary}</Text>
            </View>
            <Ionicons name="chevron-forward" size={22} color={colors.faint} />
          </Pressable>
        ))}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  content: { padding: space.lg, gap: space.lg, paddingBottom: 64 },
  flashcards: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderRadius: radius.lg,
    padding: space.lg,
  },
  topicCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: space.lg,
  },
  pressed: { borderBottomWidth: 2, marginTop: 2 },
  flex: { flex: 1, gap: 2 },
  weekRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm, flexWrap: 'wrap' },
  week: { fontSize: font.small, fontWeight: '800', letterSpacing: 0.5 },
  notesTag: { fontSize: 11, fontWeight: '800', color: colors.orange, letterSpacing: 0.5 },
  topicTitle: { fontSize: font.large, fontWeight: '800', color: colors.text },
  muted: { fontSize: font.body - 1, color: colors.muted, lineHeight: 20 },
});

// Web export: pre-render a page for each course (see src/lib/staticParams.ts).
export { courseParams as generateStaticParams } from '@/lib/staticParams';
