/**
 * UrbanNest — Voiceflow chat widget loader.
 * Edit projectID / versionID / urls here only.
 * Docs: https://developer.voiceflow.com/documentation/deploy/widget/embedding-the-chat-widget
 */
(function (d, t) {
  var v = d.createElement(t);
  var s = d.getElementsByTagName(t)[0];
  v.onload = function () {
    window.voiceflow.chat.load({
      verify: { projectID: "69e702e4e3e633c70d150f6b" },
      url: "https://general-runtime.voiceflow.com",
      versionID: "production",
      voice: {
        url: "https://runtime-api.voiceflow.com",
      },
    });
  };
  v.src = "https://cdn.voiceflow.com/widget-next/bundle.mjs";
  v.type = "text/javascript";
  s.parentNode.insertBefore(v, s);
})(document, "script");
