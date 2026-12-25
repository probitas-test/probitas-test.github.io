/**
 * Google Tag Manager, in production builds only
 */

// Shared by the lambdalisue.com sites; Google Analytics tells them apart by hostname.
const GTM_CONTAINER = "GTM-5K4BML99";

/** The tag itself, for the top of `<head>` */
export function Analytics() {
  if (!import.meta.env.PROD) return null;
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_CONTAINER}');`,
      }}
    />
  );
}

/** The fallback for browsers without JavaScript, for the top of `<body>` */
export function AnalyticsNoScript() {
  if (!import.meta.env.PROD) return null;
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_CONTAINER}`}
        height="0"
        width="0"
        style="display:none;visibility:hidden"
      />
    </noscript>
  );
}
