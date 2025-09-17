import { Html, Head, Main, NextScript } from 'next/document';
  
  export default function Document() {
    return (
      <Html lang="en">
        <Head>
          <meta name="description" content="Manage your startup's cash flow like a pro with Streamline Your Freemium Business with GDPR-Compliant SaaS Platform. Real-time tracking, predictive analytics, and actionable insights." />
          <meta name="keywords" content="cash flow, startup finance, financial management, business analytics" />
          <meta property="og:title" content="Streamline Your Freemium Business with GDPR-Compliant SaaS Platform - Startup Financial Management" />
          <meta property="og:description" content="Don't let poor cash management be the downfall of your startup. Track, predict, and optimize your cash flow." />
          <meta property="og:type" content="website" />
          <meta name="twitter:card" content="summary_large_image" />
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
          <link rel="icon" href="/favicon.ico" />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }