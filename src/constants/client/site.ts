export const ICON_SIZE_SM = 20; // in pixels

export const REFUND_TIME_LIMIT = 172_800_000; // 48 hours in milliseconds
export const REFUND_TIME_LIMIT_SHORTER = REFUND_TIME_LIMIT - 600_000; // minus 10 minutes buffer

export const siteConfig = {
  companyName: "DeskFlow",
  webpageTagline: "Modern coworking spaces, meeting rooms & focus pods on demand.",
  webUrl: "http://localhost:3000",
  webImg: "/static/images/conference-room.jpg",
  siteAuthor: "DeskFlow",
  siteDate: new Date().toISOString().split("T")[0] ?? "2026-01-01",
  imgUrls: {
    conferenceRoom: "/static/images/conference-room.jpg",
    businessPeople: "/static/images/business-people.jpg",
  },
  colors: {
    nav: "bg-slate-950/95 backdrop-blur border-b border-slate-800/80",
    navText: "text-slate-100",
    footer: "bg-slate-950 border-t border-slate-800/80",
    footerText: "text-slate-300",
    main: "bg-slate-50",
  },
  price: {
    subscriptions: {
      pro: "40",
      plusConference: "25",
      plusPhone: "25",
      basic: "10",
      flexPay: "0",
    },
  },
};
