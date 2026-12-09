import { useEffect, useRef, useState } from "react";
import { useLocale } from "~/shared/i18n/locale";
import { ui } from "~/shared/i18n/ui";
import { Icon } from "~/shared/ui/Icon";
import { Window } from "~/shared/ui/Window";

export interface Shot {
  dark: string;
  light: string;
  width: number;
  height: number;
}

function Images({ shot, alt, className }: { shot: Shot; alt: string; className: string }) {
  return (
    <>
      <img src={shot.light} width={shot.width} height={shot.height} alt={alt} loading="lazy" decoding="async" className={`${className} dark:hidden`} />
      <img src={shot.dark} width={shot.width} height={shot.height} alt={alt} loading="lazy" decoding="async" className={`${className} hidden dark:block`} />
    </>
  );
}

// A product screenshot in the window frame, in the current theme. On phones the capture is too small to read, so a
// tap opens it at its real size in a full-screen dialog that pans sideways.
export function Screenshot({ shot, alt, caption }: { shot: Shot; alt: string; caption: string }) {
  const t = ui[useLocale()];
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [open]);

  return (
    <Window address="app.eduassets.tech" caption={caption} className="mt-8">
      <div className="relative">
        <Images shot={shot} alt={alt} className="block h-auto w-full" />
        <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" className="absolute inset-0 flex items-end justify-end p-3 md:hidden">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-band/85 px-2.5 py-1.5 text-xs font-medium text-band-text">
            <Icon name="search" className="size-3.5" />
            {t.zoomShot}
          </span>
        </button>
      </div>
      {open && (
        <dialog ref={dialog} aria-label={alt} onClose={() => setOpen(false)} className="shot-dialog m-0 bg-page p-0 text-ink">
          <button
            type="button"
            autoFocus
            onClick={() => dialog.current?.close()}
            aria-label={t.closeShot}
            title={t.closeShot}
            className="fixed top-3 right-3 z-(--z-raised) inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface shadow-md"
          >
            <Icon name="close" className="size-5" />
          </button>
          <div className="size-full overflow-auto">
            <div className="flex min-h-full items-center p-4">
              <Images shot={shot} alt="" className="block h-auto w-auto max-w-none" />
            </div>
          </div>
        </dialog>
      )}
    </Window>
  );
}
