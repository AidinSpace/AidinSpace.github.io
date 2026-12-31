/* AidinSpace site settings — edit these lines to switch features on.
   gaMeasurementId: your Google Analytics 4 Measurement ID (looks like "G-ABC123XYZ9")
   signupUrl:       link to your email signup form (Google Form, Buttondown, etc.) */
window.AIDIN_CONFIG = {
  gaMeasurementId: "",
  signupUrl: ""
};

/* Loads Google Analytics 4 once a Measurement ID is set. It counts page views, visitor sources
   (?utm_source=instagram etc.), countries and devices, plus events such as "helpful" clicks. */
(function(){
  var id = (window.AIDIN_CONFIG || {}).gaMeasurementId;
  if (!id) return;
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){ window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", id);
})();

/* Sends a named event to Google Analytics.
   "helpful-3-2" becomes "helpful_4_3" (Phase 4, Step 3), which is how it appears in your Events report. */
window.aidinTrack = function(name, title){
  try {
    if (!window.gtag) return;
    var ev = String(name)
      .replace(/(\d+)-(\d+)$/, function(m, a, b){ return (+a + 1) + "_" + (+b + 1); })
      .replace(/[^A-Za-z0-9_]/g, "_")
      .slice(0, 40);
    window.gtag("event", ev, { step_name: String(title || name).slice(0, 100) });
  } catch(e) {}
};
