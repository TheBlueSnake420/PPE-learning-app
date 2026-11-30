import Ionicons from '@expo/vector-icons/Ionicons';
import { Modal, StyleSheet, Text, View } from 'react-native';

import { colors, font, radius, space } from '@/theme';
import { Button } from './Button';

interface Props {
  visible: boolean;
  isReview: boolean;
  /** Questions finished so far, out of `total`. */
  done: number;
  total: number;
  onStay: () => void;
  onLeave: () => void;
}

/** Asks whether to leave an unfinished lesson or review. */
export function LeaveDialog({ visible, isReview, done, total, onStay, onLeave }: Props) {
  const what = isReview ? 'review' : 'lesson';
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onStay}>
      <View style={styles.backdrop}>
        <View style={styles.card} accessibilityViewIsModal>
          <Ionicons name="warning" size={44} color={colors.orange} />
          <Text style={styles.title}>Leave this {what}?</Text>
          {done > 0 && (
            <Text style={styles.progress}>
              {done} of {total} question{total === 1 ? '' : 's'} done
            </Text>
          )}
          <Text style={styles.message}>
            {isReview
              ? "You won't get any XP for this review. The questions you already answered still count."
              : "You'll have to start this lesson over, and you won't get any XP for it."}
          </Text>
          <View style={styles.buttons}>
            <Button title="Keep going" onPress={onStay} />
            <Button title={`Leave ${what}`} variant="white" onPress={onLeave} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: space.lg,
  },
  card: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: colors.bg,
    borderRadius: radius.lg,
    padding: space.xl,
    alignItems: 'center',
    gap: space.sm,
  },
  title: { fontSize: font.title, fontWeight: '800', color: colors.text, textAlign: 'center' },
  progress: { fontSize: font.body, fontWeight: '800', color: colors.orange },
  message: { fontSize: font.body, color: colors.muted, textAlign: 'center', lineHeight: 22 },
  buttons: { alignSelf: 'stretch', gap: space.sm, marginTop: space.md },
});
