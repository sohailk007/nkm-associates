import type { IconName } from "@/components/Icon";

export const audiences: { title: string; text: string; icon: IconName }[] = [
  { title: "Start ups and sole traders", text: "Registration, the right structure and simple bookkeeping from day one.", icon: "star" },
  { title: "Limited companies", text: "Year end accounts, Corporation Tax, payroll and director tax planning.", icon: "building" },
  { title: "Contractors and trades", text: "CIS returns, subcontractor verification and expenses kept in order.", icon: "home" },
  { title: "Individuals and landlords", text: "Self Assessment, rental income and capital gains handled with care.", icon: "user" },
];

export const services: { title: string; short: string; long: string; includes: string[]; icon: IconName }[] = [
  { title: "Accounts and bookkeeping", icon: "document",
    short: "Tidy records, management reports and statutory year end accounts filed on time.",
    long: "Accurate records all year, so year end is a formality and you can see how the business is doing.",
    includes: ["Monthly or quarterly bookkeeping", "Statutory year end accounts", "Management reports you can read"] },
  { title: "Self Assessment", icon: "user",
    short: "Personal tax returns for directors, sole traders, landlords and higher earners.",
    long: "Personal tax returns prepared and filed for you, with every allowance and relief considered.",
    includes: ["Directors, sole traders and landlords", "Capital gains and dividend income", "Payment on account planning"] },
  { title: "Corporation Tax", icon: "building",
    short: "Computations, CT600 returns and planning so you claim what you are entitled to.",
    long: "Computations and returns for limited companies, with planning before the year closes.",
    includes: ["CT600 preparation and filing", "Capital allowances review", "Dividend and salary planning"] },
  { title: "VAT returns", icon: "percent",
    short: "Registration, scheme advice and Making Tax Digital compliant submissions.",
    long: "From deciding when to register to filing each return through compatible software.",
    includes: ["VAT registration and scheme advice", "Making Tax Digital submissions", "Help with HMRC queries"] },
  { title: "Payroll and CIS", icon: "cash",
    short: "Payslips, RTI filings, pensions auto enrolment and monthly CIS returns.",
    long: "Staff and subcontractors paid correctly and on time, with every filing taken care of.",
    includes: ["Payslips and RTI submissions", "Pension auto enrolment", "Monthly CIS returns and verification"] },
  { title: "Company formation", icon: "plus",
    short: "Incorporation, registered office, confirmation statements and company secretarial.",
    long: "Start on the right footing with the correct structure and registrations in place.",
    includes: ["Incorporation at Companies House", "HMRC registrations", "Confirmation statements"] },
  { title: "Business advisory", icon: "chart",
    short: "Cash flow forecasts, budgets and practical advice for growth decisions.",
    long: "A sounding board for the decisions that shape your next year.",
    includes: ["Cash flow forecasts and budgets", "Business plans for lenders", "Regular review meetings"] },
  { title: "Cloud accounting setup", icon: "cloud",
    short: "Migration, training and support on the leading cloud bookkeeping platforms.",
    long: "Move from spreadsheets and paper to software that saves you hours each month.",
    includes: ["Software selection and migration", "Bank feeds and receipt capture", "Training for you and your team"] },
];

export const steps = [
  { n: "01", title: "Listen", text: "A free consultation to understand your business, goals and current records." },
  { n: "02", title: "Plan", text: "A fixed fee proposal and a calendar of every filing date that applies to you." },
  { n: "03", title: "Deliver", text: "We prepare, review with you and file, with reminders well ahead of each deadline." },
  { n: "04", title: "Advise", text: "Regular check ins to cut tax legally, improve cash flow and plan ahead." },
];

export const keyDates = [
  { date: "31 January", title: "Self Assessment", text: "Online return due, with any balance and the first payment on account." },
  { date: "31 July", title: "Payment on account", text: "Second Self Assessment payment on account for the tax year." },
  { date: "9 months", title: "Company accounts", text: "Private companies file at Companies House within 9 months of the year end." },
  { date: "9 months + 1 day", title: "Corporation Tax", text: "Payment due after the accounting period ends. The return follows at 12 months." },
];

export const faqs = [
  { q: "How much do your services cost?", a: "We agree a fixed fee before any work starts, based on the size of your business and the services you need. You can pay monthly, and there are no hidden extras." },
  { q: "Is it difficult to switch accountants?", a: "No. Once you sign our engagement letter we contact your previous accountant, collect your records and handle the handover for you." },
  { q: "Do I need to visit your office?", a: "Only if you want to. Most clients work with us by phone, email and video call, and share documents securely online." },
  { q: "Which accounting software do you support?", a: "We work with the main cloud bookkeeping platforms and can help you choose, set up and learn the one that suits your business." },
  { q: "Can you help if I have missed a deadline?", a: "Yes. Contact us as soon as you can. We will bring your filings up to date and, where there are grounds, help you appeal penalties." },
];

// Replace each price with your real monthly fee in pounds.
export const packages = [
  { name: "Sole trader", price: "£[YOUR PRICE]", featured: false,
    includes: ["Bookkeeping review", "Self Assessment return", "Deadline reminders"] },
  { name: "Limited company", price: "£[YOUR PRICE]", featured: true,
    includes: ["Year end accounts and Corporation Tax", "Director Self Assessment", "Confirmation statement", "Quarterly review call"] },
  { name: "Growing business", price: "£[YOUR PRICE]", featured: false,
    includes: ["Everything in Limited company", "VAT returns and payroll", "Monthly management accounts"] },
];

export const values: { title: string; text: string; icon: IconName }[] = [
  { title: "On time, every time", text: "We track every deadline and remind you well in advance.", icon: "clock" },
  { title: "Plain English", text: "Clear explanations, so you understand what you are signing.", icon: "chat" },
  { title: "Fixed fees", text: "Agreed before we start, so there are no surprise invoices.", icon: "cash" },
  { title: "Confidential", text: "Your records are stored securely and shared with no one.", icon: "shield" },
];

// Replace with your real team. Add a photo path under /public/images if you have one.
export const team = [
  { name: "[TEAM MEMBER NAME]", role: "[ROLE AND QUALIFICATION]" },
  { name: "[TEAM MEMBER NAME]", role: "[ROLE AND QUALIFICATION]" },
  { name: "[TEAM MEMBER NAME]", role: "[ROLE AND QUALIFICATION]" },
];

export const enquiryServices = [
  "Accounts and bookkeeping", "Self Assessment", "Corporation Tax", "VAT returns",
  "Payroll and CIS", "Company formation", "Something else",
];
