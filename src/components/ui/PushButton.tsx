import type { ReactNode } from "react";

/**
 * A mushroom push button that depresses when pressed. `live` is the big red one, kept for the single
 * action that matters most; `dark` is a smaller black cap for the rest, so red stays the one live colour.
 */
const tones = {
  live: {
    housing: "size-20",
    cap: "size-14 bg-[radial-gradient(circle_at_40%_30%,var(--color-red-hot),var(--color-red)_60%,#8d140e)] shadow-[0_5px_0_#6e0f0a,inset_0_2px_3px_rgb(255_255_255/0.35)] group-hover:shadow-[0_4px_0_#6e0f0a,inset_0_2px_3px_rgb(255_255_255/0.35)] group-active:translate-y-1 group-active:shadow-[0_1px_0_#6e0f0a,inset_0_2px_3px_rgb(255_255_255/0.2)]",
    label: "text-body",
    gap: "gap-4",
  },
  dark: {
    housing: "size-14",
    cap: "size-10 bg-[radial-gradient(circle_at_40%_30%,#5a5e62,#2a2c2e_60%,#121314)] shadow-[0_4px_0_#08090a,inset_0_2px_3px_rgb(255_255_255/0.25)] group-hover:shadow-[0_3px_0_#08090a,inset_0_2px_3px_rgb(255_255_255/0.25)] group-active:translate-y-[3px] group-active:shadow-[0_1px_0_#08090a,inset_0_2px_3px_rgb(255_255_255/0.15)]",
    label: "text-small",
    gap: "gap-3",
  },
};

export function PushButton({
  href,
  external = false,
  download,
  tone = "live",
  children,
}: {
  href: string;
  /** Opens in a new tab. */
  external?: boolean;
  /** Saves the target under this file name instead of opening it. */
  download?: string;
  tone?: keyof typeof tones;
  children: ReactNode;
}) {
  const style = tones[tone];
  return (
    <a
      href={href}
      download={download}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={`group inline-flex items-center ${style.gap}`}
    >
      <span
        aria-hidden
        className={`grid place-items-center rounded-full bg-[radial-gradient(circle_at_40%_35%,#3a3d40,#1c1d1f)] shadow-[0_8px_18px_-8px_rgb(0_0_0/0.6)] ${style.housing}`}
      >
        <span className={`rounded-full transition-[translate,box-shadow] duration-100 ${style.cap}`} />
      </span>
      <span className={`tape ${style.label}`} style={{ ["--tilt" as string]: "-1.5deg" }}>
        {children}
      </span>
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}
