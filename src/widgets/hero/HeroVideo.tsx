import { useEffect, useRef, useState } from "react";
import poster from "~/shared/assets/video/balcao-em-uso-poster.webp";
import video from "~/shared/assets/video/balcao-em-uso.mp4";
import { useLocale } from "~/shared/i18n/locale";
import { ui } from "~/shared/i18n/ui";
import { useReducedMotion } from "~/shared/lib/useReducedMotion";
import { Icon } from "~/shared/ui/Icon";
import { Window } from "~/shared/ui/Window";

// Cropped square so it sits beside the copy instead of towering over it. Ten silent seconds of the system in use at a school's loan counter. It plays only when motion is allowed and
// always has a pause control (WCAG 2.2.2); the poster is the first frame, so nothing shifts when it starts.
export function HeroVideo({
  label,
  caption,
}: {
  label: string;
  caption: string;
}) {
  const t = ui[useLocale()];
  const reduced = useReducedMotion();
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (reduced) element.pause();
    else void element.play().catch(() => setPlaying(false));
  }, [reduced]);

  const toggle = () => {
    const element = ref.current;
    if (!element) return;
    if (element.paused) void element.play();
    else element.pause();
  };

  return (
    <Window address="app.eduassets.tech" caption={caption}>
      <div className="relative">
        <video
          ref={ref}
          src={video}
          poster={poster}
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          aria-label={label}
          width={720}
          height={720}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className="block aspect-square w-full bg-band object-cover"
        />
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? t.pauseVideo : t.playVideo}
          title={playing ? t.pauseVideo : t.playVideo}
          className="absolute right-3 bottom-3 inline-flex size-10 items-center justify-center rounded-full bg-band/70 text-band-text backdrop-blur-sm transition-colors duration-400 ease-soft hover:bg-band"
        >
          <Icon name={playing ? "pause" : "play"} className="size-4" />
        </button>
      </div>
    </Window>
  );
}
