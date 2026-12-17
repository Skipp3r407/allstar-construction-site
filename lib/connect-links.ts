import { company } from "@/lib/site-data";
import { SITE_URL } from "@/lib/site-url";

/** Public URL of this page (used for the optional /connect QR code). */
export const connectQrUrl = `${SITE_URL}/connect`;

/** Contact hrefs derived from the single source of truth in site-data (never hardcoded here). */
const callHref = company.phoneLink; // e.g. "tel:+13213156014"
const textHref = company.phoneLink.replace(/^tel:/, "sms:");
const emailHref = `mailto:${company.email}`;

export type ConnectLinkIcon =
  | "sparkles"
  | "home"
  | "tools"
  | "phone"
  | "message"
  | "mail"
  | "facebook"
  | "map"
  | "star"
  | "pay"
  | "external";

export type ConnectLink = {
  id: string;
  label: string;
  href: string;
  icon: ConnectLinkIcon;
  type: "primary" | "website" | "contact" | "social" | "review" | "payment";
  enabled: boolean;
  order: number;
  external?: boolean;
  ariaLabel: string;
  analyticsEvent: string;
  note?: string;
};

export const connectLinks: ConnectLink[] = [
  {
    id: "estimate",
    label: "Request a Free Estimate",
    href: "/contact",
    icon: "sparkles",
    type: "primary",
    enabled: true,
    order: 10,
    ariaLabel: `Request a free estimate from ${company.name}`,
    analyticsEvent: "connect_estimate_click",
  },
  {
    id: "website",
    label: "Visit Our Website",
    href: SITE_URL,
    icon: "home",
    type: "website",
    enabled: true,
    external: true,
    order: 20,
    ariaLabel: `Visit the ${company.name} homepage`,
    analyticsEvent: "connect_website_click",
  },
  {
    id: "gallery",
    label: "View Our Work",
    href: "/gallery",
    icon: "tools",
    type: "website",
    enabled: true,
    order: 30,
    ariaLabel: `View the ${company.name} project gallery`,
    analyticsEvent: "connect_gallery_click",
  },
  {
    id: "call",
    label: "Call Us",
    href: callHref,
    icon: "phone",
    type: "contact",
    enabled: true,
    order: 40,
    ariaLabel: `Call ${company.name} at ${company.phone}`,
    analyticsEvent: "connect_call_click",
  },
  {
    id: "text",
    label: "Text Us",
    href: textHref,
    icon: "message",
    type: "contact",
    enabled: true,
    order: 50,
    ariaLabel: `Text ${company.name} at ${company.phone}`,
    analyticsEvent: "connect_text_click",
  },
  {
    id: "pay",
    label: "Pay Your Invoice",
    href: "",
    icon: "pay",
    type: "payment",
    enabled: false,
    order: 55,
    ariaLabel: `Pay your ${company.name} invoice online`,
    analyticsEvent: "connect_pay_click",
    note: "Enable and add the payment link once online invoice payments are set up.",
  },
  {
    id: "email",
    label: "Email Us",
    href: emailHref,
    icon: "mail",
    type: "contact",
    enabled: true,
    order: 60,
    ariaLabel: `Email ${company.name} at ${company.email}`,
    analyticsEvent: "connect_email_click",
  },
  {
    id: "facebook",
    label: "Facebook",
    href: "",
    icon: "facebook",
    type: "social",
    enabled: false,
    external: true,
    order: 70,
    ariaLabel: `Open the official ${company.name} Facebook page`,
    analyticsEvent: "connect_facebook_click",
    note: "Official Facebook page URL needed before enabling.",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "",
    icon: "external",
    type: "social",
    enabled: false,
    external: true,
    order: 80,
    ariaLabel: `Open the official ${company.name} Instagram profile`,
    analyticsEvent: "connect_instagram_click",
    note: "Official Instagram profile URL needed before enabling.",
  },
  {
    id: "google-reviews",
    label: "Google Reviews",
    href: "",
    icon: "star",
    type: "review",
    enabled: false,
    external: true,
    order: 90,
    ariaLabel: `Read ${company.name} reviews on Google`,
    analyticsEvent: "connect_google_reviews_click",
    note: "Google Business Profile review URL needed before enabling.",
  },
  {
    id: "leave-review",
    label: "Leave Us a Review",
    href: "",
    icon: "star",
    type: "review",
    enabled: false,
    external: true,
    order: 100,
    ariaLabel: `Leave ${company.name} a Google review`,
    analyticsEvent: "connect_leave_review_click",
    note: "Google 'write a review' URL (search.google.com/local/writereview?placeid=...) needed before enabling.",
  },
];

export const enabledConnectLinks = connectLinks
  .filter((link) => link.enabled)
  .sort((a, b) => a.order - b.order);

export const disabledConnectLinks = connectLinks
  .filter((link) => !link.enabled)
  .sort((a, b) => a.order - b.order);
