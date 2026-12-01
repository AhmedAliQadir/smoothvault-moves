/*
  Smooth Vault Moves — website settings
  ------------------------------------
  Edit the values between the quotes, save, then redeploy the site.
  Leave a value as "" if you don't have it yet — the site hides anything that's empty.
  Everything in this file is public (anyone can read it in their browser).
  NEVER put API keys, passwords or tokens here.
*/
window.SVM_CONFIG = {
  // Company details. UK law requires a limited company's website to show these.
  companyNumber: "",        // from Companies House, e.g. "SC812345" or "16012345"
  registeredIn: "",         // "Scotland" or "England and Wales"
  registeredOffice: "",     // registered office address (an accountant or virtual-office address is fine)

  // Review links. Paste these once the profiles exist; the /review/ page, the home page
  // review buttons and the footer switch over automatically.
  googleReviewUrl: "",      // Google Business Profile -> "Ask for reviews" -> copy link (https://g.page/r/...)
  trustpilotUrl: "",        // Trustpilot Business -> Get reviews -> your review link

  // Trustpilot TrustBox widget on the home page. Copy the values from the embed code that
  // Trustpilot Business gives you (Integrations -> TrustBox). These IDs are public by design.
  trustpilotWidget: {
    templateId: "",         // data-template-id
    businessunitId: "",     // data-businessunit-id
    height: "52px",         // data-style-height
    token: "",              // data-token (only some TrustBoxes have one)
    theme: "light"
  },

  // Optional: emails you a copy of every quote request (free key from web3forms.com).
  // Web3Forms access keys are designed to be public; they only allow sending to your inbox.
  web3formsKey: "",

  // Optional: Google Analytics 4 measurement ID ("G-XXXXXXXXXX"). When set, visitors are asked
  // for consent and GA only loads if they accept. Update the privacy notice before switching on.
  ga4MeasurementId: "",

  // Optional: cookieless visitor stats (Cloudflare Web Analytics site token).
  cfAnalyticsToken: "",

  // 3D hero animation on phones (React build only; not used by the live home page).
  mobile3D: false
};
