/* global React, ProductMark, TierBadge, UsageMeter, WireButton, WireCard, KebabMenu, SectionLabel, PageHeading, BillingToggle, Announcement, Icon */

// Shared org data — mid-size church (~120 seats), 4 active products
const ORG = {
  name: "Cedar Ridge Church",
  totalMonthly: 487,
  totalYearly: 4970,
  renewal: "May 14, 2026",
  paymentMethod: { brand: "Visa", last4: "4242", exp: "08/27" },
  billingAddress: "1820 Cedar Ridge Way, Austin, TX 78704",
  invoices: [
    { id: "INV-2026-0418", date: "Apr 14, 2026", amount: 487.00, status: "Paid" },
    { id: "INV-2026-0317", date: "Mar 14, 2026", amount: 487.00, status: "Paid" },
    { id: "INV-2026-0214", date: "Feb 14, 2026", amount: 412.00, status: "Paid" },
    { id: "INV-2026-0117", date: "Jan 14, 2026", amount: 412.00, status: "Paid" },
    { id: "INV-2025-1216", date: "Dec 14, 2025", amount: 412.00, status: "Paid" },
  ],
  products: [
    {
      name: "Communications",
      tier: "Pro",
      seatsUsed: 24, seatsTotal: 30,
      cost: 189,
      meter: { used: 184_320, total: 250_000, label: "Messages sent", unit: "" },
      blurb: "Email, SMS & push for the whole org",
    },
    {
      name: "Ministry Chat",
      tier: "Plus",
      seatsUsed: 86, seatsTotal: 120,
      cost: 96,
      meter: { used: 1_240_000, total: 1_500_000, label: "AI tokens", unit: "" },
      blurb: "Pastoral AI assistant for staff",
    },
    {
      name: "People",
      tier: "Pro",
      seatsUsed: 118, seatsTotal: 120,
      cost: 142,
      meter: { used: 8_640, total: 10_000, label: "Member records", unit: "" },
      blurb: "Member directory & engagement",
    },
    {
      name: "Content Studio",
      tier: "Plus",
      seatsUsed: 8, seatsTotal: 15,
      cost: 60,
      meter: { used: 412, total: 500, label: "Generations", unit: "" },
      blurb: "Sermon prep & social content",
    },
  ],
};

// Powerpacks — add-ons that extend product capabilities
const POWERPACKS = {
  active: [
    { id: "comm-msg-10k",  product: "Communications", name: "Message Boost",     provides: "+10,000 messages",    qty: 2, unitCost: 25 },
    { id: "comm-sms-pack", product: "Communications", name: "SMS Pack",          provides: "+2,500 SMS",          qty: 1, unitCost: 40 },
    { id: "ms-tokens-1m",  product: "Ministry Chat",  name: "Token Pack",        provides: "+1M AI tokens",       qty: 1, unitCost: 30 },
    { id: "cs-gen-250",    product: "Content Studio", name: "Generation Pack",   provides: "+250 generations",    qty: 3, unitCost: 15 },
  ],
  available: [
    { id: "comm-priority", product: "Communications", name: "Priority Delivery",  provides: "Skip queue · faster send",     unitCost: 50 },
    { id: "ms-voice",      product: "Ministry Chat",  name: "Voice Mode",         provides: "Voice chat for staff",          unitCost: 35 },
    { id: "people-import", product: "People",         name: "Bulk Import",        provides: "Unlimited member imports",     unitCost: 20 },
    { id: "cs-brand-kit",  product: "Content Studio", name: "Brand Kit Pro",      provides: "Custom fonts & templates",     unitCost: 25 },
    { id: "people-segments", product: "People",       name: "Smart Segments",     provides: "AI-powered groups",             unitCost: 30 },
  ],
};

window.ORG = ORG;
window.POWERPACKS = POWERPACKS;
