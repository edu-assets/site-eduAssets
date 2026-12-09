import { useRef, useState } from "react";
import benchLarge from "~/shared/assets/photos/rfid-bancada-1600.webp";
import benchSmall from "~/shared/assets/photos/rfid-bancada-960.webp";
import hardwareLarge from "~/shared/assets/photos/rfid-hardware-1600.webp";
import hardwareSmall from "~/shared/assets/photos/rfid-hardware-960.webp";
import poster from "~/shared/assets/video/rfid-login-poster.webp";
import video from "~/shared/assets/video/rfid-login.mp4";
import { useContent } from "~/shared/content";
import { useLocale } from "~/shared/i18n/locale";
import { ui } from "~/shared/i18n/ui";
import { Icon } from "~/shared/ui/Icon";
import { Photo } from "~/shared/ui/Photo";
import { Section } from "~/shared/ui/Section";
import { Window } from "~/shared/ui/Window";

// The reader test plays only when asked: a large play control over the poster, then a small pause in the corner.
function ReaderVideo({ alt, caption }: { alt: string; caption: string }) {
  const t = ui[useLocale()];
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const toggle = () => {
    const element = ref.current;
    if (!element) return;
    if (element.paused) void element.play();
    else element.pause();
  };
  return (
    <Window caption={caption}>
      <div className="relative">
        <video
          ref={ref}
          src={video}
          poster={poster}
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          aria-label={alt}
          width={1280}
          height={722}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className="block h-auto w-full bg-band"
        />
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? t.pauseVideo : t.playVideo}
          title={playing ? t.pauseVideo : t.playVideo}
          className={`absolute inline-flex items-center justify-center rounded-full bg-band/75 text-band-text backdrop-blur-sm transition duration-400 ease-soft hover:bg-band ${
            playing ? "right-3 bottom-3 size-10" : "inset-0 m-auto size-16"
          }`}
        >
          <Icon name={playing ? "pause" : "play"} className={playing ? "size-4" : "size-6"} />
        </button>
      </div>
    </Window>
  );
}

export function RfidSection() {
  const { rfid } = useContent();
  return (
    <Section id="rfid" title={rfid.title} lead={rfid.lead}>
      <div data-reveal className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <ReaderVideo alt={rfid.video.alt} caption={rfid.video.caption} />
        </div>
        <div className="lg:col-span-5">
          <ol className="grid gap-6">
            {rfid.steps.map((step, index) => (
              <li key={step.title} className="border-t border-line pt-4">
                <span className="font-mono text-xs text-brand-ink">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-semibold">{step.title}</h3>
                <p className="mt-1 text-sm text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 flex gap-3 rounded-lg border border-soft-line bg-soft p-4 text-sm">
            <Icon name="contactless" className="mt-0.5 size-4.5 shrink-0 text-brand-ink" />
            {rfid.note}
          </p>
        </div>
      </div>
      <div data-stagger className="mt-10 grid gap-6 md:grid-cols-2">
        <Photo src={{ small: hardwareSmall, large: hardwareLarge }} width={1600} height={720} sizes="(min-width: 900px) 50vw, 100vw" alt={rfid.photos[0].alt} caption={rfid.photos[0].caption} />
        <Photo src={{ small: benchSmall, large: benchLarge }} width={1600} height={720} sizes="(min-width: 900px) 50vw, 100vw" alt={rfid.photos[1].alt} caption={rfid.photos[1].caption} />
      </div>
    </Section>
  );
}
