import { useNavigation } from 'expo-router';
import { usePreventRemove } from 'expo-router/react-navigation';
import { useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';

import { holdBackBrowser } from '@/lib/browserBack';

/**
 * Asks before the screen is left while `active`. Every way out is held back:
 * the screen's own close button (call `requestLeave`), the Android back button
 * and swipes, and on the web the browser's back button, reload and tab close.
 * Show a question while `asking`; answer it with `stay` or `leave`.
 *
 * On SDK 58 and later, expo-router has its own usePreventRemove (which also
 * covers reload and tab close); see "Prevent screen removal" in the Expo docs.
 */
export function useLeaveGuard(active: boolean, onLeave: () => void) {
  const navigation = useNavigation();
  const [asking, setAsking] = useState(false);
  const [leaving, setLeaving] = useState(false);
  /** The navigation that was held back, to repeat it on `leave`; none for the close button and browser back. */
  const heldBack = useRef<Parameters<typeof navigation.dispatch>[0] | null>(null);
  const guarding = active && !leaving;

  usePreventRemove(guarding, ({ data }) => {
    heldBack.current = data.action;
    setAsking(true);
  });

  useBrowserGuard(guarding, () => {
    heldBack.current = null;
    setAsking(true);
  });

  // Leave in an effect: by then the guards above have been lifted.
  useEffect(() => {
    if (!leaving) return;
    if (heldBack.current) navigation.dispatch(heldBack.current);
    else onLeave();
    // Runs once, when leaving is confirmed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [leaving]);

  return {
    asking,
    requestLeave: () => {
      if (!guarding) {
        onLeave();
        return;
      }
      heldBack.current = null;
      setAsking(true);
    },
    stay: () => setAsking(false),
    leave: () => {
      setAsking(false);
      setLeaving(true);
    },
  };
}

/** The web part: the browser's back button, and reload or closing the tab. */
function useBrowserGuard(active: boolean, onBlocked: () => void) {
  const blocked = useRef(onBlocked);
  useEffect(() => {
    blocked.current = onBlocked;
  });

  useEffect(() => {
    if (Platform.OS !== 'web' || !active) return;
    const release = holdBackBrowser(() => blocked.current());
    // Reload or closing the tab: the browser shows its own question (iPhones do not support this).
    const onBeforeUnload = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => {
      release();
      window.removeEventListener('beforeunload', onBeforeUnload);
    };
  }, [active]);
}
