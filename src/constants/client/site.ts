export const ICON_SIZE_SM = 20; // in pixels

export const REFUND_TIME_LIMIT = 172_800_000; // 48 hours in milliseconds
export const REFUND_TIME_LIMIT_SHORTER = REFUND_TIME_LIMIT - 600_000; // minus 10 minutes buffer

export const siteConfig = {
  companyName: "DeskFlow",
  webpageTagline: "Quiet architectural workspaces, private booths, and meeting rooms on demand.",
  webUrl: "http://localhost:3000",
  webImg: "/static/images/conference-room.jpg",
  siteAuthor: "DeskFlow",
  siteDate: new Date().toISOString().split("T")[0] ?? "2026-01-01",
  imgUrls: {
    conferenceRoom: "/static/images/conference-room.jpg",
    businessPeople: "/static/images/business-people.jpg",
  },
  colors: {
    nav: "bg-paper/95 backdrop-blur-md border-b border-hairline",
    navText: "text-ink",
    footer: "bg-ink text-paper",
    footerText: "text-paper/80",
    main: "bg-paper",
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
