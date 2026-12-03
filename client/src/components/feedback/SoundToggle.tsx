import { Volume2, VolumeX } from "lucide-react";
import { feedback, soundSetting } from "@/lib/feedback";
import { useSoundSetting } from "@/hooks/use-sound-setting";
import { cn } from "@/lib/utils";

/** The speaker switch: sound and vibration, on or off. */
const SoundToggle = ({ className }: { className?: string }) => {
  const on = useSoundSetting();

  const toggle = () => {
    if (on) {
      feedback("close"); // the last sound before going quiet
      soundSetting.set(false);
    } else {
      soundSetting.set(true);
      feedback("open");
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      data-sfx="none"
      aria-pressed={on}
      aria-label={on ? "Sound on. Turn sound and vibration off" : "Sound off. Turn sound and vibration on"}
      title={on ? "Sound on" : "Sound off"}
      className={cn(
        "group relative inline-flex h-10 w-10 items-center justify-center text-ink transition-transform duration-150 hover:text-flag active:scale-90",
        className
      )}
    >
      {on ? <Volume2 className="h-6 w-6" aria-hidden="true" /> : <VolumeX className="h-6 w-6" aria-hidden="true" />}
      {/* Three little level bars that bounce while sound is on */}
      {on && (
        <span className="pointer-events-none absolute -right-0.5 bottom-1.5 flex items-end gap-[2px]" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="w-[2px] origin-bottom animate-[eq_0.9s_ease-in-out_infinite] bg-flag"
              style={{ height: 7, animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </span>
      )}
    </button>
  );
};

export default SoundToggle;
