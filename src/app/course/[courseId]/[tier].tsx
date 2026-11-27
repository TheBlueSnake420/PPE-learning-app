import Ionicons from '@expo/vector-icons/Ionicons';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { NotFound } from '@/components/NotFound';
import { getCourse, isTier, lessonsInTrack, tierLabel, type Course, type Lesson } from '@/content';
import { lessonKey, reviewCountsByCourse, useProgress, type LessonRecord } from '@/store/progress';
import { colors, darken, font, radius, space, tint } from '@/theme';

/** Horizontal offsets that give the lesson path its Duolingo-style zig-zag. */
const PATH_OFFSETS = [0, 44, 66, 44, 0, -44, -66, -44];

export default function CourseScreen() {
  const { courseId, tier } = useLocalSearchParams<{ courseId: string; tier: string }>();
  const course = getCourse(courseId);
  const completed = useProgress((s) => s.lessons);
  if (!course || !isTier(tier) || !course.tracks[tier]) return <NotFound />;

  const units = course.tracks[tier] ?? [];
  const nextLesson = lessonsInTrack(course, tier).find((l) => !completed[lessonKey(course.id, l.id)]);

  return (
    <>
      <Stack.Screen options={{ title: `${course.shortTitle} · ${tierLabel(tier)}` }} />
      <ScrollView contentContainerStyle={styles.content}>
        <CompletedBanner course={course} />
        <CourseMistakes course={course} />
        {units.map((unit, unitIndex) => (
          <View key={unit.id} style={styles.unit}>
            <View style={[styles.unitBanner, { backgroundColor: course.color, borderBottomColor: darken(course.color) }]}>
              <View style={styles.unitLabelRow}>
                <Text style={styles.unitLabel}>UNIT {unitIndex + 1}</Text>
                {unit.fromNotes && (
                  <View style={styles.notesPill}>
                    <Text style={styles.notesPillText}>FROM STUDENT NOTES</Text>
                  </View>
                )}
              </View>
              <Text style={styles.unitTitle}>{unit.title}</Text>
              {unit.description ? <Text style={styles.unitDescription}>{unit.description}</Text> : null}
            </View>
            <View style={styles.path}>
              {unit.lessons.map((lesson, i) => (
                <LessonNode
                  key={lesson.id}
                  course={course}
                  lesson={lesson}
                  offset={PATH_OFFSETS[i % PATH_OFFSETS.length]}
                  record={completed[lessonKey(course.id, lesson.id)]}
                  isNext={lesson.id === nextLesson?.id}
                  notesTag={!!lesson.fromNotes && !unit.fromNotes}
                />
              ))}
            </View>
          </View>
        ))}
        {!nextLesson && (
          <Text style={styles.allDone}>You've completed every lesson in this track. Keep reviewing to stay sharp!</Text>
        )}
        <MarkCompleted course={course} />
      </ScrollView>
    </>
  );
}

function LessonNode({
  course,
  lesson,
  offset,
  record,
  isNext,
  notesTag,
}: {
  course: Course;
  lesson: Lesson;
  offset: number;
  record?: LessonRecord;
  isNext: boolean;
  /** Mark a lesson built from student notes inside an otherwise slide-based unit. */
  notesTag: boolean;
}) {
  const done = !!record;
  const thinking = lesson.exercises.some((e) => e.type === 'open');
  const bg = done ? colors.gold : course.color;
  const edge = done ? colors.goldDark : darken(course.color);
  const open = () =>
    router.push({ pathname: '/lesson/[courseId]/[lessonId]', params: { courseId: course.id, lessonId: lesson.id } });

  return (
    <View style={[styles.nodeWrap, { transform: [{ translateX: offset }] }]}>
      {isNext && (
        <View style={[styles.startBubble, { borderColor: colors.border }]}>
          <Text style={[styles.startText, { color: course.color }]}>START</Text>
        </View>
      )}
      <Pressable
        onPress={open}
        accessibilityLabel={`Lesson: ${lesson.title}`}
        style={({ pressed }) => [
          styles.node,
          { backgroundColor: bg, borderBottomColor: edge },
          isNext && styles.nodeNext,
          pressed && styles.nodePressed,
        ]}
      >
        <Ionicons name={done ? 'checkmark' : isNext ? 'star' : thinking ? 'bulb' : 'book'} size={32} color="#FFFFFF" />
      </Pressable>
      <Text style={styles.nodeTitle}>{lesson.title}</Text>
      {notesTag && <Text style={styles.nodeMeta}>from student notes</Text>}
      {record && record.bestAccuracy < 1 && (
        <Text style={styles.nodeMeta}>Best: {Math.round(record.bestAccuracy * 100)}%</Text>
      )}
    </View>
  );
}

