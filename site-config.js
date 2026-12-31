/* AidinSpace site settings — edit these two lines to switch features on.
   goatcounter: your GoatCounter code (the "aidinspace" part of aidinspace.goatcounter.com)
   signupUrl:   link to your email signup form (Google Form, Buttondown, etc.) */
window.AIDIN_CONFIG = {
  goatcounter: "",
  signupUrl: ""
};

/* Loads visitor analytics once a GoatCounter code is set. Counts page views, referrers
   (?utm_source=instagram etc.) and events like "helpful" clicks. No cookies. */
(function(){
  var c = (window.AIDIN_CONFIG || {}).goatcounter;
  if (!c) return;
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.setAttribute("data-goatcounter", "https://" + c + ".goatcounter.com/count");
  document.head.appendChild(s);
})();

window.aidinTrack = function(name, title){
  try {
    if (window.goatcounter && window.goatcounter.count) {
      window.goatcounter.count({ path: name, title: title || name, event: true });
    }
  } catch(e) {}
};
