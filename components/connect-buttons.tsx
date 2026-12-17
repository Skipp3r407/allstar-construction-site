import Link from "next/link";
import {
  enabledConnectLinks,
  type ConnectLink,
  type ConnectLinkIcon,
} from "@/lib/connect-links";
import { company } from "@/lib/site-data";

/** Tiny class joiner (no external dep). */
function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

function ConnectIcon({ icon }: { icon: ConnectLinkIcon }) {
  const iconProps = {
    className: "h-5 w-5",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    "aria-hidden": true,
  } as const;

  switch (icon) {
    case "sparkles":
      return (
        <svg {...iconProps}>
          <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z" />
          <path d="M19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14z" />
          <path d="M5 13l.8 2.2L8 16l-2.2.8L5 19l-.8-2.2L2 16l2.2-.8L5 13z" />
        </svg>
      );
    case "home":
      return (
        <svg {...iconProps}>
          <path d="M3 10.5L12 3l9 7.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5 10v10h14V10" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9 20v-6h6v6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "tools":
      return (
        <svg {...iconProps}>
          <path
            d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "phone":
      return (
        <svg {...iconProps}>
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2.1z" />
        </svg>
      );
    case "message":
      return (
        <svg {...iconProps}>
          <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "mail":
      return (
        <svg {...iconProps}>
          <path d="M4 4h16v16H4z" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 7l8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "facebook":
      return (
        <svg {...iconProps}>
          <path d="M14 8h3V4h-3a5 5 0 0 0-5 5v3H6v4h3v6h4v-6h3l1-4h-4V9a1 1 0 0 1 1-1z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "map":
      return (
        <svg {...iconProps}>
          <path d="M12 21s7-5.1 7-12a7 7 0 1 0-14 0c0 6.9 7 12 7 12z" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="9" r="2.5" />
        </svg>
      );
    case "star":
      return (
        <svg {...iconProps}>
          <path d="M12 3l2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.8 1-6.1-4.4-4.3 6.1-.9L12 3z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "pay":
      return (
        <svg {...iconProps}>
          <circle cx="12" cy="12" r="8" />
          <path d="M12 7v10M15.2 9.2c0-1.2-1.4-2.2-3.2-2.2S8.8 8 8.8 9.2 10.2 11.2 12 11.5s3.2.9 3.2 2.3-1.4 2.2-3.2 2.2-3.2-1-3.2-2.2" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg {...iconProps}>
          <path d="M7 17L17 7" strokeLinecap="round" />
          <path d="M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

function connectButtonClass(link: ConnectLink) {
  return cn(
    "group flex min-h-[58px] w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left shadow-[0_14px_36px_-30px_rgba(17,24,39,0.5)] transition-all duration-200",
    "hover:-translate-y-0.5 hover:shadow-[0_22px_48px_-30px_rgba(212,160,23,0.5)]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a017]/70 focus-visible:ring-offset-2",
    link.type === "primary"
      ? "border-[#d4a017] bg-[#d4a017] text-[#111827] hover:bg-[#bf9014]"
      : "border-gray-200 bg-white text-[#111827] hover:border-[#d4a017]/50 hover:bg-[#fffef8]",
  );
}

function ConnectButtonContent({
  link,
  trailingIcon,
  detail,
}: {
  link: ConnectLink;
  trailingIcon: ConnectLinkIcon;
  detail?: string;
}) {
  return (
    <>
      <span className="flex min-w-0 items-center gap-3">
        <span
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors",
            link.type === "primary"
              ? "bg-[#111827]/12 text-[#111827]"
              : "bg-[#fff7e6] text-[#d4a017] group-hover:bg-[#d4a017] group-hover:text-white",
          )}
        >
          <ConnectIcon icon={link.icon} />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-base font-bold sm:text-lg">
            {link.label}
          </span>
          {detail ? (
            <span className="mt-0.5 block truncate text-xs opacity-80">
              {detail}
            </span>
          ) : null}
        </span>
      </span>
      <span className="shrink-0 opacity-70 transition-transform group-hover:translate-x-0.5">
        <ConnectIcon icon={trailingIcon} />
      </span>
    </>
  );
}

function linkDetail(link: ConnectLink) {
  if (link.id === "call" || link.id === "text") {
    return company.phone;
  }
  if (link.id === "email") {
    return company.email;
  }
  return undefined;
}

function ConnectButton({ link }: { link: ConnectLink }) {
  const content = (
    <ConnectButtonContent
      link={link}
      trailingIcon={link.external ? "external" : "sparkles"}
      detail={linkDetail(link)}
    />
  );

  if (link.href.startsWith("/")) {
    return (
      <Link
        href={link.href}
        aria-label={link.ariaLabel}
        data-analytics-event={link.analyticsEvent}
        className={connectButtonClass(link)}
      >
        {content}
      </Link>
    );
  }

  return (
    <a
      href={link.href}
      aria-label={link.ariaLabel}
      data-analytics-event={link.analyticsEvent}
      className={connectButtonClass(link)}
      target={link.external ? "_blank" : undefined}
      rel={link.external ? "noopener noreferrer" : undefined}
    >
      {content}
    </a>
  );
}

export function ConnectButtons() {
  return (
    <div className="relative mt-7 grid gap-3 sm:mt-8">
      {enabledConnectLinks.map((link) => (
        <ConnectButton key={link.id} link={link} />
      ))}
    </div>
  );
}
