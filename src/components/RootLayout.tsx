import React, { type ReactNode } from "react";
import { NavbarMain } from "./NavbarMain";
import { Footer } from "./Footer";
import { ToastContainer } from "react-toastify";
import { ToastProvider } from "./ToastContext";
import { siteConfig } from "~/constants/client/site";

interface RootLayoutProps {
  children: ReactNode;
}

function RootLayout({ children }: RootLayoutProps) {
  return (
    <div
      data-theme="deskflow"
      className="flex min-h-screen flex-col bg-slate-50 text-slate-900 antialiased"
    >
      <ToastProvider>
        <NavbarMain />
        <main
          className={`flex flex-1 flex-col items-center ${siteConfig.colors.main}`}
        >
          {children}
        </main>
        <Footer />
      </ToastProvider>
      <ToastContainer position="bottom-right" theme="light" />
    </div>
  );
}

export default RootLayout;
