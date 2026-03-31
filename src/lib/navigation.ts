export const publicMenuItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/register", label: "Register" },
  { href: "/login", label: "Login" },
];

export const dashboardMenuItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/transfer", label: "Transfer" },
  { href: "/transactions", label: "Transactions" },
  { href: "/profile", label: "Profile" },
  { href: "/loan", label: "Loan" },
  { href: "/contact", label: "Contact" },
];

export const defaultClientProfile = {
  fullName: "Ada Warren",
  email: "ada.warren@zenithpay-demo.com",
  phone: "+44 7700 123456",
  country: "United Kingdom",
  city: "London",
};

export const showcaseMetrics = [
  {
    label: "Current balance",
    value: "$128,540.00",
    note: "Main portfolio",
    tone: "success",
  },
  {
    label: "Available balance",
    value: "$94,210.00",
    note: "Ready to move",
    tone: "info",
  },
  {
    label: "Total withdrawals",
    value: "$18,460.00",
    note: "Last 30 days",
    tone: "danger",
  },
] as const;

export const dashboardOverviewCards = [
  {
    label: "Account number",
    value: "0049 3827 9045",
    note: "GBP current account",
    tone: "default",
  },
  {
    label: "Current balance",
    value: "$128,540.00",
    note: "Updated 2 min ago",
    tone: "success",
  },
  {
    label: "Available balance",
    value: "$94,210.00",
    note: "Transfers available",
    tone: "info",
  },
  {
    label: "Total deposits",
    value: "$246,880.00",
    note: "Quarter to date",
    tone: "success",
  },
  {
    label: "Total withdrawals",
    value: "$18,460.00",
    note: "Quarter to date",
    tone: "danger",
  },
] as const;

export const recentTransactions = [
  {
    date: "31 Mar 2026",
    description: "Salary credit",
    type: "Deposit",
    amount: "+$12,400.00",
    tone: "success",
  },
  {
    date: "29 Mar 2026",
    description: "Card settlement",
    type: "Withdrawal",
    amount: "-$1,280.00",
    tone: "danger",
  },
  {
    date: "27 Mar 2026",
    description: "Broker transfer",
    type: "Transfer",
    amount: "$5,000.00",
    tone: "info",
  },
  {
    date: "24 Mar 2026",
    description: "Savings allocation",
    type: "Deposit",
    amount: "+$4,800.00",
    tone: "success",
  },
  {
    date: "22 Mar 2026",
    description: "International cash withdrawal",
    type: "Withdrawal",
    amount: "-$640.00",
    tone: "danger",
  },
] as const;

export const highlightPanels = [
  {
    title: "Mobile-first control",
    body: "Balances, account status, and action routes stay stacked and readable on smaller screens first.",
  },
  {
    title: "Fast support access",
    body: "Floating support entry points keep help available without competing with account information.",
  },
  {
    title: "Clear movement tracking",
    body: "Deposits, available funds, and withdrawals use distinct color signals for faster scanning.",
  },
] as const;

export const supportChannels = [
  {
    title: "Relationship manager",
    detail: "A dedicated desk for onboarding, profile changes, and transfer support.",
  },
  {
    title: "Secure messaging",
    detail: "Use the floating chat shortcut to start a mock private support conversation.",
  },
  {
    title: "Response coverage",
    detail: "24/7 mock availability with visible contact channels and quick mobile actions.",
  },
] as const;

export const loanOptions = [
  {
    title: "Working capital",
    body: "Flexible access to short-term business liquidity with quick account review.",
  },
  {
    title: "Asset finance",
    body: "Structured lending support for equipment, logistics, and expansion planning.",
  },
  {
    title: "Private client credit",
    body: "Relationship-based borrowing with guided support from the client desk.",
  },
] as const;
