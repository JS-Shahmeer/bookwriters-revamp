import React from "react";
import Head from "next/head";
import { QuotePopupProvider } from "./QuotePopup";
import Preloader from "./Preloader";
import CursorBall from "./CursorBall";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";

const ROBOTS = "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1";

export default function SiteLayout({ title, description, children }) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="robots" content={ROBOTS} />
      </Head>

      <QuotePopupProvider>
        <Preloader />
        <CursorBall />
        <SiteHeader />
        <main className="overflow-x-clip bg-cream/40">{children}</main>
        <SiteFooter />
      </QuotePopupProvider>
    </>
  );
}
