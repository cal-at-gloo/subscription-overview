/* global React */
// Shared wireframe primitives. Mid-fi: structural boxes, real type, restrained color.

const { useState } = React;

// ——— Phosphor icon helper (uses CDN webfont via <i> tag) ———
const Icon = ({ name, weight = "regular", size = 16, style = {}, className = "" }) => (
  <i
    className={`ph${weight === "regular" ? "" : `-${weight}`} ph-${name} ${className}`}
    style={{ fontSize: size, lineHeight: 1, display: "inline-block", ...style }}
  />
);

// ——— Tier badge ———
const TierBadge = ({ tier }) => {
  const palette = {
    Free: { bg: "var(--sys-surface-sunken)", fg: "var(--sys-fg-muted)", border: "var(--sys-border)" },
    Plus: { bg: "hsl(var(--sky-blue-100))", fg: "hsl(var(--sky-blue-900))", border: "hsl(var(--sky-blue-300) / 0.5)" },
    Pro:  { bg: "hsl(var(--purple-100))",   fg: "hsl(var(--purple-900))",   border: "hsl(var(--purple-300) / 0.5)" },
  }[tier] || {};
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4,
      padding: "2px 8px", borderRadius: 999,
      fontFamily: "var(--font-legible)", fontSize: 11, fontWeight: 500,
      letterSpacing: 0.2,
      background: palette.bg, color: palette.fg,
      border: `1px solid ${palette.border}`,
    }}>{tier}</span>
  );
};

// ——— Product icon (simple geometric mark, not real logo) ———
const ProductMark = ({ product, size = 32 }) => {
  const config = {
    Communications: { bg: "hsl(var(--pure-blue-100))", fg: "hsl(var(--pure-blue-900))", icon: "chat-circle" },
    "Ministry Chat": { bg: "hsl(var(--sage-100))",     fg: "hsl(var(--sage-900))",     icon: "users-three" },
    People:          { bg: "hsl(var(--green-100))",    fg: "hsl(var(--green-900))",    icon: "user-circle" },
    "Content Studio":{ bg: "hsl(var(--purple-100))",   fg: "hsl(var(--purple-900))",   icon: "pen-nib" },
  }[product] || { bg: "var(--sys-surface-sunken)", fg: "var(--sys-fg)", icon: "squares-four" };
  return (
    <div style={{
      width: size, height: size, borderRadius: 6,
      background: config.bg, color: config.fg,
      display: "grid", placeItems: "center",
      flex: "none",
    }}>
      <Icon name={config.icon} size={Math.round(size * 0.55)} weight="regular" />
    </div>
  );
};

// ——— Usage meter ———
const UsageMeter = ({ used, total, label = "Tokens", unit = "", showLabel = true, accent = "var(--sys-fg)" }) => {
  const pct = Math.min(100, Math.round((used / total) * 100));
  const isHigh = pct >= 80;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4, width: "100%" }}>
      {showLabel && (
        <div style={{
          display: "flex", justifyContent: "space-between",
          fontSize: 11, color: "var(--sys-fg-muted)",
          fontFamily: "var(--font-legible)",
        }}>
          <span>{label}</span>
          <span style={{ fontVariantNumeric: "tabular-nums" }}>
            {used.toLocaleString()}{unit} / {total.toLocaleString()}{unit}
          </span>
        </div>
      )}
      <div style={{
        height: 4, borderRadius: 999, background: "var(--sys-surface-sunken)",
        overflow: "hidden",
      }}>
        <div style={{
          width: `${pct}%`, height: "100%",
          background: isHigh ? "hsl(var(--yellow-500))" : accent,
          borderRadius: 999,
          transition: "width var(--duration-base) var(--ease-standard)",
        }} />
      </div>
    </div>
  );
};

