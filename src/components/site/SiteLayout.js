import React from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import { pageSchema } from "@/lib/seo";
import { keywordsFor } from "@/lib/seoKeywords";
import JsonLd from "./JsonLd";
import { QuotePopupProvider } from "./QuotePopup";
import Preloader from "./Preloader";
import CursorBall from "./CursorBall";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";

const ROBOTS = "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1";

export default function SiteLayout({ title, description, children }) {
  const { pathname } = useRouter();
  const keywords = keywordsFor(pathname);

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        {keywords && <meta name="keywords" content={keywords} />}
        <meta name="robots" content={ROBOTS} />
        {/* Same keys as the site-wide defaults in _app.js, so these replace them. */}
        <meta key="og:title" property="og:title" content={title} />
        <meta key="og:description" property="og:description" content={description} />
        <meta key="twitter:title" name="twitter:title" content={title} />
        <meta key="twitter:description" name="twitter:description" content={description} />
      </Head>
      <JsonLd data={pageSchema(pathname, description)} />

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
