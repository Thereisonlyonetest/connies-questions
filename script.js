(function () {
  var PLACEHOLDER_TOKENS = {
    TALLY_FORM_ID: true,
    SHEET_CSV_URL: true,
    BUTTONDOWN_USERNAME: true,
    AFFILIATE_MEROSS_URL: true
  };

  function config() {
    return window.CONNIE_CONFIG || {};
  }

  function isConfigured(value) {
    if (value == null) return false;
    var v = String(value).trim();
    if (!v) return false;
    if (PLACEHOLDER_TOKENS[v]) return false;
    if (/^https?:\/\/[^/]*BUTTONDOWN_USERNAME/i.test(v)) return false;
    if (/PLACEHOLDER/i.test(v)) return false;
    return true;
  }

  function copyPrompt(button) {
    var box = button.parentElement.querySelector(".prompt-box p, .prompt-box");
    var text = box && (box.innerText || box.textContent) || "";
    text = text.trim();
    if (!text) return;

    function ok() {
      var original = button.textContent;
      button.textContent = "Copied";
      setTimeout(function () {
        button.textContent = original;
      }, 2000);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(ok).catch(function () {
        window.prompt("Copy these words:", text);
      });
    } else {
      window.prompt("Copy these words:", text);
    }
  }

  document.querySelectorAll("[data-copy-prompt]").forEach(function (button) {
    button.addEventListener("click", function () {
      copyPrompt(button);
    });
  });

  document.querySelectorAll("form[data-placeholder]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
    });
  });

  function setupButtondown() {
    var form = document.querySelector("[data-buttondown]");
    if (!form) return;
    var status = document.querySelector("[data-newsletter-status]");
    var username = config().BUTTONDOWN_USERNAME;
    var inputs = form.querySelectorAll("input, button");

    if (!isConfigured(username)) {
      form.setAttribute("data-placeholder", "true");
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        if (status) {
          status.textContent = "This newsletter is not connected yet. Please check back soon, or use the Ask a question form.";
        }
      });
      return;
    }

    form.action = "https://buttondown.com/api/emails/embed-subscribe/" + encodeURIComponent(username);
    form.method = "post";
    form.removeAttribute("data-placeholder");
    inputs.forEach(function (el) {
      el.disabled = false;
    });
    if (status) {
      status.textContent = "We will only use your address for this newsletter.";
    }
  }

  function setupTally() {
    var frame = document.querySelector("[data-tally-iframe]");
    var placeholder = document.querySelector("[data-tally-placeholder]");
    if (!frame && !placeholder) return;
    var id = config().TALLY_FORM_ID;

    if (isConfigured(id) && frame) {
      frame.src = "https://tally.so/embed/" + encodeURIComponent(id) +
        "?alignLeft=1&hideTitle=1&dynamicHeight=1";
      frame.hidden = false;
      if (placeholder) placeholder.hidden = true;
    } else {
      if (frame) {
        frame.removeAttribute("src");
        frame.hidden = true;
      }
      if (placeholder) placeholder.hidden = false;
    }
  }

  // Small CSV parser: quoted fields, commas, and Windows or Unix line breaks.
  function parseCsv(text) {
    var rows = [];
    var row = [];
    var cell = "";
    var inQuotes = false;
    for (var i = 0; i < text.length; i++) {
      var c = text.charAt(i);
      var next = text.charAt(i + 1);
      if (inQuotes) {
        if (c === '"' && next === '"') {
          cell += '"';
          i++;
        } else if (c === '"') {
          inQuotes = false;
        } else {
          cell += c;
        }
      } else if (c === '"') {
        inQuotes = true;
      } else if (c === ",") {
        row.push(cell);
        cell = "";
      } else if (c === "\n" || c === "\r") {
        if (c === "\r" && next === "\n") i++;
        row.push(cell);
        cell = "";
        if (row.length > 1 || (row[0] && row[0].trim() !== "")) rows.push(row);
        row = [];
      } else {
        cell += c;
      }
    }
    if (cell.length || row.length) {
      row.push(cell);
      rows.push(row);
    }
    return rows;
  }

  function normalizeKey(name) {
    return String(name || "").trim().toLowerCase().replace(/[\s_]+/g, " ");
  }

  function isEmailKey(key) {
    return /(^| )e-?mail( address)?$/.test(key) || key === "email address" || key === "mail";
  }

  function rowsToAnswers(rows) {
    if (!rows || !rows.length) return [];
    var headers = rows[0].map(normalizeKey);
    var items = [];
    for (var r = 1; r < rows.length; r++) {
      var raw = rows[r];
      var obj = {};
      for (var c = 0; c < headers.length; c++) {
        var key = headers[c];
        if (!key || isEmailKey(key)) continue;
        obj[key] = raw[c] == null ? "" : String(raw[c]).trim();
      }
      var item = {
        date: obj.date || obj["answered"] || obj["published"] || "",
        question: obj.question || obj["question text"] || obj.title || "",
        answer: obj.answer || obj["answer text"] || obj.response || "",
        link: obj.link || obj.url || obj.page || "",
        topic: obj.topic || obj.category || ""
      };
      if (item.question || item.answer) items.push(item);
    }
    return items;
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatDate(value) {
    if (!value) return "";
    var d = new Date(value);
    if (!isNaN(d.getTime()) && /^\d{4}-\d{2}-\d{2}/.test(String(value))) {
      return d.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "UTC"
      });
    }
    return String(value);
  }

  function renderAnswers(items, list, usedSamples) {
    list.innerHTML = "";
    if (!items.length) {
      list.innerHTML = "<p>No answers to show yet. Please check back soon.</p>";
      return;
    }
    items.forEach(function (item) {
      var article = document.createElement("article");
      article.className = "answer-entry";
      var html = "";
      if (item.topic) {
        html += '<p class="topic-label">' + escapeHtml(item.topic) + "</p>";
      }
      if (item.date) {
        html += '<p class="tip-meta">' + escapeHtml(formatDate(item.date)) + "</p>";
      }
      html += "<h2>" + escapeHtml(item.question || "A question") + "</h2>";
      html += '<div class="prose"><p>' + escapeHtml(item.answer).replace(/\n\n/g, "</p><p>").replace(/\n/g, "<br>") + "</p></div>";
      if (item.link) {
        html += '<p><a class="card-more" href="' + escapeHtml(item.link) + '">Read the full answer</a></p>';
      }
      if (usedSamples) {
        html += '<p class="placeholder-note">Starter example, shown while the live answer list is not connected.</p>';
      }
      article.innerHTML = html;
      list.appendChild(article);
    });
  }

  function setStatus(el, text) {
    if (el) el.textContent = text;
  }

  function loadSampleAnswers() {
    return fetch("sample-answers.json", { cache: "no-store" }).then(function (res) {
      if (!res.ok) throw new Error("sample missing");
      return res.json();
    });
  }

  function setupAnswers() {
    var list = document.querySelector("[data-answers-list]");
    if (!list) return;
    var status = document.querySelector("[data-answers-status]");
    var url = config().SHEET_CSV_URL;

    function useSamples(reason) {
      return loadSampleAnswers().then(function (items) {
        renderAnswers(items, list, true);
        setStatus(status, reason);
      }).catch(function () {
        setStatus(status, "The answer list could not be loaded. Please try again later.");
      });
    }

    if (!isConfigured(url)) {
      useSamples("These are starter examples, shown because the live spreadsheet is not connected yet. Emails are never shown on this page.");
      return;
    }

    setStatus(status, "Loading the latest answers…");
    fetch(url, { cache: "no-store" }).then(function (res) {
      if (!res.ok) throw new Error("bad response");
      return res.text();
    }).then(function (text) {
      var items = rowsToAnswers(parseCsv(text));
      if (!items.length) throw new Error("empty");
      renderAnswers(items, list, false);
      setStatus(status, "These answers come from the published list. Emails are never shown on this page.");
    }).catch(function () {
      useSamples("The live list could not be loaded, so starter examples are shown instead. Emails are never shown on this page.");
    });
  }

  function setupQuestionLimitNotes() {
    var nodes = document.querySelectorAll("[data-question-limit]");
    if (!nodes.length) return;
    var cap = parseInt(config().dailyAnswerCap, 10);
    var capText = (isFinite(cap) && cap > 0)
      ? (" We currently aim to answer up to " + cap + " questions each day.")
      : " We can only answer a limited number of questions each day.";
    var text = "Please send one question per day. We answer questions in batches, about two or three times a day." + capText + " If we already have enough for the day, extra questions wait for the next batch.";
    nodes.forEach(function (el) {
      el.textContent = text;
    });
  }

  function setupAffiliateLinks() {
    var url = config().AFFILIATE_MEROSS_URL;
    document.querySelectorAll("[data-affiliate-meross]").forEach(function (link) {
      var note = document.querySelector("[data-affiliate-meross-note]");
      if (isConfigured(url)) {
        link.href = url;
        link.rel = "sponsored noopener";
        if (note) {
          note.textContent = "Disclosure: If you buy through this Amazon link, we may earn a small commission at no extra cost to you. As an Amazon Associate I earn from qualifying purchases. We only recommend things we think are useful for this guide.";
        }
      } else {
        if (!link.getAttribute("href") || link.getAttribute("href") === "AFFILIATE_MEROSS_URL") {
          link.href = "https://shop.meross.com/products/smart-garage-door-opener";
        }
        if (note) {
          note.textContent = "We may earn a small commission if you buy through an affiliate link, at no extra cost to you. Until a product link is added, this button goes to the official Meross store.";
        }
      }
    });
  }

  setupButtondown();
  setupTally();
  setupAnswers();
  setupQuestionLimitNotes();
  setupAffiliateLinks();
})();
