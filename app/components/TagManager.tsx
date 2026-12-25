import Script from "next/script";

const id = "GTM-T7GLDTT5";
const host = "portfolio.norsyarifah.my";

const loader = `if (location.hostname === "${host}") {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://www.googletagmanager.com/gtm.js?id=${id}";
  document.head.appendChild(tag);
}`;

export default function TagManager() {
  return (
    <>
      <noscript>
        <iframe src={`https://www.googletagmanager.com/ns.html?id=${id}`} title="Google Tag Manager" height="0" width="0" style={{ display: "none", visibility: "hidden" }} />
      </noscript>
      <Script id="tag-manager" strategy="afterInteractive">
        {loader}
      </Script>
    </>
  );
}
