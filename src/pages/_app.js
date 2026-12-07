import "@/styles/globals.css";
import "@/styles/style.css";
import Head from "next/head";
import Script from "next/script";
import { useRouter } from "next/router";
import { useEffect } from "react";

export default function App({ Component, pageProps }) {
  const router = useRouter();

  // Your main domain:
  const DOMAIN = "https://www.nexellbookwriting.com";

  useEffect(() => {
    const handleRouteChange = () => {
      if (typeof window.fbq === "function") {
        window.fbq("track", "PageView");
      }
    };

    router.events.on("routeChangeComplete", handleRouteChange);
    return () => router.events.off("routeChangeComplete", handleRouteChange);
  }, [router.events]);

  return (
    <>
      <Head>
        {/* Google Analytics */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-FT7E7HLVMN"
        ></Script>

        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-FT7E7HLVMN');
            `,
          }}
        />

        {/* google site verification */}
        <meta
          name="google-site-verification"
          content="acGFejhTP0AJaBBVqSp_S8v_-qHL14-j_X2rHpsPmUw"
        ></meta>

        {/* Google Tag Manager */}
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){
                w[l]=w[l]||[];
                w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});
                var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s), dl=l!='dataLayer'?'&l='+l:'';
                j.async=true;
                j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
                f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-K4LSN248');
            `,
          }}
        />

        {/* META PIXEL START: Facebook Pixel ID 2090940351824585. Loads after the page so it doesn't slow the first view on phones. */}
        <Script
          id="meta-pixel"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){
                n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                n.queue=[];t=b.createElement(e);t.async=!0;
                t.src=v;s=b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t,s)}(window, document,'script',
                'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '2090940351824585');
              fbq('track', 'PageView');
            `,
          }}
        />
        {/* META PIXEL END */}

        {/* Tawk.to live chat */}
        <Script
          id="tawk-live-chat"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
              (function(){
                var s1=document.createElement('script'), s0=document.getElementsByTagName('script')[0];
                s1.async=true;
                s1.src='https://embed.tawk.to/6a63888a0842cb1d4a3dce85/1juacqnda';
                s1.charset='UTF-8';
                s1.setAttribute('crossorigin','*');
                s0.parentNode.insertBefore(s1,s0);
              })();
            `,
          }}
        />

        {/* Global Open Graph Image */}
        <meta
          property="og:image"
          content="https://nexellbookwriting.com/_next/static/media/white.b7031d31.png"
        />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:type" content="image/png" />

        {/* Optional global OG meta */}
        <meta property="og:title" content="Nexell Book Writing" />
        <meta
          property="og:description"
          content="Professional Book Writing, Editing & Publishing Services."
        />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Nexell Book Writing" />

        <link
          rel="canonical"
          href={`${DOMAIN}${router.asPath === "/" ? "" : router.asPath}`}
        />

        {/* META PIXEL NOSCRIPT FALLBACK START */}
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=2090940351824585&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {/* META PIXEL NOSCRIPT FALLBACK END */}
      </Head>

      <Component {...pageProps} />
    </>
  );
}
