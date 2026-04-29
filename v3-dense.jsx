/* global React, ORG, POWERPACKS, ProductMark, TierBadge, UsageMeter, WireButton, WireCard, KebabMenu, SectionLabel, BillingToggle, Announcement, Icon, PowerpackRow, AvailablePowerpack, groupActivePowerpacks, totalActivePowerpacks */

const { useState: useState3 } = React;

// ============================================================
// VARIATION 3 — DENSE / DASHBOARD
// Compact KPI summary row, tight 2-col product cards with inline meters,
// upsell as a tile inside the product grid + slim banner.
// ============================================================
const V3 = ({ showUpsells = true }) => {
  const [openKebab, setOpenKebab] = useState3(null);

  const KPIBar = () => {
    const items = [
      { label: "This period", value: `$${ORG.totalMonthly}`, sub: "billed monthly", emphasis: true },
      { label: "Renewal", value: ORG.renewal, sub: "in 16 days" },
      { label: "Products", value: "4", sub: "of 7 available" },
      { label: "Seats", value: "236", sub: "across org" },
      { label: "Last invoice", value: "$487.00", sub: "Apr 14 · paid" },
    ];
    return (
      <div style={{
        border: "1px solid var(--sys-border-subtle)",
        borderRadius: 12,
        background: "var(--sys-surface-highlight)",
        padding: 4,
        display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr 1fr auto",
        alignItems: "stretch",
      }}>
        {items.map((item, i) => (
          <div key={item.label} style={{
            padding: "16px 18px",
            borderRight: i < items.length - 1 ? "1px solid var(--sys-border-subtle)" : "none",
            display: "flex", flexDirection: "column", justifyContent: "center",
          }}>
            <div style={{ fontSize: 10.5, color: "var(--sys-fg-muted)", textTransform: "uppercase", letterSpacing: 0.6, marginBottom: 6 }}>{item.label}</div>
            <div style={{
              fontFamily: "var(--font-sans)", fontWeight: 300,
              fontSize: item.emphasis ? 26 : 18, letterSpacing: "-0.3px",
              fontVariantNumeric: "tabular-nums",
            }}>{item.value}</div>
            <div style={{ fontSize: 11, color: "var(--sys-fg-muted)", marginTop: 2 }}>{item.sub}</div>
          </div>
        ))}
        <div style={{ padding: "16px 18px", display: "flex", alignItems: "center" }}>
          <BillingToggle value="Monthly" />
        </div>
      </div>
    );
  };

  const CompactCard = ({ p }) => {
    const open = openKebab === p.name;
    return (
      <div style={{
        border: "1px solid var(--sys-border-subtle)",
        borderRadius: 10,
        background: "var(--sys-surface-highlight)",
        padding: 16,
        position: "relative",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, marginBottom: 12 }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center", minWidth: 0 }}>
            <ProductMark product={p.name} size={28} />
            <div style={{ minWidth: 0 }}>
              <div style={{ fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 14, letterSpacing: "-0.1px" }}>{p.name}</div>
              <TierBadge tier={p.tier} />
            </div>
          </div>
          <KebabMenu open={open} onToggle={() => setOpenKebab(open ? null : p.name)} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", marginBottom: 12, fontSize: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px dotted var(--sys-border)" }}>
            <span style={{ color: "var(--sys-fg-muted)" }}>Seats</span>
            <span style={{ fontFamily: "var(--font-mono)", fontVariantNumeric: "tabular-nums" }}>{p.seatsUsed}/{p.seatsTotal}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px dotted var(--sys-border)" }}>
            <span style={{ color: "var(--sys-fg-muted)" }}>Cost</span>
            <span style={{ fontFamily: "var(--font-mono)", fontVariantNumeric: "tabular-nums" }}>${p.cost}/mo</span>
          </div>
        </div>

        <UsageMeter used={p.meter.used} total={p.meter.total} label={p.meter.label} unit={p.meter.unit} />
      </div>
    );
  };

  const AddTile = () => (
    <button style={{
      borderRadius: 10,
      border: "1.5px dashed var(--sys-border)",
      background: "transparent",
      padding: 16, minHeight: 168,
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", gap: 6,
      cursor: "pointer", color: "var(--sys-fg-muted)",
    }}>
      <Icon name="plus-circle" size={24} weight="regular" />
      <div style={{ fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 13, color: "var(--sys-fg)" }}>Add product</div>
      <div style={{ fontSize: 11, textAlign: "center" }}>Explore more</div>
    </button>
  );

  const UpsellTile = ({ kicker, title, body, cta, tint, icon }) => (
    <div style={{
      borderRadius: 10,
      background: tint,
      padding: 16, minHeight: 168,
      display: "flex", flexDirection: "column",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
        <div style={{
          width: 24, height: 24, borderRadius: 6,
          background: "var(--sys-surface-highlight)",
          display: "grid", placeItems: "center",
        }}>
          <Icon name={icon} weight="fill" size={12} />
        </div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 9.5, textTransform: "uppercase", letterSpacing: 0.8, color: "var(--sys-fg-muted)" }}>{kicker}</div>
      </div>
      <div style={{ fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 14, letterSpacing: "-0.2px", marginBottom: 6 }}>{title}</div>
      <div style={{ fontSize: 11.5, color: "var(--sys-fg-muted)", lineHeight: 1.4, marginBottom: "auto" }}>{body}</div>
      <WireButton variant="primary" size="xs" style={{ marginTop: 10, alignSelf: "flex-start" }}>{cta}</WireButton>
    </div>
  );

  const SlimBanner = () => (
    <div style={{
      borderRadius: 10,
      border: "1px solid var(--sys-border-subtle)",
      background: "var(--sys-surface-highlight)",
      padding: "12px 16px",
      display: "flex", alignItems: "center", gap: 12,
      fontSize: 13,
    }}>
      <Icon name="trend-down" size={16} style={{ color: "hsl(var(--green-500))" }} />
      <div style={{ flex: 1 }}>
        <strong style={{ fontWeight: 600 }}>Annual billing saves $876/yr</strong>
        <span style={{ color: "var(--sys-fg-muted)", marginLeft: 6 }}>across your 4 active products</span>
      </div>
      <WireButton variant="secondary" size="xs">Switch to yearly</WireButton>
      <button style={{ background: "transparent", border: "none", color: "var(--sys-fg-muted)", cursor: "pointer", padding: 4 }}>
        <Icon name="x" size={12} />
      </button>
    </div>
  );

  // RIGHT RAIL — denser stacked cards
  const RailCard = ({ title, action, children, padded = true }) => (
    <div style={{
      border: "1px solid var(--sys-border-subtle)",
      borderRadius: 10,
      background: "var(--sys-surface-highlight)",
      padding: padded ? 16 : 0,
    }}>
      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: padded ? "0 0 12px" : "12px 16px",
        borderBottom: padded ? "none" : "1px solid var(--sys-border-subtle)",
        marginBottom: padded ? 4 : 0,
      }}>
        <div style={{ fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 13, letterSpacing: "-0.1px" }}>{title}</div>
        {action}
      </div>
      <div style={{ padding: padded ? 0 : 16 }}>{children}</div>
    </div>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <KPIBar />

      {showUpsells && <SlimBanner />}

      <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 20, alignItems: "start" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div>
            <SectionLabel action={<span style={{ fontSize: 11.5, color: "var(--sys-fg-muted)", fontFamily: "var(--font-mono)" }}>4 ACTIVE</span>}>
              Subscribed products
            </SectionLabel>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
              {ORG.products.map(p => <CompactCard key={p.name} p={p} />)}
              {showUpsells ? (
                <UpsellTile
                  icon="gift"
                  kicker="Free trial"
                  title="Try Giving by gloo"
                  body="Online tithing with tax statements, free for 30 days."
                  cta="Start trial"
                  tint="hsl(var(--pure-blue-100))"
                />
              ) : <AddTile />}
              {showUpsells && <AddTile />}
            </div>
          </div>

          {/* POWERPACKS — dense: tabular, two split panes */}
          <div>
            <SectionLabel action={
              <span style={{ fontSize: 11.5, color: "var(--sys-fg-muted)", fontFamily: "var(--font-mono)" }}>
                {POWERPACKS.active.length} ACTIVE · ${totalActivePowerpacks(POWERPACKS.active)}/MO
              </span>
            }>Powerpacks</SectionLabel>
            <div style={{
              border: "1px solid var(--sys-border-subtle)",
              borderRadius: 10,
              background: "var(--sys-surface-highlight)",
              overflow: "hidden",
              display: "grid",
              gridTemplateColumns: "1.2fr 1fr",
            }}>
              {/* Active */}
              <div style={{ padding: 16, borderRight: "1px solid var(--sys-border-subtle)" }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, textTransform: "uppercase", letterSpacing: 0.8, color: "var(--sys-fg-muted)", marginBottom: 10 }}>Active</div>
                {Object.entries(groupActivePowerpacks(POWERPACKS.active)).map(([product, packs], gi) => (
                  <div key={product} style={{ marginTop: gi === 0 ? 0 : 12 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "0 0 6px" }}>
                      <ProductMark product={product} size={18} />
                      <div style={{ fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 12.5 }}>{product}</div>
                    </div>
                    {packs.map(pp => <PowerpackRow key={pp.id} pp={pp} compact />)}
                  </div>
                ))}
              </div>
              {/* Available */}
              <div style={{ padding: 16, background: "var(--sys-surface-sunken)" }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, textTransform: "uppercase", letterSpacing: 0.8, color: "var(--sys-fg-muted)", marginBottom: 10 }}>Available</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {POWERPACKS.available.slice(0, 4).map(pp => <AvailablePowerpack key={pp.id} pp={pp} />)}
                </div>
                <button style={{
                  marginTop: 10, width: "100%", padding: "8px",
                  border: "1px dashed var(--sys-border)", background: "transparent",
                  borderRadius: 6, color: "var(--sys-fg-muted)",
                  fontSize: 12, cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
                  fontFamily: "var(--font-legible)",
                }}><Icon name="grid-four" size={12} /> Browse all</button>
              </div>
            </div>
          </div>
        </div>

        {/* RAIL */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <RailCard title="Announcements">
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <Announcement severity="danger" title="Payment failed" body="Card •••• 4242 declined." action="Retry" />
              <Announcement severity="warning" title="Seat limit close" body="People at 118/120 seats." action="Add seats" />
              <Announcement severity="info" title="Renews in 16 days" body="Switch to yearly, save 15%." action="Switch" />
            </div>
          </RailCard>

          <RailCard title="Billing">
            <div style={{
              display: "flex", alignItems: "center", gap: 10,
              padding: "10px", background: "var(--sys-surface-sunken)",
              borderRadius: 6, marginBottom: 10,
            }}>
              <div style={{
                width: 28, height: 20, borderRadius: 3,
                background: "linear-gradient(135deg, hsl(var(--ink-800)), hsl(var(--ink-600)))",
                color: "white", fontSize: 7, fontWeight: 700,
                display: "grid", placeItems: "center",
              }}>VISA</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 500 }}>•••• {ORG.paymentMethod.last4}</div>
                <div style={{ fontSize: 10.5, color: "var(--sys-fg-muted)" }}>Exp {ORG.paymentMethod.exp}</div>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <WireButton variant="secondary" size="xs" full icon="credit-card">Update payment</WireButton>
              <WireButton variant="ghost" size="xs" full icon="map-pin">Update billing info</WireButton>
            </div>
          </RailCard>

          <RailCard title="Invoices" action={<a style={{ fontSize: 11.5, color: "var(--sys-fg-muted)" }}>View all</a>}>
            {ORG.invoices.slice(0, 4).map((inv, i) => (
              <div key={inv.id} style={{
                display: "grid", gridTemplateColumns: "1fr auto auto",
                alignItems: "center", gap: 8,
                padding: "7px 0",
                borderTop: i === 0 ? "none" : "1px solid var(--sys-border-subtle)",
                fontSize: 12,
              }}>
                <div>
                  <div>{inv.date}</div>
                  <div style={{ fontSize: 10, color: "var(--sys-fg-muted)", fontFamily: "var(--font-mono)" }}>{inv.id}</div>
                </div>
                <div style={{ fontVariantNumeric: "tabular-nums" }}>${inv.amount.toFixed(2)}</div>
                <Icon name="download-simple" size={12} style={{ color: "var(--sys-fg-muted)", cursor: "pointer" }} />
              </div>
            ))}
          </RailCard>
        </div>
      </div>
    </div>
  );
};

window.V3 = V3;
