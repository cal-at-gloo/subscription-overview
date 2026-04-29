/* global React, ORG, POWERPACKS, ProductMark, TierBadge, UsageMeter, WireButton, WireCard, KebabMenu, SectionLabel, BillingToggle, Announcement, Icon, PowerpackProductGroup, AvailablePowerpack, groupActivePowerpacks, totalActivePowerpacks */

const { useState: useState2 } = React;

// ============================================================
// VARIATION 2 — EDITORIAL / SPACIOUS
// Single-column horizontal product cards (lots of room per card),
// summary as a hero strip, upsells inline as full-width nudges.
// ============================================================
const V2 = ({ showUpsells = true }) => {
  const [openKebab, setOpenKebab] = useState2(null);

  const HeroSummary = () => (
    <div style={{
      padding: "32px 0 24px",
      borderBottom: "1px solid var(--sys-border-subtle)",
      display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr auto", gap: 32, alignItems: "center",
    }}>
      <div>
        <div style={{ fontSize: 12, color: "var(--sys-fg-muted)", marginBottom: 10, fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: 1 }}>
          Current period · {ORG.renewal.split(",")[0].split(" ").slice(0, 2).join(" ")} – May 14
        </div>
        <div style={{
          fontFamily: "var(--font-sans)", fontWeight: 100,
          fontSize: 64, lineHeight: 1, letterSpacing: "-1px",
          display: "flex", alignItems: "baseline", gap: 6,
        }}>
          <span style={{ fontSize: 28, color: "var(--sys-fg-muted)", fontWeight: 300 }}>$</span>
          <span style={{ fontVariantNumeric: "tabular-nums" }}>{ORG.totalMonthly}</span>
          <span style={{ fontSize: 16, color: "var(--sys-fg-muted)", marginLeft: 10, fontFamily: "var(--font-legible)" }}>billed monthly</span>
        </div>
      </div>
      <div>
        <div style={{ fontSize: 11, color: "var(--sys-fg-muted)", textTransform: "uppercase", letterSpacing: 0.6, marginBottom: 6 }}>Renews</div>
        <div style={{ fontFamily: "var(--font-sans)", fontWeight: 300, fontSize: 22 }}>{ORG.renewal}</div>
        <div style={{ fontSize: 12, color: "var(--sys-fg-muted)", marginTop: 4 }}>16 days from today</div>
      </div>
      <div>
        <div style={{ fontSize: 11, color: "var(--sys-fg-muted)", textTransform: "uppercase", letterSpacing: 0.6, marginBottom: 6 }}>Products</div>
        <div style={{ fontFamily: "var(--font-sans)", fontWeight: 300, fontSize: 22 }}>4 active</div>
        <div style={{ fontSize: 12, color: "var(--sys-fg-muted)", marginTop: 4 }}>236 total seats</div>
      </div>
      <BillingToggle value="Monthly" />
    </div>
  );

  const HorizontalProductCard = ({ p }) => {
    const open = openKebab === p.name;
    return (
      <div style={{
        padding: "20px 4px",
        borderBottom: "1px solid var(--sys-border-subtle)",
        display: "grid",
        gridTemplateColumns: "44px 1.6fr 1fr 1fr 1.4fr auto",
        gap: 20, alignItems: "center",
        position: "relative",
      }}>
        <ProductMark product={p.name} size={44} />
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
            <div style={{ fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 17, letterSpacing: "-0.2px" }}>{p.name}</div>
            <TierBadge tier={p.tier} />
          </div>
          <div style={{ fontSize: 12.5, color: "var(--sys-fg-muted)" }}>{p.blurb}</div>
        </div>
        <div>
          <div style={{ fontSize: 10.5, color: "var(--sys-fg-muted)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 2 }}>Seats</div>
          <div style={{ fontFamily: "var(--font-sans)", fontWeight: 300, fontSize: 17 }}>
            {p.seatsUsed}<span style={{ color: "var(--sys-fg-muted)", fontSize: 12 }}> / {p.seatsTotal}</span>
          </div>
        </div>
        <div>
          <div style={{ fontSize: 10.5, color: "var(--sys-fg-muted)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 2 }}>Cost</div>
          <div style={{ fontFamily: "var(--font-sans)", fontWeight: 300, fontSize: 17, fontVariantNumeric: "tabular-nums" }}>
            ${p.cost}<span style={{ color: "var(--sys-fg-muted)", fontSize: 12 }}> /mo</span>
          </div>
        </div>
        <UsageMeter used={p.meter.used} total={p.meter.total} label={p.meter.label} unit={p.meter.unit} />
        <KebabMenu open={open} onToggle={() => setOpenKebab(open ? null : p.name)} />
      </div>
    );
  };

  const AddProductRow = () => (
    <button style={{
      width: "100%", padding: "20px 4px",
      borderTop: "1px dashed var(--sys-border)",
      borderBottom: "none", borderLeft: "none", borderRight: "none",
      background: "transparent",
      display: "flex", alignItems: "center", gap: 16,
      cursor: "pointer", textAlign: "left",
      fontFamily: "var(--font-legible)",
    }}>
      <div style={{
        width: 44, height: 44, borderRadius: 6,
        background: "var(--sys-surface-sunken)",
        display: "grid", placeItems: "center", color: "var(--sys-fg-muted)",
      }}><Icon name="plus" size={20} /></div>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 16, letterSpacing: "-0.2px" }}>Explore more products</div>
        <div style={{ fontSize: 12.5, color: "var(--sys-fg-muted)", marginTop: 2 }}>Giving, Events, Worship Tools and more</div>
      </div>
      <Icon name="arrow-right" size={16} style={{ color: "var(--sys-fg-muted)" }} />
    </button>
  );

  const InlineNudge = ({ icon, kicker, title, body, cta, tint }) => (
    <div style={{
      padding: "20px 24px",
      background: tint || "var(--sys-surface-sunken)",
      borderRadius: 12,
      display: "grid", gridTemplateColumns: "auto 1fr auto auto", gap: 16, alignItems: "center",
    }}>
      <div style={{
        width: 36, height: 36, borderRadius: 999,
        background: "var(--sys-surface-highlight)",
        display: "grid", placeItems: "center", color: "var(--sys-fg)",
      }}>
        <Icon name={icon} weight="fill" size={16} />
      </div>
      <div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, textTransform: "uppercase", letterSpacing: 1, color: "var(--sys-fg-muted)", marginBottom: 2 }}>{kicker}</div>
        <div style={{ fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 15.5, letterSpacing: "-0.2px" }}>{title}</div>
        <div style={{ fontSize: 12.5, color: "var(--sys-fg-muted)", marginTop: 2 }}>{body}</div>
      </div>
      <WireButton variant="primary" size="sm">{cta}</WireButton>
      <button style={{ background: "transparent", border: "none", color: "var(--sys-fg-muted)", cursor: "pointer", padding: 4 }}>
        <Icon name="x" size={14} />
      </button>
    </div>
  );

  // Right rail (slimmer / quieter)
  const RailBlock = ({ title, action, children }) => (
    <div style={{ borderTop: "1px solid var(--sys-border-subtle)", paddingTop: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 12 }}>
        <h3 style={{ fontFamily: "var(--font-sans)", fontWeight: 300, fontSize: 16, letterSpacing: "-0.2px", margin: 0 }}>{title}</h3>
        {action}
      </div>
      {children}
    </div>
  );

  const products = [...ORG.products];
  const insertIdx = 2; // place inline nudge between row 2 and row 3

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 48, alignItems: "start" }}>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <HeroSummary />

        <div style={{ marginTop: 28 }}>
          <SectionLabel action={<span style={{ fontSize: 12, color: "var(--sys-fg-muted)", fontFamily: "var(--font-mono)" }}>4 ACTIVE</span>}>
            Subscribed products
          </SectionLabel>
          <div>
            {products.slice(0, insertIdx).map(p => <HorizontalProductCard key={p.name} p={p} />)}
            {showUpsells && (
              <div style={{ padding: "16px 0" }}>
                <InlineNudge
                  icon="sparkle"
                  kicker="Bundle savings"
                  title="Save $876 / year by switching to annual billing"
                  body="All 4 of your products qualify. Cancel anytime, prorated refund."
                  cta="Switch to yearly"
                  tint="hsl(var(--sage-100))"
                />
              </div>
            )}
            {products.slice(insertIdx).map(p => <HorizontalProductCard key={p.name} p={p} />)}
            <AddProductRow />
          </div>
        </div>

        {/* POWERPACKS — editorial: full-width section with horizontal split */}
        <div style={{ marginTop: 40, paddingTop: 32, borderTop: "1px solid var(--sys-border-subtle)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 20 }}>
            <div>
              <h3 style={{ fontFamily: "var(--font-sans)", fontWeight: 300, fontSize: 26, letterSpacing: "-0.4px", margin: 0 }}>Powerpacks</h3>
              <p style={{ fontSize: 13, color: "var(--sys-fg-muted)", marginTop: 4, maxWidth: 480 }}>
                Stackable add-ons that extend a product's capabilities beyond your plan tier.
              </p>
            </div>
            <span style={{ fontSize: 12, color: "var(--sys-fg-muted)", fontFamily: "var(--font-mono)" }}>
              {POWERPACKS.active.length} ACTIVE · ${totalActivePowerpacks(POWERPACKS.active)}/MO
            </span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
            <div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, textTransform: "uppercase", letterSpacing: 0.8, color: "var(--sys-fg-muted)", marginBottom: 12, paddingBottom: 8, borderBottom: "1px solid var(--sys-border-subtle)" }}>Active by product</div>
              {Object.entries(groupActivePowerpacks(POWERPACKS.active)).map(([product, packs]) => (
                <PowerpackProductGroup key={product} product={product} packs={packs} />
              ))}
            </div>
            <div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, textTransform: "uppercase", letterSpacing: 0.8, color: "var(--sys-fg-muted)", marginBottom: 12, paddingBottom: 8, borderBottom: "1px solid var(--sys-border-subtle)" }}>Available to add</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {POWERPACKS.available.slice(0, 4).map(pp => <AvailablePowerpack key={pp.id} pp={pp} />)}
              </div>
              <button style={{
                marginTop: 12, width: "100%", padding: "10px",
                border: "1px dashed var(--sys-border)", background: "transparent",
                borderRadius: 8, color: "var(--sys-fg-muted)",
                fontFamily: "var(--font-legible)", fontSize: 12.5,
                cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
              }}><Icon name="grid-four" size={13} /> Browse all powerpacks</button>
            </div>
          </div>
        </div>

        {showUpsells && (
          <div style={{ marginTop: 24 }}>
            <InlineNudge
              icon="gift"
              kicker="Try for free"
              title="Giving by gloo — 30 days, no card"
              body="Online tithing & giving with built-in tax statements. Connects to People."
              cta="Start trial"
              tint="hsl(var(--pure-blue-100))"
            />
          </div>
        )}
      </div>

      {/* RIGHT RAIL — quieter, dividers instead of cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: 24, paddingTop: 32 }}>
        <RailBlock title="Announcements">
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <Announcement severity="danger" title="Payment failed" body="Card •••• 4242 declined for April invoice." action="Retry" />
            <Announcement severity="warning" title="Approaching seat limit" body="People is at 118 of 120 seats." action="Add seats" />
            <Announcement severity="info" title="Renewal in 16 days" body="Switch to yearly and save 15%." action="Switch" />
          </div>
        </RailBlock>

        <RailBlock title="Billing">
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 0", marginBottom: 10 }}>
            <div style={{
              width: 32, height: 22, borderRadius: 4,
              background: "linear-gradient(135deg, hsl(var(--ink-800)), hsl(var(--ink-600)))",
              display: "grid", placeItems: "center", color: "white",
              fontSize: 8, fontWeight: 700, fontFamily: "var(--font-sans)",
            }}>VISA</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500 }}>•••• {ORG.paymentMethod.last4}</div>
              <div style={{ fontSize: 11, color: "var(--sys-fg-muted)" }}>Exp {ORG.paymentMethod.exp}</div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <WireButton variant="ghost" size="xs" full icon="credit-card" style={{ justifyContent: "flex-start", border: "1px solid var(--sys-border-subtle)" }}>Update payment method</WireButton>
            <WireButton variant="ghost" size="xs" full icon="map-pin" style={{ justifyContent: "flex-start", border: "1px solid var(--sys-border-subtle)" }}>Update billing info</WireButton>
          </div>
        </RailBlock>

        <RailBlock title="Invoices" action={<a style={{ fontSize: 12, color: "var(--sys-fg-muted)" }}>View all</a>}>
          <div>
            {ORG.invoices.slice(0, 4).map((inv) => (
              <div key={inv.id} style={{
                display: "grid", gridTemplateColumns: "1fr auto auto", alignItems: "center", gap: 8,
                padding: "8px 0",
                fontSize: 12.5,
              }}>
                <div style={{ color: "var(--sys-fg)" }}>{inv.date}</div>
                <div style={{ fontVariantNumeric: "tabular-nums", color: "var(--sys-fg-muted)" }}>${inv.amount.toFixed(2)}</div>
                <Icon name="download-simple" size={13} style={{ color: "var(--sys-fg-muted)", cursor: "pointer" }} />
              </div>
            ))}
          </div>
        </RailBlock>
      </div>
    </div>
  );
};

window.V2 = V2;
