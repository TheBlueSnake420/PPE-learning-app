import { router } from 'expo-router';

/**
 * Goes back, or to the home page if there is nothing to go back to: on the web
 * a lesson can be reloaded or opened directly, and then router.back() does nothing.
 */
export function leaveScreen(): void {
  if (router.canGoBack()) router.back();
  else router.replace('/');
}
