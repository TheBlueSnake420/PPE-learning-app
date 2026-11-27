import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BoostCard } from '@/components/BoostCard';
import { ProgressBar } from '@/components/ProgressBar';
import { RankBadge } from '@/components/RankBadge';
import { StatPill } from '@/components/StatPill';
import { courses, lessonsInTrack, tierLabel, TIERS, type Course } from '@/content';
import { today } from '@/lib/dates';
import { rankFor } from '@/lib/ranks';
import { useOnline } from '@/store/online';
import { currentStreak, dueActiveReviews, lessonKey, todaysGoalXp, totalXpOf, useProgress } from '@/store/progress';
import { colors, font, radius, space, tint } from '@/theme';

export default function Home() {
  const progress = useProgress();
  const streak = currentStreak(progress);
  const xpToday = progress.xpByDay[today()] ?? 0;
  const due = dueActiveReviews(progress.reviews, progress.completedCourses).length;
  const saved = Object.keys(progress.reviews).length;
  const goalXp = todaysGoalXp(progress);
  const goalMet = xpToday >= goalXp;
  // Courses by year; within a year, active courses first and completed ones last.
  const years = [...new Set(courses.map((c) => c.year))].sort();
  const byYear = years.map((year) => {
    const inYear = courses.filter((c) => c.year === year);
    return {
      year,
      courses: [...inYear.filter((c) => !progress.completedCourses[c.id]), ...inYear.filter((c) => progress.completedCourses[c.id])],
    };
  });
  const totalXp = totalXpOf(progress);
  const { rank } = rankFor(totalXp);
  const onlineName = useOnline((s) => s.profile?.displayName);
  const weekPlace = useOnline((s) => s.weekPlace);
  const weekXp = useOnline((s) => s.weekXp);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.topBar}>
        <Text style={styles.appName}>PPE Study</Text>
        <View style={styles.stats}>
          <StatPill icon="flame" value={streak} color={colors.orange} dim={streak === 0} />
          <StatPill icon="flash" value={totalXp} color={colors.gold} dim={totalXp === 0} />
          <Pressable onPress={() => router.push('/profile')} hitSlop={8} accessibilityLabel={`Profile, rank ${rank.name}`}>
            <RankBadge rank={rank} size={32} />
          </Pressable>
          <Pressable onPress={() => router.push('/settings')} hitSlop={10} accessibilityLabel="Settings">
            <Ionicons name="settings-outline" size={24} color={colors.muted} />
          </Pressable>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <BoostCard />

        <View style={styles.card}>
          <View style={styles.goalHeader}>
            <Text style={styles.cardTitle}>{goalMet ? 'Daily goal reached!' : 'Daily goal'}</Text>
            <Text style={styles.goalNumbers}>
              {xpToday} / {goalXp} XP
            </Text>
          </View>
          <ProgressBar value={xpToday / goalXp} color={colors.gold} />
        </View>

        <Pressable
          onPress={() => router.push('/mistakes')}
          disabled={saved === 0}
          style={({ pressed }) => [styles.card, styles.reviewCard, due > 0 && styles.reviewActive, pressed && styles.pressed]}
        >
          <View style={[styles.reviewIcon, { backgroundColor: due > 0 ? colors.red : colors.border }]}>
            <Ionicons name="barbell" size={24} color="#FFFFFF" />
          </View>
          <View style={styles.flex}>
            <Text style={styles.cardTitle}>Review mistakes</Text>
            <Text style={styles.muted}>
              {due > 0
                ? `${due} exercise${due === 1 ? '' : 's'} ready to review`
                : saved > 0
                  ? 'All caught up - review by course'
                  : 'No mistakes saved yet'}
            </Text>
          </View>
          {saved > 0 && <Ionicons name="chevron-forward" size={22} color={colors.faint} />}
        </Pressable>

        <Pressable
          onPress={() => router.push('/leaderboard')}
          style={({ pressed }) => [styles.card, styles.reviewCard, pressed && styles.pressed]}
        >
          <View style={[styles.reviewIcon, { backgroundColor: colors.gold }]}>
            <Ionicons name="podium" size={24} color="#FFFFFF" />
          </View>
          <View style={styles.flex}>
            <Text style={styles.cardTitle}>Leaderboard</Text>
            <Text style={styles.muted}>
              {!onlineName
                ? 'Join to compete with other players'
                : weekPlace
                  ? `#${weekPlace} this week · ${weekXp} XP`
                  : 'Earn XP this week to get on the board'}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={22} color={colors.faint} />
        </Pressable>

        <Text style={styles.sectionTitle}>Choose a course</Text>
        {byYear.map(({ year, courses: yearCourses }) => (
          <View key={year} style={styles.yearGroup}>
            {years.length > 1 && <Text style={styles.yearTitle}>Year {year}</Text>}
            {yearCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                completed={progress.lessons}
                finished={!!progress.completedCourses[course.id]}
              />
            ))}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

/** A course on the home page: its study material, then a row per level (Basics, Advanced) that opens its lessons. */
function CourseCard({ course, completed, finished }: { course: Course; completed: Record<string, unknown>; finished: boolean }) {
  const tiers = TIERS.filter((tier) => course.tracks[tier]?.length);
  const badge = finished ? 'COMPLETED' : course.sample ? 'SAMPLE CONTENT' : null;
  const termCount = course.material.reduce((n, t) => n + (t.keyTerms?.length ?? 0), 0);

  return (
    <View style={[styles.card, styles.courseCard]}>
      <View style={[styles.courseBanner, { backgroundColor: course.color }]}>
        <Ionicons name={finished ? 'checkmark-circle' : 'library'} size={24} color="#FFFFFF" />
        <Text style={styles.courseTitle} numberOfLines={2}>
          {course.title}
        </Text>
        {badge && (
          <View style={styles.courseBadge}>
            <Text style={styles.courseBadgeText}>{badge}</Text>
          </View>
        )}
      </View>
      <View style={styles.tierList}>
        <Pressable
          onPress={() => router.push({ pathname: '/material/[courseId]', params: { courseId: course.id } })}
          style={({ pressed }) => [styles.tierRow, pressed && { backgroundColor: tint(course.color, 0.9) }]}
          accessibilityLabel={`${course.title}, study material`}
        >
          <View style={[styles.tierDot, { backgroundColor: course.color }]}>
            <Ionicons name="book" size={18} color="#FFFFFF" />
          </View>
          <View style={styles.flex}>
            <Text style={styles.tierTitle}>Study material</Text>
            <Text style={styles.small}>
              {course.material.length} topic{course.material.length === 1 ? '' : 's'}
              {termCount > 0 ? ` · ${termCount} flashcards` : ''}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={colors.faint} />
        </Pressable>
        {tiers.map((tier) => {
          const lessons = lessonsInTrack(course, tier);
          const done = lessons.filter((l) => completed[lessonKey(course.id, l.id)]).length;
          const color = tier === 'basics' ? colors.green : colors.blue;
          return (
            <Pressable
              key={tier}
              onPress={() => router.push({ pathname: '/course/[courseId]/[tier]', params: { courseId: course.id, tier } })}
              style={({ pressed }) => [styles.tierRow, pressed && { backgroundColor: tint(color, 0.9) }]}
              accessibilityLabel={`${course.title}, ${tierLabel(tier)}`}
            >
              <View style={[styles.tierDot, { backgroundColor: color }]}>
                <Ionicons name={tier === 'basics' ? 'leaf' : 'flame'} size={18} color="#FFFFFF" />
              </View>
              <View style={styles.flex}>
                <Text style={styles.tierTitle}>{tierLabel(tier)}</Text>
                <View style={styles.levelProgress}>
                  <ProgressBar value={lessons.length ? done / lessons.length : 0} color={color} height={8} />
                  <Text style={styles.small}>
                    {done}/{lessons.length}
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.faint} />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: space.lg,
    paddingVertical: space.md,
    borderBottomWidth: 2,
    borderBottomColor: colors.border,
  },
  appName: { fontSize: font.title, fontWeight: '900', color: colors.green },
  stats: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  content: { padding: space.lg, gap: space.md, paddingBottom: space.xxl },
  card: {
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: space.lg,
    gap: space.sm,
    backgroundColor: colors.bg,
  },
  pressed: { borderBottomWidth: 2, marginTop: 2 },
  cardTitle: { fontSize: font.large, fontWeight: '800', color: colors.text },
  goalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  goalNumbers: { fontSize: font.body, fontWeight: '700', color: colors.muted },
  reviewCard: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  reviewActive: { borderColor: '#FFB2B2' },
  reviewIcon: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  flex: { flex: 1, gap: 2 },
  muted: { fontSize: font.body - 1, color: colors.muted, lineHeight: 20 },
  small: { fontSize: font.small, color: colors.muted, fontWeight: '600' },
  sectionTitle: { fontSize: font.title, fontWeight: '800', color: colors.text, marginTop: space.md },
  yearGroup: { gap: space.md },
  yearTitle: { fontSize: font.large, fontWeight: '800', color: colors.muted },
  courseCard: { padding: 0, gap: 0, overflow: 'hidden' },
  courseBanner: { flexDirection: 'row', alignItems: 'center', gap: space.sm, paddingHorizontal: space.lg, paddingVertical: space.md },
  courseTitle: { flex: 1, color: '#FFFFFF', fontSize: font.large, fontWeight: '800' },
  courseBadge: { backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 },
  courseBadgeText: { color: '#FFFFFF', fontWeight: '800', fontSize: 11 },
  tierList: { paddingVertical: space.xs },
  tierRow: { flexDirection: 'row', alignItems: 'center', gap: space.md, paddingHorizontal: space.lg, paddingVertical: space.sm },
  tierDot: { width: 36, height: 36, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  tierTitle: { fontSize: font.body, fontWeight: '800', color: colors.text },
  levelProgress: { flexDirection: 'row', alignItems: 'center', gap: space.sm, marginTop: 4 },
});