// ——— Wire button (mid-fi) ———
const WireButton = ({ children, variant = "secondary", size = "sm", icon, iconRight, style = {}, full, ...rest }) => {
  const sizes = {
    xs: { h: 24, px: 10, fs: 12 },
    sm: { h: 32, px: 12, fs: 13 },
    md: { h: 40, px: 16, fs: 14 },
  }[size];
  const variants = {
    primary:   { bg: "var(--primary)", fg: "var(--primary-fg)", border: "var(--primary)" },
    secondary: { bg: "var(--sys-surface-highlight)", fg: "var(--sys-fg)", border: "var(--sys-border)" },
    ghost:     { bg: "transparent", fg: "var(--sys-fg)", border: "transparent" },
  }[variant];
  return (
    <button
      style={{
        height: sizes.h, padding: `0 ${sizes.px}px`,
        borderRadius: 999,
        background: variants.bg, color: variants.fg,
        border: `1px solid ${variants.border}`,
        fontFamily: "var(--font-legible)", fontSize: sizes.fs, fontWeight: 500,
        letterSpacing: "var(--tracking-body)",
        display: "inline-flex", alignItems: "center", gap: 6,
        cursor: "pointer", whiteSpace: "nowrap",
        width: full ? "100%" : "auto",
        justifyContent: full ? "center" : "flex-start",
        ...style,
      }}
      {...rest}
    >
      {icon && <Icon name={icon} size={sizes.fs + 1} />}
      <span>{children}</span>
      {iconRight && <Icon name={iconRight} size={sizes.fs + 1} />}
    </button>
  );
};

// ——— Card shell (no border, sunken) or standard ———
const WireCard = ({ children, style = {}, padded = true, sunken = false, hover = false }) => (
  <div style={{
    background: sunken ? "var(--sys-surface-sunken)" : "var(--sys-surface-highlight)",
    border: sunken ? "none" : "1px solid var(--sys-border-subtle)",
    borderRadius: 12,
    padding: padded ? 20 : 0,
    ...style,
  }}>{children}</div>
);

