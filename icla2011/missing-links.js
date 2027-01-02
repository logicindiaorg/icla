(function () {
  var missingFiles = Array.isArray(window.MISSING_FILES)
    ? window.MISSING_FILES
    : [];

  document.addEventListener("click", function (e) {
    var link = e.target.closest("a");
    if (!link) return;

    var href = link.getAttribute("href") || "";
    var isMarkedMissing = link.hasAttribute("data-missing");

    // 1. Intercept ICLA 2011-style "?missing=..." links without reloading the page
    var match = href.match(/[?&]missing=([^&#]+)/);
    if (match) {
      e.preventDefault();
      var missingName = decodeURIComponent(match[1].replace(/\+/g, " "));
      alert("Sorry " + missingName + " is not available at the moment");
      return;
    }

    // 2. Intercept explicit file paths (e.g. "poster.pdf", "transport.pdf") or data-missing
    var normalized = href
      .split(/[?#]/)[0]
      .replace(/^(\.\/|\.\.\/)+/, "");

    var isListedMissing =
      normalized !== "" && missingFiles.indexOf(normalized) !== -1;

    if (isMarkedMissing || isListedMissing) {
      e.preventDefault();
      var linkText =
        link.getAttribute("data-label") ||
        link.textContent.replace(/\s+/g, " ").trim() ||
        "this link";
      alert("Sorry " + linkText + " is not available at the moment");
    }
  });
})();
