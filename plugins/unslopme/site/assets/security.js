/* UnslopMe — 10-point security & privacy engine (browser, no dependencies).
   One pasted file, ten checks, each fail / pass / not applicable.
   The rule text lives in assets/data.js; this file only knows how to detect. */
(function () {
  var data = window.UNSLOP || { security: [] };
  var RULES = (data.security || []).map(function (rule) {
    return Object.assign({}, rule);
  });

  /* A regex-looking match (escapes, non-capturing groups, character classes,
     alternation) is a detector's own pattern, not a live call. */
  var isPatternSource = function (value) {
    var text = String(value);
    if (text.length > 90) return false;
    if (/\\/.test(text)) return true;
    if (/\(\?/.test(text)) return true;
    if (/\[[^\]]*\]/.test(text)) return true;
    if (/\|/.test(text)) return true;
    return false;
  };

  function findAll(text, re, cap) {
    var out = [];
    var regex = new RegExp(re.source, re.flags.indexOf("g") === -1 ? re.flags + "g" : re.flags);
    var match;
    while ((match = regex.exec(text))) {
      if (!isPatternSource(match[0])) out.push({ index: match.index, text: match[0] });
      if (match.index === regex.lastIndex) regex.lastIndex += 1;
      if (out.length >= (cap || 20)) break;
    }
    return out;
  }

  function lineOf(text, index) {
    return text.slice(0, Math.max(0, index)).split("\n").length;
  }

  function snippet(text, index, radius) {
    var r = radius || 58;
    var start = Math.max(0, index - r);
    var end = Math.min(text.length, index + r);
    return (start > 0 ? "…" : "") + text.slice(start, end).replace(/\s+/g, " ").trim() + (end < text.length ? "…" : "");
  }

  function ev(text, index, note) {
    return { line: lineOf(text, index), snippet: snippet(text, index), note: note, index: index };
  }

  /* ---------- signals ---------- */
  var ANALYTICS = /googletagmanager\.com|google-analytics\.com|\bgtag\s*\(|plausible\.io|usefathom\.com|posthog\.(?:com|init)|mixpanel\.(?:com|init)|segment\.(?:com|io|init)|amplitude\.(?:com|init)|hotjar\.com|clarity\.ms|["']matomo|["']umami|\/insights\/script\.js/i;
  var AUTH = /supabase\.auth|@supabase\/supabase-js|firebase\/auth|getAuth\s*\(|signInWith(?:Password|Otp|Popup|Redirect)|["']next-auth|NextAuth\s*\(|["']@clerk\/|["']@auth0|["']auth0-js|passport\.|["']bcrypt["']|["']jsonwebtoken["']|jwt\.sign/i;
  var PAYMENT = /js\.stripe\.com|stripe\.com\/v1|@stripe\/|checkout\.sessions?\.create|paypal\.com\/sdk|["']razorpay|paddle\.com\/sdk/i;

  var PRIVACY_LINK = /(?:href|to|action)\s*=\s*["'`{][^"'`}]*\b(?:privacy|privacidad|gizlilik|datenschutz|confidentialite|privacidade)\b/i;
  var PRIVACY_TEXT = /<a\b[^>]*>[\s\S]{0,160}?\b(?:privacy(?:\s+(?:policy|notice))?|datenschutz|privacidad)\b/i;

  var CONSENT_TEXT = /\bconsent\b|\bagree(?:ment)?\s+to\s+(?:receive|be contacted|get)\b|\b(?:message|msg)\s*(?:and|&)\s*data\s*rates\b|\breply\s+STOP\b|\bopt[- ]?out\b|\bunsubscribe\b|\brecurring\s+(?:messages|texts)\b|\btext\s+messages?\s+and\s+data\b/i;
  var CONSENT_FIELD = /<input[^>]+type\s*=\s*["']?checkbox[^>]*(?:consent|agree|opt[-_]?in|sms|text)/i;

  var RATE_LIMIT = /\brate[-_ ]?limit(?:er|ing)?\b|ratelimit|upstash|@vercel\/kv|token[-_ ]?bucket|slowDown|express-rate-limit|throttle|maxAttempts|retryAfter|cooldown|limiter/i;
  var SPEND_CAP = /\bbudget\b|\bspend(?:ing)?[-_ ]?(?:limit|cap|alert)\b|\busage[-_ ]?cap\b|\bcost[-_ ]?(?:control|alert|limit)\b|\bquota\b|max_?instances|maxDuration|rate[-_ ]?limit|ratelimit|throttle|\bddos\b|\bwaf\b|firewall/i;

  var BIOMETRIC_STRONG = /\bface\s*(?:scan|mesh|api|landmark|detection|recognition|tracking)|faceapi|mediapipe|blazeface|handtracking|facial\s+recognition|\bbiometric\b|\bbipa\b|\biris\s+scan\b|fingerprint\s+(?:scan|auth|login)/i;
  var BIOMETRIC_CAMEL = /Face(?:Scan|Mesh|Detector|Landmark|Recognition|Api|Tracker)\b/;
  var CAMERA = /getUserMedia\s*\(|mediaDevices\.getUserMedia|navigator\.mediaDevices|<input[^>]+capture\b/i;
  var BIOMETRIC_CONSENT = /\bbiometric\s+(?:consent|notice|data|privacy)\b|\bbipa\b|written\s+release|informed\s+consent|consent\s+(?:screen|notice|form|dialog)|\bwe\s+do\s+not\s+store\b[^.]{0,40}\b(?:face|image|biometric)\b|\bstored\s+on\s+(?:your|the)\s+device\b/i;

  var AI_API = /openai|anthropic|chat\/completions|chat\.completions|\/api\/chat|streamText|generateText|useChat|\bllm\b|gpt-4|gpt-3\.5|claude-[a-z0-9]|gemini-[a-z0-9]|mistral|cohere|langchain|@ai-sdk|vercel\/ai/i;
  var CHAT_UI = /class(?:Name)?\s*=\s*["'{`][^"'`}]*(?:chat|assistant|composer|messages?)[^"'`}]*["'`}]|data-(?:chat|chatbot|assistant)|id\s*=\s*["'][^"']*(?:chat|assistant)[^"']*["']/i;
  var CHAT_COPY = /\b(?:chat\s+with|ask\s+(?:our|the|an)\s+(?:ai|assistant)|ai\s+assistant|virtual\s+assistant|chatbot|support\s+bot)\b/i;
  var CHAT_DISCLAIMER = /\bai[- ]generated\b|\bmay\s+(?:be|contain)\s+(?:inaccurate|incorrect|errors|mistakes)\b|\bnot\s+(?:legal|financial|medical|professional)\s+advice\b|\bautomated\s+(?:assistant|responses?|replies)\b|\bverify\s+(?:any|the|all)\s+(?:information|details|policies)\b|\bhuman\s+(?:agent|support|review)\b|\bdoes\s+not\s+(?:replace|constitute)\b/i;

  var KID_CONTEXT = /\b(?:kids?|children|child|toddlers?|preschool|kindergarten|classroom|students?|tweens?|teens?|under\s+13|ages?\s+[3-9]\b|grades?\s+[k1-9]|homework|storytime|bedtime\s+stor(?:y|ies)|little\s+ones|playtime)\b/i;
  var AGE_GATE = /\bparental\s+consent\b|\bparent\s+or\s+guardian\b|\bguardian'?s?\b|\bage[-_ ]?gate\b|\bage\s+verification\b|\bdate\s+of\s+birth\b|\byear\s+of\s+birth\b|\bbirth\s+year\b|\bunder\s+13\b|\bcoppa\b|\bbirthday\b/i;

  var SUPABASE = /@supabase\/supabase-js|createClient\s*\(\s*["'`]https:\/\/[a-z0-9-]+\.supabase\.co|supabase\.(?:from|auth|storage)\b|\.from\s*\(\s*["'`][a-z_]+["'`]\s*\)\s*\.(?:select|insert|update|delete)/i;
  var RLS = /enable\s+row\s+level\s+security|row\s+level\s+security|create\s+policy|auth\.uid\(\)\s*=\s*\w+\.user_id/i;
  var SERVICE_ROLE = /\bservice[_ -]?role(?:[_ -]?key)?["'`]?\s*[:=]\s*["'`][A-Za-z0-9._-]{10,}/i;

  var SECRETS = [
    { label: "Google API key (AIza…)", re: /\bAIza[0-9A-Za-z_-]{30,}\b/g },
    { label: "OpenAI or Stripe secret key (sk-…)", re: /\bsk-(?:proj-|live-|test-|ant-)?[0-9A-Za-z_-]{20,}\b/g },
    { label: "GitHub token", re: /\bghp_[0-9A-Za-z]{30,}\b|\bgithub_pat_[0-9A-Za-z_]{20,}\b/g },
    { label: "Slack token", re: /\bxox[abposr]-[0-9A-Za-z-]{10,}\b/g },
    { label: "AWS access key id", re: /\bAKIA[0-9A-Z]{16}\b/g },
    { label: "Private key block", re: /-----BEGIN (?:RSA |EC |OPENSSH |PGP )?PRIVATE KEY-----/g },
    { label: "Secret behind a public env prefix", re: /\b(?:NEXT_PUBLIC|VITE|PUBLIC|REACT_APP|NUXT_PUBLIC|EXPO_PUBLIC|GATSBY|SVELTE_PUBLIC)_[A-Z0-9_]*(?:SECRET|PRIVATE|SERVICE_ROLE|PASSWORD|TOKEN|API_KEY)[A-Z0-9_]*/g }
  ];
  var PLACEHOLDER = /x{6,}|\.{3,}|YOUR[_A-Z]*|EXAMPLE|PLACEHOLDER|REDACTED|DUMMY|SAMPLE|FAKE|CHANGEME|<[a-z]+>/i;

  var FONT_LINK = /<link\b[^>]*href\s*=\s*["'][^"']*(?:fonts\.googleapis\.com|fonts\.gstatic\.com|use\.typekit\.net|fonts\.cdnfonts\.com|fast\.fonts\.net)[^"']*["'][^>]*>/gi;
  var FONT_IMPORT = /@import\s+(?:url\(\s*)?["']?[^"')\s]*(?:fonts\.googleapis\.com|fonts\.gstatic\.com|use\.typekit\.net|fonts\.cdnfonts\.com|fast\.fonts\.net)[^"')\s]*|url\(\s*["']?https?:\/\/[^"')\s]*(?:fonts\.gstatic\.com|use\.typekit\.net|fonts\.cdnfonts\.com|fast\.fonts\.net)/gi;

  var DEPLOY_HINT = /"builds"\s*:|"functions"\s*:|"rewrites"\s*:|\[build\]|\[functions\]|^vercel|netlify\.toml|wrangler/i;

  /* ---------- detectors ---------- */
  var DETECT = {
    "missing-privacy-policy": function (text) {
      var signals = [];
      var privacy = findAll(text, PRIVACY_LINK, 3).concat(findAll(text, PRIVACY_TEXT, 2));
      var form = findAll(text, /<form\b[^>]*>/i, 1)[0];
      if (form) signals.push(ev(text, form.index, "<form> collects input"));
      var field = findAll(text, /<input\b[^>]*type\s*=\s*["']?(?:email|password|tel|text|number)/i, 1)[0];
      if (field && !form) signals.push(ev(text, field.index, "input collects user data"));
      [ANALYTICS, AUTH, PAYMENT].forEach(function (re) {
        var match = findAll(text, re, 1)[0];
        if (match) signals.push(ev(text, match.index, "analytics, account or payment surface"));
      });
      var button = findAll(text, /<(?:a|button)\b[^>]*>\s*(?:sign in|log in|create account|sign up|checkout|subscribe|get started)/i, 1)[0];
      if (button) signals.push(ev(text, button.index, "account action on the page"));
      if (!signals.length) return null;
      if (privacy.length) return [];
      return signals.slice(0, 4);
    },
    "frontend-api-key-leak": function (text) {
      var hits = [];
      SECRETS.forEach(function (pattern) {
        findAll(text, pattern.re, 4).forEach(function (match) {
          if (PLACEHOLDER.test(match.text)) return;
          hits.push(ev(text, match.index, pattern.label));
        });
      });
      return hits;
    },
    "third-party-font-cdn": function (text) {
      var hits = [];
      findAll(text, FONT_LINK, 3).forEach(function (match) { hits.push(ev(text, match.index, "third-party font <link>")); });
      findAll(text, FONT_IMPORT, 3).forEach(function (match) { hits.push(ev(text, match.index, "third-party font @import")); });
      return hits;
    },
    "sms-missing-consent": function (text) {
      var hits = [];
      findAll(text, /<input\b[^>]*>/gi, 60).forEach(function (match) {
        var tag = match.text;
        var isTel = /type\s*=\s*["']?tel/i.test(tag) || /\b(?:phone|mobile|cell|sms)/i.test(tag);
        if (!isTel) return;
        var formStart = text.lastIndexOf("<form", match.index);
        var formEnd = text.indexOf("</form>", match.index);
        var scoped = formStart !== -1 && formEnd !== -1 ? text.slice(formStart, formEnd + 7) : text.slice(Math.max(0, match.index - 1400), match.index + 1400);
        if (CONSENT_TEXT.test(scoped) || CONSENT_FIELD.test(scoped)) return;
        hits.push(ev(text, match.index, "phone or SMS field without consent language"));
      });
      return hits;
    },
    "supabase-open-rls": function (text) {
      var client = findAll(text, SUPABASE, 1)[0];
      var role = findAll(text, SERVICE_ROLE, 1)[0];
      if (!client && !role) return null;
      var policy = RLS.test(text);
      if (role) return [ev(text, role.index, "service-role key in client code")].concat(client ? [ev(text, client.index, "Supabase client")] : []);
      if (policy) return [];
      return [ev(text, client.index, "Supabase client with no policy in this file")];
    },
    "coppa-age-gate": function (text) {
      var kid = findAll(text, KID_CONTEXT, 1)[0];
      if (!kid) return null;
      if (AGE_GATE.test(text)) return [];
      var hits = [ev(text, kid.index, "written for children")];
      var field = findAll(text, /<(?:form|input)\b/i, 1)[0];
      if (field) hits.push(ev(text, field.index, "collects data on a children's page"));
      return hits;
    },
    "unthrottled-auth-sms": function (text) {
      var route = findAll(text, /(?:app|router|server|api|route|handler)\.(?:post|get|put|patch)\s*\(\s*[`'"]\/?[^`'"]*(?:otp|verify|sms|code|login|signin|sign-in|signup|register|2fa|mfa|reset|password|verification)[^`'"]*[`'"]/i, 1)[0];
      var handler = /export\s+(?:async\s+)?function\s+(?:POST|GET)\b|export\s+default\s+(?:async\s+)?function\s+(?:handler|POST)/.test(text) &&
        /(?:otp|verify|sms|code|login|2fa|mfa|password)/i.test(text);
      var snippetHit = route || (handler ? findAll(text, /export\s+(?:async\s+)?function\s+(?:POST|GET)|export\s+default\s+(?:async\s+)?function\s+(?:handler|POST)/i, 1)[0] : null);
      if (!snippetHit) return null;
      if (RATE_LIMIT.test(text)) return [];
      return [ev(text, snippetHit.index, "code or SMS route with no rate limit")];
    },
    "missing-spend-cap-hint": function (text) {
      if (!DEPLOY_HINT.test(text) || /<html/i.test(text.slice(0, 400))) return null;
      if (SPEND_CAP.test(text)) return [];
      return [ev(text, 0, "deploy config without a spend or rate note")];
    },
    "biometric-consent": function (text) {
      var strong = findAll(text, BIOMETRIC_STRONG, 1)[0] || findAll(text, BIOMETRIC_CAMEL, 1)[0];
      var flow = strong;
      if (!flow) {
        var camera = findAll(text, CAMERA, 1)[0];
        if (camera) {
          var windowText = text.slice(Math.max(0, camera.index - 400), camera.index + 400);
          if (/\bface|selfie|scan\s+your|verify\s+your\s+identity|photo\s+of\s+yourself|gesture\b/i.test(windowText)) flow = camera;
        }
      }
      if (!flow) return null;
      if (BIOMETRIC_CONSENT.test(text)) return [];
      return [ev(text, flow.index, "biometric or face-scan flow")];
    },
    "chatbot-policy-disclaimer": function (text) {
      var api = findAll(text, AI_API, 1)[0];
      var ui = findAll(text, CHAT_UI, 1)[0] || findAll(text, CHAT_COPY, 1)[0];
      if (!api || !ui) return null;
      if (CHAT_DISCLAIMER.test(text)) return [];
      return [ev(text, api.index, "model call in the app"), ev(text, ui.index, "chat UI")];
    }
  };

  /* ---------- scoring ---------- */
  function gradeFor(score) {
    if (score >= 97) return "A+";
    if (score >= 93) return "A";
    if (score >= 85) return "B";
    if (score >= 75) return "C";
    if (score >= 60) return "D";
    return "F";
  }

  function run(text) {
    var source = String(text || "");
    var points = RULES.map(function (rule) {
      var detect = DETECT[rule.id];
      var evidence = null;
      if (detect) {
        try {
          evidence = detect(source);
        } catch (err) {
          evidence = null;
        }
      }
      var status = evidence === null || evidence === undefined ? "n/a" : evidence.length ? "fail" : "pass";
      return Object.assign({}, rule, {
        status: status,
        evidence: status === "fail" ? evidence : [],
        reason: status === "n/a" ? "This file has no " + rule.surface.charAt(0).toLowerCase() + rule.surface.slice(1).replace(/\.$/, "") + "." : null
      });
    });
    var penalty = 0;
    points.forEach(function (point) {
      if (point.status !== "fail") return;
      var hits = Math.max(1, point.evidence.length);
      var weight = point.sev === "critical" ? 12 : point.sev === "high" ? 9 : point.sev === "medium" ? 5 : 3;
      penalty += weight * Math.min(1.5, 0.6 + 0.18 * (hits - 1));
    });
    var score = Math.max(0, Math.min(100, Math.round(100 - penalty)));
    var failed = points.filter(function (point) { return point.status === "fail"; });
    return {
      score: score,
      grade: gradeFor(score),
      passed: failed.length === 0,
      points: points,
      summary: {
        points: points.length,
        failed: failed.length,
        passed: points.filter(function (point) { return point.status === "pass"; }).length,
        notApplicable: points.filter(function (point) { return point.status === "n/a"; }).length,
        failedIds: failed.map(function (point) { return point.id; }),
        critical: failed.filter(function (point) { return point.sev === "critical"; }).length
      }
    };
  }

  function formatReport(report) {
    var lines = [];
    lines.push("UnslopMe security & privacy audit — " + report.score + "/100 (" + report.grade + ") " + (report.passed ? "PASS" : "FAIL"));
    lines.push(report.summary.points + " checks · " + report.summary.failed + " failed · " + report.summary.passed + " passed · " + report.summary.notApplicable + " not applicable");
    lines.push("");
    report.points.forEach(function (point) {
      var mark = point.status === "fail" ? "FAIL" : point.status === "pass" ? "PASS" : " -- ";
      lines.push(String(point.n).padStart(2, "0") + "  " + mark + "  " + point.sev.padEnd(8) + " " + point.name);
      if (point.status === "fail") {
        point.evidence.forEach(function (entry) {
          lines.push("      L" + entry.line + "  " + entry.snippet);
        });
        lines.push("      fix: " + point.fix);
      }
    });
    return lines.join("\n");
  }

  window.unslopSecurity = {
    RULES: RULES,
    run: run,
    formatReport: formatReport,
    gradeFor: gradeFor
  };
})();