// ——— Kebab menu ———
const KebabMenu = ({ open, onToggle, items = ["Change plan tier", "Add seats", "Go to app settings", "Cancel plan"] }) => (
  <div style={{ position: "relative" }}>
    <button
      onClick={onToggle}
      aria-label="More options"
      style={{
        width: 28, height: 28, borderRadius: 999,
        background: open ? "var(--sys-surface-target)" : "transparent",
        border: "none", color: "var(--sys-fg-muted)",
        display: "grid", placeItems: "center", cursor: "pointer",
      }}
    >
      <Icon name="dots-three-vertical" weight={open ? "bold" : "regular"} size={18} />
    </button>
    {open && (
      <div style={{
        position: "absolute", top: "calc(100% + 4px)", right: 0,
        background: "var(--sys-surface-highlight)",
        border: "1px solid var(--sys-border)",
        borderRadius: 10,
        boxShadow: "var(--shadow-sys-lg-diffused)",
        padding: 4, minWidth: 200, zIndex: 20,
      }}>
        {items.map((item, i) => {
          const danger = item === "Cancel plan";
          return (
            <button key={item} style={{
              display: "flex", alignItems: "center", gap: 10,
              width: "100%", padding: "8px 10px",
              border: "none", background: "transparent",
              fontFamily: "var(--font-legible)", fontSize: 13,
              color: danger ? "var(--sys-fg-danger)" : "var(--sys-fg)",
              borderRadius: 6, cursor: "pointer", textAlign: "left",
              borderTop: i === items.length - 1 ? "1px solid var(--sys-border-subtle)" : "none",
              marginTop: i === items.length - 1 ? 4 : 0,
              paddingTop: i === items.length - 1 ? 12 : 8,
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = danger ? "hsl(var(--red-100) / 0.5)" : "var(--sys-surface-target)"}
            onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
            >
              <Icon name={
                item === "Change plan tier" ? "arrows-left-right" :
                item === "Add seats" ? "user-plus" :
                item === "Go to app settings" ? "gear-six" :
                "x-circle"
              } size={14} />
              {item}
            </button>
          );
        })}
      </div>
    )}
  </div>
);

// ——— Section heading ———
const SectionLabel = ({ children, action, style = {} }) => (
  <div style={{
    display: "flex", alignItems: "baseline", justifyContent: "space-between",
    marginBottom: 12, ...style,
  }}>
    <h3 style={{
      fontFamily: "var(--font-sans)", fontWeight: 300,
      fontSize: 18, lineHeight: "24px",
      letterSpacing: "var(--tracking-heading)",
      color: "var(--sys-fg)",
      margin: 0,
    }}>{children}</h3>
    {action}
  </div>
);

// ——— Page heading (display) ———
const PageHeading = ({ eyebrow, title, subtitle }) => (
  <div style={{ marginBottom: 32 }}>
    {eyebrow && (
      <div style={{
        fontFamily: "var(--font-mono)", fontSize: 11, textTransform: "uppercase",
        letterSpacing: 1, color: "var(--sys-fg-muted)", marginBottom: 12,
      }}>{eyebrow}</div>
    )}
    <h1 style={{
      fontFamily: "var(--font-sans)", fontWeight: 300,
      fontSize: 44, lineHeight: "52px",
      letterSpacing: "var(--tracking-heading)",
      margin: 0,
    }}>{title}</h1>
    {subtitle && (
      <p style={{
        marginTop: 8, fontSize: 15, color: "var(--sys-fg-muted)",
        maxWidth: 540,
      }}>{subtitle}</p>
    )}
  </div>
);

// ——— Billing-period segmented ———
const BillingToggle = ({ value = "Monthly" }) => (
  <div style={{
    display: "inline-flex",
    background: "var(--sys-surface-sunken)",
    borderRadius: 999,
    padding: 3,
    fontFamily: "var(--font-legible)", fontSize: 12, fontWeight: 500,
  }}>
    {["Monthly", "Yearly"].map(opt => {
      const active = opt === value;
      return (
        <span key={opt} style={{
          padding: "5px 12px", borderRadius: 999,
          background: active ? "var(--sys-surface-highlight)" : "transparent",
          color: active ? "var(--sys-fg)" : "var(--sys-fg-muted)",
          boxShadow: active ? "var(--shadow-sys-sm)" : "none",
          display: "inline-flex", alignItems: "center", gap: 4,
        }}>
          {opt}
          {opt === "Yearly" && (
            <span style={{
              fontSize: 9.5, padding: "1px 5px", borderRadius: 999,
              background: active ? "hsl(var(--green-100))" : "transparent",
              color: active ? "hsl(var(--green-900))" : "var(--sys-fg-muted)",
              fontWeight: 600,
            }}>−15%</span>
          )}
        </span>
      );
    })}
  </div>
);

// ——— Announcement card ———
const Announcement = ({ severity = "info", title, body, action }) => {
  const palette = {
    danger:  { bg: "hsl(var(--red-100))",    border: "hsl(var(--red-300) / 0.5)",    fg: "hsl(var(--red-500))",    icon: "warning-octagon", iconWeight: "fill" },
    warning: { bg: "hsl(var(--yellow-100))", border: "hsl(var(--yellow-300) / 0.6)", fg: "hsl(var(--yellow-500))", icon: "warning",         iconWeight: "fill" },
    info:    { bg: "hsl(var(--pure-blue-100))", border: "hsl(var(--pure-blue-300) / 0.5)", fg: "hsl(var(--pure-blue-500))", icon: "info", iconWeight: "fill" },
  }[severity];
  return (
    <div style={{
      padding: 14, borderRadius: 10,
      background: palette.bg, border: `1px solid ${palette.border}`,
      display: "flex", gap: 10, alignItems: "flex-start",
    }}>
      <Icon name={palette.icon} weight={palette.iconWeight} size={18} style={{ color: palette.fg, marginTop: 1 }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontFamily: "var(--font-legible)", fontSize: 13, fontWeight: 600,
          color: "var(--sys-fg)", marginBottom: 2,
        }}>{title}</div>
        <div style={{ fontSize: 12.5, color: "var(--sys-fg-muted)", lineHeight: 1.4 }}>{body}</div>
        {action && (
          <button style={{
            marginTop: 8, padding: 0, background: "transparent", border: "none",
            color: palette.fg, fontFamily: "var(--font-legible)",
            fontSize: 12.5, fontWeight: 600, cursor: "pointer",
            display: "inline-flex", alignItems: "center", gap: 4,
          }}>{action} <Icon name="arrow-right" size={12} weight="bold" /></button>
        )}
      </div>
    </div>
  );
};

// Make available globally for other Babel scripts
Object.assign(window, {
  Icon, TierBadge, ProductMark, UsageMeter,
  WireButton, WireCard, KebabMenu, SectionLabel, PageHeading,
  BillingToggle, Announcement,
});
