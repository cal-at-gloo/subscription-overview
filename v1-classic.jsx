/* global React, ORG, POWERPACKS, ProductMark, TierBadge, UsageMeter, WireButton, WireCard, KebabMenu, SectionLabel, PageHeading, BillingToggle, Announcement, Icon, PowerpackProductGroup, AvailablePowerpack, groupActivePowerpacks, totalActivePowerpacks */

const { useState } = React;

// ============================================================
// VARIATION 1 — CLASSIC BENTO
// 2-col vertical product cards, summary spans top, banner upsell mid-flow,
// right rail stacked. The "default" baseline.
// ============================================================
const V1 = ({ showUpsells = true }) => {
  const [openKebab, setOpenKebab] = useState("Communications"); // open by default

  const SummaryCard = () => (
    <WireCard padded={false} style={{ padding: 0, overflow: "hidden" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr", gap: 0 }}>
        <div style={{ padding: 24, borderRight: "1px solid var(--sys-border-subtle)" }}>
          <div style={{ fontSize: 12, color: "var(--sys-fg-muted)", marginBottom: 6, fontFamily: "var(--font-legible)" }}>Current billing period</div>
          <div style={{
            fontFamily: "var(--font-sans)", fontWeight: 300,
            fontSize: 44, lineHeight: 1, letterSpacing: "-0.5px",
            display: "flex", alignItems: "baseline", gap: 4,
          }}>
            <span style={{ fontSize: 22, color: "var(--sys-fg-muted)" }}>$</span>
            <span style={{ fontVariantNumeric: "tabular-nums" }}>{ORG.totalMonthly}</span>
            <span style={{ fontSize: 14, color: "var(--sys-fg-muted)", marginLeft: 6, fontFamily: "var(--font-legible)" }}>/ month</span>
          </div>
          <div style={{ marginTop: 14 }}><BillingToggle value="Monthly" /></div>
        </div>
        <div style={{ padding: 24, borderRight: "1px solid var(--sys-border-subtle)" }}>
          <div style={{ fontSize: 12, color: "var(--sys-fg-muted)", marginBottom: 6 }}>Next renewal</div>
          <div style={{ fontFamily: "var(--font-sans)", fontWeight: 300, fontSize: 22, letterSpacing: "-0.3px" }}>{ORG.renewal}</div>
          <div style={{ marginTop: 8, fontSize: 12, color: "var(--sys-fg-muted)", display: "flex", alignItems: "center", gap: 6 }}>
            <Icon name="calendar-blank" size={12} /> in 16 days
          </div>
        </div>
        <div style={{ padding: 24 }}>
          <div style={{ fontSize: 12, color: "var(--sys-fg-muted)", marginBottom: 6 }}>Active products</div>
          <div style={{ fontFamily: "var(--font-sans)", fontWeight: 300, fontSize: 22, letterSpacing: "-0.3px" }}>4 of 7</div>
          <div style={{ marginTop: 8, fontSize: 12, color: "var(--sys-fg-muted)" }}>
            <span style={{ color: "hsl(var(--green-500))", fontWeight: 600 }}>120 seats</span> across org
          </div>
        </div>
      </div>
    </WireCard>
  );

  const ProductCard = ({ p }) => {
    const open = openKebab === p.name;
    return (
      <WireCard style={{ position: "relative" }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, marginBottom: 14 }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center", minWidth: 0 }}>
            <ProductMark product={p.name} size={36} />
            <div style={{ minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 16, letterSpacing: "-0.2px" }}>{p.name}</div>
                <TierBadge tier={p.tier} />
              </div>
              <div style={{ fontSize: 12, color: "var(--sys-fg-muted)", marginTop: 2 }}>{p.blurb}</div>
            </div>
          </div>
          <KebabMenu open={open} onToggle={() => setOpenKebab(open ? null : p.name)} />
        </div>

        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "baseline",
          padding: "12px 0", borderTop: "1px solid var(--sys-border-subtle)", borderBottom: "1px solid var(--sys-border-subtle)",
          marginBottom: 14,
        }}>
          <div>
            <div style={{ fontSize: 11, color: "var(--sys-fg-muted)", textTransform: "uppercase", letterSpacing: 0.5 }}>Seats</div>
            <div style={{ fontFamily: "var(--font-sans)", fontSize: 18, fontWeight: 300, letterSpacing: "-0.2px", marginTop: 2 }}>
              {p.seatsUsed}<span style={{ color: "var(--sys-fg-muted)", fontSize: 13 }}> / {p.seatsTotal}</span>
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 11, color: "var(--sys-fg-muted)", textTransform: "uppercase", letterSpacing: 0.5 }}>Cost / mo</div>
            <div style={{ fontFamily: "var(--font-sans)", fontSize: 18, fontWeight: 300, letterSpacing: "-0.2px", marginTop: 2, fontVariantNumeric: "tabular-nums" }}>
              ${p.cost}
            </div>
          </div>
        </div>

        <UsageMeter used={p.meter.used} total={p.meter.total} label={p.meter.label} unit={p.meter.unit} />
      </WireCard>
    );
  };

  const AddProductTile = () => (
    <button style={{
      borderRadius: 12,
      border: "1.5px dashed var(--sys-border)",
      background: "transparent",
      padding: 20, minHeight: 220,
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", gap: 8,
      cursor: "pointer", color: "var(--sys-fg-muted)",
      fontFamily: "var(--font-legible)",
    }}>
      <div style={{
        width: 40, height: 40, borderRadius: 999,
        background: "var(--sys-surface-sunken)",
        display: "grid", placeItems: "center",
      }}>
        <Icon name="plus" size={20} />
      </div>
      <div style={{ fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 15, color: "var(--sys-fg)" }}>Add a product</div>
      <div style={{ fontSize: 12.5, textAlign: "center", maxWidth: 180 }}>Explore more products to extend your org</div>
    </button>
  );

  // Right rail
  const InvoiceHistory = () => (
    <WireCard>
      <SectionLabel action={<a style={{ fontSize: 12, color: "var(--sys-fg-muted)", textDecoration: "none" }}>View all</a>}>Invoice history</SectionLabel>
      <div style={{ display: "flex", flexDirection: "column" }}>
        {ORG.invoices.slice(0, 4).map((inv, i) => (
          <div key={inv.id} style={{
            display: "grid",
            gridTemplateColumns: "1fr auto auto",
            alignItems: "center", gap: 12,
            padding: "10px 0",
            borderTop: i === 0 ? "none" : "1px solid var(--sys-border-subtle)",
            fontSize: 13,
          }}>
            <div>
              <div style={{ fontFamily: "var(--font-legible)", fontWeight: 500 }}>{inv.date}</div>
              <div style={{ fontSize: 11, color: "var(--sys-fg-muted)", fontFamily: "var(--font-mono)" }}>{inv.id}</div>
            </div>
            <div style={{ fontVariantNumeric: "tabular-nums", color: "var(--sys-fg)" }}>${inv.amount.toFixed(2)}</div>
            <button style={{
              width: 28, height: 28, borderRadius: 999,
              border: "none", background: "transparent",
              color: "var(--sys-fg-muted)", cursor: "pointer",
              display: "grid", placeItems: "center",
            }}><Icon name="download-simple" size={14} /></button>
          </div>
        ))}
      </div>
    </WireCard>
  );

  const BillingInfo = () => (
    <WireCard>
      <SectionLabel>Billing information</SectionLabel>
      <div style={{
        display: "flex", alignItems: "center", gap: 12,
        padding: "12px 14px",
        background: "var(--sys-surface-sunken)",
        borderRadius: 8, marginBottom: 12,
      }}>
        <div style={{
          width: 36, height: 24, borderRadius: 4,
          background: "linear-gradient(135deg, hsl(var(--ink-800)), hsl(var(--ink-600)))",
          display: "grid", placeItems: "center", color: "white",
          fontFamily: "var(--font-sans)", fontSize: 9, fontWeight: 700, letterSpacing: 0.4,
        }}>VISA</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: "var(--font-legible)", fontSize: 13, fontWeight: 500 }}>•••• •••• •••• {ORG.paymentMethod.last4}</div>
          <div style={{ fontSize: 11, color: "var(--sys-fg-muted)" }}>Expires {ORG.paymentMethod.exp}</div>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <WireButton variant="secondary" size="sm" full icon="credit-card">Update payment method</WireButton>
        <WireButton variant="ghost" size="sm" full icon="map-pin">Update billing information</WireButton>
      </div>
    </WireCard>
  );

  const Announcements = () => (
    <WireCard>
      <SectionLabel>Announcements</SectionLabel>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <Announcement
          severity="danger"
          title="Payment failed for INV-2026-0418"
          body="Your card ending in 4242 was declined. Update your payment method to avoid service interruption."
          action="Retry payment"
        />
        <Announcement
          severity="warning"
          title="Approaching seat limit"
          body="People is at 118 of 120 seats. Add seats to keep onboarding new members."
          action="Add seats"
        />
        <Announcement
          severity="info"
          title="Annual renewal coming up"
          body="Your subscription renews May 14. Switch to yearly billing and save 15%."
          action="Switch to yearly"
        />
      </div>
    </WireCard>
  );

  // Upsells
  const InlineBundleBanner = () => (
    <div style={{
      borderRadius: 12,
      background: "linear-gradient(95deg, hsl(var(--sage-100)), hsl(var(--pure-blue-100)))",
      border: "1px solid hsl(var(--sage-300) / 0.4)",
      padding: "16px 20px",
      display: "flex", alignItems: "center", gap: 16,
    }}>
      <div style={{
        width: 36, height: 36, borderRadius: 10,
        background: "var(--sys-surface-highlight)",
        display: "grid", placeItems: "center", flex: "none",
      }}>
        <Icon name="sparkle" weight="fill" size={18} style={{ color: "hsl(var(--sage-500))" }} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 15, letterSpacing: "-0.2px" }}>
          Save 15% with annual billing
        </div>
        <div style={{ fontSize: 12.5, color: "var(--sys-fg-muted)", marginTop: 2 }}>
          Switch to yearly and you'd save <strong style={{ color: "var(--sys-fg)" }}>$876 / year</strong> across your current 4 products.
        </div>
      </div>
      <WireButton variant="primary" size="sm">Switch to yearly</WireButton>
      <button style={{ background: "transparent", border: "none", color: "var(--sys-fg-muted)", cursor: "pointer", padding: 4 }}>
        <Icon name="x" size={14} />
      </button>
    </div>
  );

  const TrialUpsell = () => (
    <WireCard style={{ borderStyle: "solid", borderColor: "var(--sys-border-subtle)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
        <ProductMark product="Content Studio" size={32} />
        <div style={{ flex: 1 }}>
          <div style={{
            fontFamily: "var(--font-mono)", fontSize: 10, textTransform: "uppercase",
            letterSpacing: 1, color: "var(--sys-fg-muted)", marginBottom: 2,
          }}>Try free for 30 days</div>
          <div style={{ fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 14 }}>Giving by gloo</div>
        </div>
      </div>
      <div style={{ fontSize: 12.5, color: "var(--sys-fg-muted)", lineHeight: 1.45, marginBottom: 12 }}>
        Online giving with built-in tax statements. No credit card required.
      </div>
      <WireButton variant="secondary" size="xs" iconRight="arrow-right">Start free trial</WireButton>
    </WireCard>
  );

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 24, alignItems: "start" }}>
      {/* MAIN */}
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <SummaryCard />

        <div>
          <SectionLabel action={
            <span style={{ fontSize: 12, color: "var(--sys-fg-muted)", fontFamily: "var(--font-mono)" }}>4 ACTIVE</span>
          }>Subscribed products</SectionLabel>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {ORG.products.map(p => <ProductCard key={p.name} p={p} />)}
            <AddProductTile />
          </div>
        </div>

        {/* POWERPACKS */}
        <div>
          <SectionLabel action={
            <span style={{ fontSize: 12, color: "var(--sys-fg-muted)", fontFamily: "var(--font-mono)" }}>
              {POWERPACKS.active.length} ACTIVE · ${totalActivePowerpacks(POWERPACKS.active)}/MO
            </span>
          }>Powerpacks</SectionLabel>
          <p style={{ fontSize: 13, color: "var(--sys-fg-muted)", marginTop: -4, marginBottom: 14, maxWidth: 560 }}>
            Add-ons that extend a product's capabilities beyond your plan tier.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 16, alignItems: "start" }}>
            <WireCard>
              <div style={{
                fontFamily: "var(--font-mono)", fontSize: 10.5,
                textTransform: "uppercase", letterSpacing: 0.8,
                color: "var(--sys-fg-muted)", marginBottom: 10,
              }}>Active by product</div>
              {Object.entries(groupActivePowerpacks(POWERPACKS.active)).map(([product, packs]) => (
                <PowerpackProductGroup key={product} product={product} packs={packs} />
              ))}
            </WireCard>
            <WireCard sunken style={{ background: "var(--sys-surface-sunken)" }}>
              <div style={{
                fontFamily: "var(--font-mono)", fontSize: 10.5,
                textTransform: "uppercase", letterSpacing: 0.8,
                color: "var(--sys-fg-muted)", marginBottom: 10,
              }}>Available to add</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {POWERPACKS.available.slice(0, 4).map(pp => <AvailablePowerpack key={pp.id} pp={pp} />)}
              </div>
              <button style={{
                marginTop: 10, width: "100%", padding: "10px 12px",
                border: "1px dashed var(--sys-border)", background: "transparent",
                borderRadius: 8, color: "var(--sys-fg-muted)",
                fontFamily: "var(--font-legible)", fontSize: 12.5,
                cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
              }}>
                <Icon name="grid-four" size={13} /> Browse all powerpacks
              </button>
            </WireCard>
          </div>
        </div>

        {showUpsells && <InlineBundleBanner />}
      </div>

      {/* RIGHT RAIL */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16, position: "sticky", top: 24 }}>
        <Announcements />
        <BillingInfo />
        <InvoiceHistory />
        {showUpsells && <TrialUpsell />}
      </div>
    </div>
  );
};

window.V1 = V1;
