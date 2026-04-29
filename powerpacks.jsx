/* global React, POWERPACKS, ProductMark, WireButton, Icon */

const { useState: usePPState } = React;

// Active powerpack row — shows what it provides + qty stepper + remove
const PowerpackRow = ({ pp, compact = false }) => {
  const [qty, setQty] = usePPState(pp.qty);
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: compact ? "1fr auto auto" : "1.4fr 1fr auto auto",
      alignItems: "center", gap: 12,
      padding: compact ? "10px 0" : "12px 0",
      borderBottom: "1px dotted var(--sys-border)",
      fontSize: 13,
    }}>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontFamily: "var(--font-legible)", fontWeight: 500, fontSize: 13 }}>{pp.name}</div>
        <div style={{ fontSize: 11.5, color: "var(--sys-fg-muted)" }}>{pp.provides}</div>
      </div>
      {!compact && (
        <div style={{ fontVariantNumeric: "tabular-nums", fontSize: 12, color: "var(--sys-fg-muted)" }}>
          ${pp.unitCost} × {qty} = <span style={{ color: "var(--sys-fg)", fontWeight: 500 }}>${pp.unitCost * qty}/mo</span>
        </div>
      )}
      <div style={{
        display: "inline-flex", alignItems: "center",
        border: "1px solid var(--sys-border)", borderRadius: 999,
        background: "var(--sys-surface-highlight)",
        height: 26, overflow: "hidden",
      }}>
        <button
          onClick={() => setQty(Math.max(0, qty - 1))}
          style={{ width: 26, height: 26, border: "none", background: "transparent", cursor: "pointer", display: "grid", placeItems: "center", color: "var(--sys-fg-muted)" }}
          aria-label="Decrease"
        ><Icon name="minus" size={12} weight="bold" /></button>
        <div style={{ minWidth: 22, textAlign: "center", fontSize: 12, fontFamily: "var(--font-mono)", fontVariantNumeric: "tabular-nums" }}>{qty}</div>
        <button
          onClick={() => setQty(qty + 1)}
          style={{ width: 26, height: 26, border: "none", background: "transparent", cursor: "pointer", display: "grid", placeItems: "center", color: "var(--sys-fg-muted)" }}
          aria-label="Increase"
        ><Icon name="plus" size={12} weight="bold" /></button>
      </div>
      <button
        aria-label="Remove powerpack"
        style={{
          width: 26, height: 26, borderRadius: 999,
          border: "none", background: "transparent",
          color: "var(--sys-fg-muted)", cursor: "pointer",
          display: "grid", placeItems: "center",
        }}
      ><Icon name="trash" size={13} /></button>
    </div>
  );
};

// Product group header inside the active powerpacks list
const PowerpackProductGroup = ({ product, packs, compact }) => (
  <div style={{ marginBottom: 14 }}>
    <div style={{
      display: "flex", alignItems: "center", gap: 10,
      padding: "0 0 8px",
    }}>
      <ProductMark product={product} size={22} />
      <div style={{ fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 13, letterSpacing: "-0.1px" }}>{product}</div>
      <div style={{ fontSize: 11, color: "var(--sys-fg-muted)", fontFamily: "var(--font-mono)" }}>
        {packs.length} pack{packs.length !== 1 ? "s" : ""}
      </div>
    </div>
    <div>
      {packs.map(pp => <PowerpackRow key={pp.id} pp={pp} compact={compact} />)}
    </div>
  </div>
);

// Available powerpack tile
const AvailablePowerpack = ({ pp }) => (
  <div style={{
    border: "1px solid var(--sys-border-subtle)",
    borderRadius: 10,
    background: "var(--sys-surface-highlight)",
    padding: 14,
    display: "flex", flexDirection: "column", gap: 8,
  }}>
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <ProductMark product={pp.product} size={22} />
      <div style={{ fontSize: 11, color: "var(--sys-fg-muted)", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: 0.5 }}>{pp.product}</div>
    </div>
    <div>
      <div style={{ fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 14, letterSpacing: "-0.1px" }}>{pp.name}</div>
      <div style={{ fontSize: 12, color: "var(--sys-fg-muted)", marginTop: 2, lineHeight: 1.4 }}>{pp.provides}</div>
    </div>
    <div style={{
      display: "flex", justifyContent: "space-between", alignItems: "center",
      marginTop: 4, paddingTop: 8,
      borderTop: "1px solid var(--sys-border-subtle)",
    }}>
      <div style={{ fontFamily: "var(--font-sans)", fontWeight: 300, fontSize: 14, fontVariantNumeric: "tabular-nums" }}>
        ${pp.unitCost}<span style={{ fontSize: 11, color: "var(--sys-fg-muted)" }}> /mo</span>
      </div>
      <WireButton variant="secondary" size="xs" icon="plus">Add</WireButton>
    </div>
  </div>
);

// Group active powerpacks by product
const groupActive = (packs) => {
  const groups = {};
  for (const p of packs) {
    if (!groups[p.product]) groups[p.product] = [];
    groups[p.product].push(p);
  }
  return groups;
};

// Sum total $ across active packs
const totalActive = (packs) => packs.reduce((sum, p) => sum + p.unitCost * p.qty, 0);

window.PowerpackRow = PowerpackRow;
window.PowerpackProductGroup = PowerpackProductGroup;
window.AvailablePowerpack = AvailablePowerpack;
window.groupActivePowerpacks = groupActive;
window.totalActivePowerpacks = totalActive;
