import { useSyncExternalStore } from "react";
import { soundSetting } from "@/lib/feedback";

/** Whether sound and haptic feedback is on, kept in sync across the page. */
export function useSoundSetting() {
  return useSyncExternalStore(soundSetting.subscribe, soundSetting.get, () => false);
}