/** Shown at the top of a course marked as completed, with a way to undo it. */
function CompletedBanner({ course }: { course: Course }) {
  const completedOn = useProgress((s) => s.completedCourses[course.id]);
  const setCourseCompleted = useProgress((s) => s.setCourseCompleted);
  if (!completedOn) return null;
  return (
    <View style={[styles.completedBanner, { borderColor: course.color, backgroundColor: tint(course.color) }]}>
      <Ionicons name="checkmark-circle" size={26} color={darken(course.color, 0.2)} />
      <View style={styles.flex}>
        <Text style={[styles.completedTitle, { color: darken(course.color, 0.4) }]}>Course completed</Text>
        <Text style={styles.muted}>Its mistakes are left out of "Review all".</Text>
      </View>
      <Pressable onPress={() => setCourseCompleted(course.id, false)} hitSlop={10}>
        <Text style={[styles.undo, { color: darken(course.color, 0.3) }]}>UNDO</Text>
      </Pressable>
    </View>
  );
}

/** Entry point for reviewing this course's saved mistakes. */
function CourseMistakes({ course }: { course: Course }) {
  const reviews = useProgress((s) => s.reviews);
  const count = reviewCountsByCourse(reviews)[course.id];
  if (!count) return null;
  const due = count.due > 0;
  return (
    <Pressable
      onPress={() => router.push({ pathname: '/review', params: { courseId: course.id } })}
      style={({ pressed }) => [styles.mistakes, due && styles.mistakesDue, pressed && styles.pressed]}
    >
      <Ionicons name="barbell" size={22} color={due ? colors.red : colors.faint} />
      <Text style={styles.mistakesText}>
        {due
          ? `Review ${count.due} mistake${count.due === 1 ? '' : 's'} from this course`
          : `Practise ${count.total} saved mistake${count.total === 1 ? '' : 's'} early`}
      </Text>
      <Ionicons name="chevron-forward" size={20} color={colors.faint} />
    </Pressable>
  );
}

/** At the end of the lesson path: mark the whole course as completed. */
function MarkCompleted({ course }: { course: Course }) {
  const completed = useProgress((s) => !!s.completedCourses[course.id]);
  const setCourseCompleted = useProgress((s) => s.setCourseCompleted);
  if (completed) return null;
  return (
    <View style={styles.markCard}>
      <Text style={styles.markTitle}>Finished this course?</Text>
      <Text style={styles.muted}>
        Mark it as completed to move it to your completed courses. Its lessons stay available, and its mistakes are left
        out of "Review all".
      </Text>
      <Button title="Mark course as completed" variant="white" onPress={() => setCourseCompleted(course.id, true)} />
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: space.lg, gap: space.lg, paddingBottom: 64 },
  unit: { gap: space.xl },
  unitBanner: { borderRadius: radius.lg, padding: space.lg, borderBottomWidth: 4, gap: 2 },
  unitLabelRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm, flexWrap: 'wrap' },
  unitLabel: { color: 'rgba(255,255,255,0.85)', fontWeight: '800', fontSize: font.small, letterSpacing: 1 },
  notesPill: { backgroundColor: 'rgba(255,255,255,0.28)', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 2 },
  notesPillText: { color: '#FFFFFF', fontWeight: '800', fontSize: 11, letterSpacing: 0.5 },
  unitTitle: { color: '#FFFFFF', fontWeight: '800', fontSize: font.title },
  unitDescription: { color: 'rgba(255,255,255,0.9)', fontSize: font.body },
  path: { alignItems: 'center', gap: space.xl, paddingBottom: space.lg },
  nodeWrap: { alignItems: 'center', width: 160 },
  node: {
    width: 76,
    height: 70,
    borderRadius: 38,
    borderBottomWidth: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nodeNext: { width: 84, height: 78, borderRadius: 42 },
  nodePressed: { borderBottomWidth: 2, marginTop: 5 },
  nodeTitle: { marginTop: space.sm, fontWeight: '700', color: colors.text, textAlign: 'center', fontSize: font.body - 1 },
  nodeMeta: { fontSize: font.small, color: colors.muted },
  startBubble: {
    borderWidth: 2,
    borderRadius: radius.sm,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginBottom: 8,
    backgroundColor: colors.bg,
  },
  startText: { fontWeight: '900', letterSpacing: 1 },
  allDone: { textAlign: 'center', color: colors.muted, fontSize: font.body, fontWeight: '600' },
  pressed: { borderBottomWidth: 2, marginTop: 2 },
  flex: { flex: 1, gap: 2 },
  completedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    borderWidth: 2,
    borderRadius: radius.lg,
    padding: space.md,
  },
  completedTitle: { fontSize: font.large, fontWeight: '800' },
  undo: { fontWeight: '900', fontSize: font.small, letterSpacing: 0.5 },
  mistakes: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: space.md,
  },
  mistakesDue: { borderColor: '#FFB2B2' },
  mistakesText: { flex: 1, fontSize: font.body, fontWeight: '700', color: colors.text },
  markCard: {
    borderWidth: 2,
    borderColor: colors.border,
    borderStyle: 'dashed',
    borderRadius: radius.lg,
    padding: space.lg,
    gap: space.sm,
    marginTop: space.lg,
  },
  markTitle: { fontSize: font.large, fontWeight: '800', color: colors.text },
  muted: { fontSize: font.body - 1, color: colors.muted, lineHeight: 20 },
});

// Web export: pre-render a page for each of these (see src/lib/staticParams.ts).
export { courseTierParams as generateStaticParams } from '@/lib/staticParams';
