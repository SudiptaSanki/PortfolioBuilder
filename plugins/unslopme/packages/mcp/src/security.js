/**
 * The 10-point security and privacy audit, standalone.
 *
 * This package publishes on its own, so it does not import the CLI or the core
 * engine: the checks below are the same ten and the same wording as
 * `@unslopme/core`, and `packages/mcp/test/security.test.js` holds them to that.
 *
 * Every check answers one of three ways:
 *
 *   fail  the surface is in the project and the control is missing
 *   pass  the surface is there and the control is present
 *   n/a   the surface is not in this project
 *
 * The report is stable JSON so an agent, a CI job or a bot can gate on it:
 *
 *   { ok, score, grade, passed, points: [...], summary, stats }
 */

import fs from 'node:fs';
import path from 'node:path';

const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', 'build', '.next', '.nuxt', 'coverage', '.cache', 'vendor', '.unslopme', 'test', 'tests', '__tests__']);
const MAX_FILES = 400;
const MAX_BYTES = 2 * 1024 * 1024;
const SECURITY_EXTENSIONS = [
  '.html', '.htm', '.css', '.scss', '.js', '.jsx', '.ts', '.tsx', '.vue', '.svelte', '.astro',
  '.sql', '.json', '.jsonc', '.toml', '.yml', '.yaml', '.env'
];

/* ------------------------------------------------------------------ helpers */

function lineStarts(text) {
  const starts = [0];
  for (let i = 0; i < text.length; i += 1) if (text.charCodeAt(i) === 10) starts.push(i + 1);
  return starts;
}

function lineAt(starts, offset) {
  let low = 0;
  let high = starts.length - 1;
  while (low <= high) {
    const mid = (low + high) >> 1;
    if (starts[mid] <= offset) {
      if (mid === starts.length - 1 || starts[mid + 1] > offset) return mid + 1;
      low = mid + 1;
    } else high = mid - 1;
  }
  return 1;
}

function snippet(text, index, radius = 60) {
  const start = Math.max(0, index - radius);
  const end = Math.min(text.length, index + radius);
  return `${start > 0 ? '...' : ''}${text.slice(start, end).replace(/\s+/g, ' ').trim()}${end < text.length ? '...' : ''}`;
}

function ev(doc, index, note) {
  return { file: doc.filename, line: lineAt(doc.starts || lineStarts(doc.text), index), snippet: snippet(doc.text, index), note };
}

function findAll(text, pattern, cap = 30) {
  const flags = pattern.flags.includes('g') ? pattern.flags : `${pattern.flags}g`;
  const regex = new RegExp(pattern.source, flags);
  const out = [];
  let match;
  while ((match = regex.exec(text))) {
    if (!isPatternSource(match[0])) out.push({ index: match.index, text: match[0] });
    if (match.index === regex.lastIndex) regex.lastIndex += 1;
    if (out.length >= cap) break;
  }
  return out;
}

/**
 * A match carrying regex syntax is a detector's own pattern, not a live call.
 * Parentheses alone are ordinary code, so only escapes, groups, classes and
 * alternation count.
 */
function isPatternSource(value) {
  const text = String(value);
  if (text.length > 90) return false;
  if (/\\/.test(text)) return true;
  if (/\(\?/.test(text)) return true;
  if (/\[[^\]]*\]/.test(text)) return true;
  if (/\|/.test(text)) return true;
  return false;
}

const isMarkup = (doc) => /\.(html?|jsx|tsx|vue|svelte|astro|mdx?)$/i.test(doc.filename) || /<[a-z!][\s\S]*>/i.test(doc.text.slice(0, 4000));
const isScript = (doc) => /\.(js|mjs|cjs|ts|mts|jsx|tsx|vue|svelte|astro)$/i.test(doc.filename);
const baseName = (doc) => String(doc.filename).split('/').pop();

/* ------------------------------------------------------------------ signals */

const ANALYTICS =
  /googletagmanager\.com|google-analytics\.com|\bgtag\s*\(|plausible\.io|usefathom\.com|posthog\.(?:com|init)|mixpanel\.(?:com|init)|segment\.(?:com|io|init)|amplitude\.(?:com|init)|hotjar\.com|clarity\.ms|["']matomo|["']umami|@vercel\/analytics|\/insights\/script\.js/i;

const AUTH =
  /supabase\.auth|@supabase\/supabase-js|firebase\/auth|getAuth\s*\(|signInWith(?:Password|Otp|Popup|Redirect)|["']next-auth|NextAuth\s*\(|["']@clerk\/|["']@auth0|["']auth0-js|passport\.|["']bcrypt["']|["']jsonwebtoken["']|jwt\.sign/i;

const PAYMENT = /js\.stripe\.com|stripe\.com\/v1|@stripe\/|checkout\.sessions?\.create|paypal\.com\/sdk|["']razorpay|paddle\.com\/sdk/i;

const PRIVACY_LINK = /(?:href|to|action)\s*=\s*["'`{][^"'`}]*\b(?:privacy|privacidad|gizlilik|datenschutz|confidentialite|privacidade)\b/i;
const PRIVACY_TEXT = /<a\b[^>]*>[\s\S]{0,160}?\b(?:privacy(?:\s+(?:policy|notice))?|datenschutz|privacidad)\b/i;
const PRIVACY_FILE = /(?:^|\/)(?:privacy|privacidad|datenschutz|gizlilik)[\w-]*(?:\.(?:html?|mdx?|tsx|jsx|vue|svelte|astro)|\/index\.\w+)$/i;

const CONSENT_TEXT =
  /\bconsent\b|\bagree(?:ment)?\s+to\s+(?:receive|be contacted|get)\b|\b(?:message|msg)\s*(?:and|&)\s*data\s*rates\b|\breply\s+STOP\b|\bopt[- ]?out\b|\bunsubscribe\b|\brecurring\s+(?:messages|texts)\b|\btext\s+messages?\s+and\s+data\b/i;
const CONSENT_FIELD = /<input[^>]+type\s*=\s*["']?checkbox[^>]*(?:consent|agree|opt[-_]?in|sms|text)/i;

const RATE_LIMIT =
  /\brate[-_ ]?limit(?:er|ing)?\b|ratelimit|Ratelimit|upstash|@vercel\/kv|token[-_ ]?bucket|leaky[-_ ]?bucket|slowDown|express-rate-limit|throttle|maxAttempts|max_attempts|retryAfter|retry_after|cooldown|attempts?\s*(?:<|<=|>=|>)\s*\d|hardLimit|limiter/i;

const SPEND_CAP =
  /\bbudget\b|\bspend(?:ing)?[-_ ]?(?:limit|cap|alert)\b|\busage[-_ ]?cap\b|\bcost[-_ ]?(?:control|alert|limit)\b|\bquota\b|\bmax_?instances\b|maxDuration|memory\s*:\s*\d|\brate[-_ ]?limit|ratelimit|throttle|\bddos\b|\bwaf\b|firewall|hard\s+limit/i;

const BIOMETRIC_STRONG =
  /\bface\s*(?:scan|mesh|api|landmark|detection|recognition|tracking)|faceapi|@vladmandic\/face|mediapipe|blazeface|handtracking|facial\s+recognition|\bbiometric\b|\bbipa\b|\biris\s+scan\b|fingerprint\s+(?:scan|auth|login)/i;
/** camelCase helpers such as `startFaceScan()` or `FaceDetector`. */
const BIOMETRIC_CAMEL = /Face(?:Scan|Mesh|Detector|Landmark|Recognition|Api|Tracker)\b/;
const CAMERA = /getUserMedia\s*\(|mediaDevices\.getUserMedia|navigator\.mediaDevices|<input[^>]+capture\b/i;
const BIOMETRIC_CONSENT =
  /\bbiometric\s+(?:consent|notice|data|privacy)\b|\bbipa\b|written\s+release|informed\s+consent|consent\s+(?:screen|notice|form|dialog)|\bwe\s+do\s+not\s+store\b[^.]{0,40}\b(?:face|image|biometric)\b|\bstored\s+on\s+(?:your|the)\s+device\b/i;

const AI_API =
  /openai|anthropic|chat\/completions|chat\.completions|\/api\/chat|streamText|generateText|useChat|\bllm\b|gpt-4|gpt-3\.5|claude-[a-z0-9]|gemini-[a-z0-9]|mistral|cohere|langchain|@ai-sdk|vercel\/ai/i;
const CHAT_UI =
  /class(?:Name)?\s*=\s*["'{`][^"'`}]*(?:chat|assistant|composer|messages?)[^"'`}]*["'`}]|data-(?:chat|chatbot|assistant)|id\s*=\s*["'][^"']*(?:chat|assistant)[^"']*["']/i;
const CHAT_COPY = /\b(?:chat\s+with|ask\s+(?:our|the|an)\s+(?:ai|assistant)|ai\s+assistant|virtual\s+assistant|chatbot|support\s+bot)\b/i;
const CHAT_DISCLAIMER =
  /\bai[- ]generated\b|\bmay\s+(?:be|contain)\s+(?:inaccurate|incorrect|errors|mistakes)\b|\bnot\s+(?:legal|financial|medical|professional)\s+advice\b|\bautomated\s+(?:assistant|responses?|replies)\b|\bverify\s+(?:any|the|all)\s+(?:information|details|policies|figures)\b|\baccuracy\b[^.]{0,60}\bnot\s+guaranteed\b|\bhuman\s+(?:agent|support|review)\b|\bdoes\s+not\s+(?:replace|constitute)\b/i;

const KID_CONTEXT =
  /\b(?:kids?|children|child|toddlers?|preschool|kindergarten|classroom|students?|tweens?|teens?|under\s+13|ages?\s+[3-9]\b|grades?\s+[k1-9]|homework|storytime|bedtime\s+stor(?:y|ies)|little\s+ones|playtime)\b/i;
const AGE_GATE =
  /\bparental\s+consent\b|\bparent\s+or\s+guardian\b|\bguardian'?s?\b|\bage[-_ ]?gate\b|\bage\s+verification\b|\bdate\s+of\s+birth\b|\byear\s+of\s+birth\b|\bbirth\s+year\b|\bunder\s+13\b|\bcoppa\b|\bbirthday\b/i;

const SUPABASE = /@supabase\/supabase-js|createClient\s*\(\s*["'`]https:\/\/[a-z0-9-]+\.supabase\.co|supabase\.(?:from|auth|storage)\b|\.from\s*\(\s*["'`][a-z_]+["'`]\s*\)\s*\.(?:select|insert|update|delete)/i;
const SERVICE_ROLE = /\bservice[_ -]?role(?:[_ -]?key)?["'`]?\s*[:=]\s*["'`][A-Za-z0-9._-]{10,}/i;
const RLS = /enable\s+row\s+level\s+security|row\s+level\s+security|create\s+policy|alter\s+table[\s\S]{0,120}?enable\s+row\s+level\s+security|auth\.uid\(\)\s*=\s*\w+\.user_id/i;

const DEPLOY_CONFIG =
  /^(?:vercel\.json|netlify\.toml|firebase\.json|wrangler\.toml|wrangler\.jsonc?|app\.ya?ml|render\.ya?ml|fly\.toml|serverless\.ya?ml|now\.json|amplify\.ya?ml|next\.config\.[cm]?[jt]s|astro\.config\.[cm]?[jt]s|nuxt\.config\.[cm]?[jt]s|svelte\.config\.js|Dockerfile|docker-compose\.ya?ml)$/i;

const SECRET_PATTERNS = [
  { label: 'Google API key (AIza…)', re: /\bAIza[0-9A-Za-z_-]{30,}\b/g },
  { label: 'OpenAI or Stripe secret key (sk-…)', re: /\bsk-(?:proj-|live-|test-|ant-)?[0-9A-Za-z_-]{20,}\b/g },
  { label: 'GitHub token', re: /\bghp_[0-9A-Za-z]{30,}\b|\bgithub_pat_[0-9A-Za-z_]{20,}\b/g },
  { label: 'Slack token', re: /\bxox[abposr]-[0-9A-Za-z-]{10,}\b/g },
  { label: 'AWS access key id', re: /\bAKIA[0-9A-Z]{16}\b/g },
  { label: 'Private key block', re: /-----BEGIN (?:RSA |EC |OPENSSH |PGP )?PRIVATE KEY-----/g },
  {
    label: 'Secret behind a public env prefix',
    re: /\b(?:NEXT_PUBLIC|VITE|PUBLIC|REACT_APP|NUXT_PUBLIC|EXPO_PUBLIC|GATSBY|SVELTE_PUBLIC)_[A-Z0-9_]*(?:SECRET|PRIVATE|SERVICE_ROLE|PASSWORD|TOKEN|API_KEY)[A-Z0-9_]*/g
  }
];
const PLACEHOLDER = /x{6,}|\.{3,}|YOUR[_A-Z]*|EXAMPLE|PLACEHOLDER|REDACTED|DUMMY|SAMPLE|FAKE|CHANGEME|<[a-z]+>/i;

const FONT_HOST = /(?:fonts\.googleapis\.com|fonts\.gstatic\.com|use\.typekit\.net|fonts\.cdnfonts\.com|fast\.fonts\.net)/i;

/* ------------------------------------------------------------------- checks */

export const SECURITY_CHECKS = [
  {
    index: 1,
    id: 'missing-privacy-policy',
    title: 'No privacy policy where data is collected',
    area: 'Privacy notice',
    severity: 'high',
    weight: 9,
    surface: 'any page with a form, an account, analytics or a payment link',
    exposure: 'CCPA and CPRA statutory damages run to $2,500 per violation, and a settlement has been priced per download.',
    why: 'The interface collects an email, a password, a phone number or a payment, or it loads analytics, and no privacy policy is reachable from it.',
    fix: 'Publish a privacy policy page and link it in the footer of every page and beside every form. Name what is collected, why, who it is shared with, how long it is kept, and how a person asks for deletion.',
    detect(docs) {
      const signals = [];
      const privacy = [];
      for (const doc of docs) {
        if (PRIVACY_FILE.test(doc.filename)) privacy.push(ev(doc, 0, 'privacy policy page'));
        if (!isMarkup(doc)) continue;
        for (const match of findAll(doc.text, PRIVACY_LINK, 4)) privacy.push(ev(doc, match.index, 'privacy policy link'));
        for (const match of findAll(doc.text, PRIVACY_TEXT, 2)) privacy.push(ev(doc, match.index, 'privacy policy link text'));
      }
      for (const doc of docs) {
        if (!isMarkup(doc)) continue;
        const form = findAll(doc.text, /<form\b[^>]*>/gi, 1)[0];
        if (form) signals.push(ev(doc, form.index, '<form> collects input'));
        const field = findAll(doc.text, /<input\b[^>]*type\s*=\s*["']?(?:email|password|tel|text|number)/gi, 1)[0];
        if (field && !form) signals.push(ev(doc, field.index, 'input collects user data'));
        for (const key of [ANALYTICS, AUTH, PAYMENT]) {
          const match = findAll(doc.text, key, 1)[0];
          if (match) signals.push(ev(doc, match.index, 'analytics, account or payment surface'));
        }
      }
      for (const doc of docs) {
        if (!isScript(doc) || isMarkup(doc)) continue;
        for (const key of [AUTH, PAYMENT]) {
          const match = findAll(doc.text, key, 1)[0];
          if (match) signals.push(ev(doc, match.index, 'account or payment surface'));
        }
      }
      if (!signals.length) return null;
      if (privacy.length) return [];
      return signals.slice(0, 6);
    }
  },
  {
    index: 2,
    id: 'frontend-api-key-leak',
    title: 'Provider key exposed in front-end code',
    area: 'Secrets',
    severity: 'critical',
    weight: 12,
    surface: 'markup, components, styles and scripts that ship to the browser',
    exposure: 'A leaked key is billed to the owner within minutes, and every key in a public bundle is public.',
    why: 'A provider key — Gemini, OpenAI, Stripe, GitHub, Slack, AWS, or a private key block — appears in code that ships to the browser, or a secret is read through a public environment prefix such as NEXT_PUBLIC_ or VITE_.',
    fix: 'Move the call behind a server route and keep the key in a server-only environment variable. Revoke the exposed key now, then restrict the new one where the provider allows it.',
    detect(docs) {
      const hits = [];
      for (const doc of docs) {
        if (!isMarkup(doc) && !isScript(doc)) continue;
        for (const pattern of SECRET_PATTERNS) {
          for (const match of findAll(doc.text, pattern.re, 4)) {
            if (PLACEHOLDER.test(match.text)) continue;
            hits.push(ev(doc, match.index, pattern.label));
          }
        }
      }
      return hits;
    }
  },
  {
    index: 3,
    id: 'third-party-font-cdn',
    title: 'Fonts loaded from a third-party CDN',
    area: 'Third-party requests',
    severity: 'medium',
    weight: 5,
    surface: 'a document or stylesheet that loads a web font',
    exposure: 'A German court held that shipping a visitor’s IP address to Google Fonts without consent is unlawful; damages letters followed.',
    why: 'A <link> or @import pulls fonts from fonts.googleapis.com, fonts.gstatic.com, Adobe Fonts or another third-party host, so every visitor’s IP address leaves your domain before the page renders.',
    fix: 'Download the WOFF2 files you use, subset them, serve them from your own domain with font-display: swap, and remove the third-party link.',
    detect(docs) {
      const hits = [];
      const link = /<link\b[^>]*href\s*=\s*["'][^"']*(?:fonts\.googleapis\.com|fonts\.gstatic\.com|use\.typekit\.net|fonts\.cdnfonts\.com|fast\.fonts\.net)[^"']*["'][^>]*>/gi;
      const css = /@import\s+(?:url\(\s*)?["']?[^"')\s]*(?:fonts\.googleapis\.com|fonts\.gstatic\.com|use\.typekit\.net|fonts\.cdnfonts\.com|fast\.fonts\.net)[^"')\s]*|url\(\s*["']?https?:\/\/[^"')\s]*(?:fonts\.gstatic\.com|use\.typekit\.net|fonts\.cdnfonts\.com|fast\.fonts\.net)/gi;
      for (const doc of docs) {
        for (const match of findAll(doc.text, link, 4)) hits.push(ev(doc, match.index, 'third-party font <link>'));
        for (const match of findAll(doc.text, css, 4)) hits.push(ev(doc, match.index, 'third-party font @import'));
      }
      return hits;
    }
  },
  {
    index: 4,
    id: 'sms-missing-consent',
    title: 'Phone field without SMS consent language',
    area: 'Messaging consent',
    severity: 'high',
    weight: 8,
    surface: 'a form with a phone or SMS field',
    exposure: 'TCPA damages run from $500 to $1,500 per text, per person, and are recoverable by a class.',
    why: 'A phone field, an OTP form or an SMS opt-in collects a number and there is no explicit consent disclosure: what will be sent, how often, that message and data rates apply, and how to stop.',
    fix: 'Add an unchecked consent checkbox with the full disclosure — what is sent, that consent is not a condition of purchase, that message and data rates may apply, and how to reply STOP — and keep a timestamped record of each opt-in.',
    detect(docs) {
      const hits = [];
      for (const doc of docs) {
        if (!isMarkup(doc)) continue;
        for (const match of findAll(doc.text, /<input\b[^>]*>/gi, 40)) {
          const tag = match.text;
          const isTel = /type\s*=\s*["']?tel/i.test(tag) || /\b(?:phone|mobile|cell|sms)/i.test(tag);
          if (!isTel) continue;
          const formStart = doc.text.lastIndexOf('<form', match.index);
          const formEnd = doc.text.indexOf('</form>', match.index);
          const from = formStart !== -1 && formEnd !== -1 ? formStart : Math.max(0, match.index - 1400);
          const to = formStart !== -1 && formEnd !== -1 ? formEnd + 7 : Math.min(doc.text.length, match.index + 1400);
          const scope = doc.text.slice(from, to);
          if (CONSENT_TEXT.test(scope) || CONSENT_FIELD.test(scope)) continue;
          hits.push(ev(doc, match.index, 'phone or SMS field without consent language'));
        }
      }
      return hits;
    }
  },
  {
    index: 5,
    id: 'supabase-open-rls',
    title: 'Supabase client with no row-level security',
    area: 'Data access',
    severity: 'high',
    weight: 9,
    surface: 'a project that talks to Supabase from the browser',
    exposure: 'An anon key plus a table without RLS policy is a public read/write API for every row, and CCPA treats the leak as a breach.',
    why: 'The client queries Supabase, but nothing in the project enables row-level security or creates a policy. The anon key is public by design, so the database is only as private as its policies.',
    fix: 'Run alter table <name> enable row level security; on every table, add a policy per operation scoped to auth.uid(), keep the service-role key on the server only, and test each table with the anon key.',
    detect(docs) {
      let client = null;
      let serviceRole = null;
      for (const doc of docs) {
        if (!client && (isMarkup(doc) || isScript(doc))) {
          const match = findAll(doc.text, SUPABASE, 1)[0];
          if (match) client = ev(doc, match.index, 'Supabase client');
        }
        if (!serviceRole && (isMarkup(doc) || isScript(doc))) {
          const match = findAll(doc.text, SERVICE_ROLE, 1)[0];
          if (match) serviceRole = ev(doc, match.index, 'service-role key in client code');
        }
      }
      if (!client && !serviceRole) return null;
      const policy = docs.find((doc) => RLS.test(doc.text));
      if (serviceRole) return client ? [serviceRole, client] : [serviceRole];
      if (policy) return [];
      return [client];
    }
  },
  {
    index: 6,
    id: 'coppa-age-gate',
    title: "Children's product with no age gate",
    area: 'Children’s data',
    severity: 'high',
    weight: 8,
    surface: 'a product written for children, families, classrooms or games',
    exposure: 'COPPA penalties run to $51,744 per violation, per child, per day.',
    why: 'The page is written for children — kids, classroom, under 13, bedtime stories — and it collects data with no age gate, no parental consent and no notice about what is collected from a child.',
    fix: 'Ask for a birth year before collecting anything, block the flow under 13, and for the under-13 path collect verifiable parental consent plus a guardian email. Keep the data minimal and never serve behavioural ads.',
    detect(docs) {
      const kid = [];
      const data = [];
      for (const doc of docs) {
        if (!isMarkup(doc)) continue;
        const match = findAll(doc.text, KID_CONTEXT, 1)[0] || findAll(doc.filename, KID_CONTEXT, 1)[0];
        if (!match) continue;
        kid.push(ev(doc, match.index, 'written for children'));
        if (/<form\b|<input\b/i.test(doc.text)) data.push(ev(doc, 0, 'form on a children’s page'));
        const analytic = findAll(doc.text, ANALYTICS, 1)[0];
        if (analytic) data.push(ev(doc, analytic.index, 'analytics on a children’s page'));
      }
      for (const doc of docs) {
        if (!isScript(doc) || isMarkup(doc)) continue;
        if (!KID_CONTEXT.test(doc.filename)) continue;
        if (AUTH.test(doc.text) || ANALYTICS.test(doc.text)) data.push(ev(doc, 0, 'child-facing script with accounts or analytics'));
      }
      if (!kid.length) return null;
      if (docs.some((doc) => AGE_GATE.test(doc.text))) return [];
      return [...kid.slice(0, 2), ...data.slice(0, 2)];
    }
  },
  {
    index: 7,
    id: 'unthrottled-auth-sms',
    title: 'OTP or SMS endpoint with no rate limit',
    area: 'Endpoint abuse',
    severity: 'high',
    weight: 9,
    surface: 'a server route that sends an OTP or an SMS, or verifies a code',
    exposure: 'SMS pumping turns an unthrottled code endpoint into a five-figure bill in an afternoon.',
    why: 'The project defines its own route for sending or verifying codes, and nothing in it limits how often a single number, IP or session can call it.',
    fix: 'Rate limit per phone number, per IP and per session with a short window, return 429 with a retry-after, require a server-side challenge before dispatch, and alert on a spend spike.',
    detect(docs) {
      const endpoints = [];
      const route = /(?:app|router|server|api|route|handler)\.(?:post|get|put|patch)\s*\(\s*[`'"]\/?[^`'"]*(?:otp|verify|sms|code|login|signin|sign-in|signup|register|2fa|mfa|reset|password|verification)[^`'"]*[`'"]/i;
      for (const doc of docs) {
        if (!isScript(doc) || isMarkup(doc)) continue;
        const match = findAll(doc.text, route, 1)[0];
        if (match) {
          endpoints.push(ev(doc, match.index, 'code or SMS route'));
          continue;
        }
        if (/export\s+(?:async\s+)?function\s+(?:POST|GET)\b|export\s+default\s+(?:async\s+)?function\s+(?:handler|POST)/.test(doc.text)) {
          if (/(?:otp|verify|sms|code|login|2fa|mfa|password)/i.test(doc.filename)) endpoints.push(ev(doc, 0, 'route handler for a code endpoint'));
        }
      }
      if (!endpoints.length) return null;
      if (docs.some((doc) => RATE_LIMIT.test(doc.text))) return [];
      return endpoints.slice(0, 4);
    }
  },
  {
    index: 8,
    id: 'missing-spend-cap-hint',
    title: 'Deploy config with no spending cap or DDoS note',
    area: 'Cloud spend',
    severity: 'low',
    weight: 3,
    surface: 'a project that ships with a hosting or serverless config',
    exposure: 'A traffic spike or a scraping loop on metered functions is billed to the owner with no ceiling.',
    why: 'The project carries a deploy config, and nothing in the repository records a budget, a usage cap, a concurrency limit, rate limiting or a WAF. This one is a reminder: the control usually lives in the provider dashboard.',
    fix: 'Set a hard spending limit and an alert in the host’s billing settings, cap function concurrency and max duration, put the CDN or WAF in front of the API, and write the chosen limits into the deploy config.',
    detect(docs) {
      const configs = docs.filter((doc) => DEPLOY_CONFIG.test(baseName(doc)));
      if (!configs.length) return null;
      if (configs.some((doc) => SPEND_CAP.test(doc.text))) return [];
      return configs.slice(0, 3).map((doc) => ev(doc, 0, 'deploy config without a spend or rate note'));
    }
  },
  {
    index: 9,
    id: 'biometric-consent',
    title: 'Camera or face scan with no written consent',
    area: 'Biometrics',
    severity: 'high',
    weight: 7,
    surface: 'a flow that opens the camera for a face scan, identity check or gesture control',
    exposure: 'BIPA allows $1,000 per negligent and $5,000 per intentional violation, with no proof of harm required.',
    why: 'The interface starts a camera for a face scan, facial landmarks or biometric matching, and there is no consent notice, no retention statement and no written release.',
    fix: 'Show a consent screen before the camera starts: what is captured, what is measured, whether the image is stored or processed on device, how long it is kept and how it is deleted. Record the consent and offer a non-biometric path.',
    detect(docs) {
      const flows = [];
      for (const doc of docs) {
        if (!isMarkup(doc) && !isScript(doc)) continue;
        const strong = findAll(doc.text, BIOMETRIC_STRONG, 1)[0] || findAll(doc.text, BIOMETRIC_CAMEL, 1)[0];
        if (strong) {
          flows.push(ev(doc, strong.index, 'biometric or face-scan flow'));
          continue;
        }
        const camera = findAll(doc.text, CAMERA, 1)[0];
        if (!camera) continue;
        const window = doc.text.slice(Math.max(0, camera.index - 400), camera.index + 400);
        if (/\bface|selfie|scan\s+your|verify\s+your\s+identity|photo\s+of\s+yourself|gesture\b/i.test(window)) {
          flows.push(ev(doc, camera.index, 'camera opened for a face or identity check'));
        }
      }
      if (!flows.length) return null;
      if (docs.some((doc) => BIOMETRIC_CONSENT.test(doc.text))) return [];
      return flows.slice(0, 3);
    }
  },
  {
    index: 10,
    id: 'chatbot-policy-disclaimer',
    title: 'AI chat widget with no policy disclaimer',
    area: 'AI disclosure',
    severity: 'medium',
    weight: 5,
    surface: 'a chat widget backed by a language model',
    exposure: 'A model that invents a refund, a delivery date or a legal term is a statement the business has to honour.',
    why: 'An AI-backed chat widget is on the page with no visible note that the answers are automated, may be wrong, and are not the contract. The widget is where customers quote the business back to itself.',
    fix: 'Put a persistent line under the composer — automated assistant, answers may be inaccurate, policies in the help centre apply — link the policy page, escalate refund and legal questions to a human, and log the answers the widget gives.',
    detect(docs) {
      let api = null;
      let ui = null;
      let copy = null;
      for (const doc of docs) {
        if (!api && isScript(doc) && !isMarkup(doc)) {
          const match = findAll(doc.text, AI_API, 1)[0];
          if (match) api = ev(doc, match.index, 'model call in the app');
        }
        if (!ui && isMarkup(doc)) {
          const match = findAll(doc.text, CHAT_UI, 1)[0];
          if (match) ui = ev(doc, match.index, 'chat or assistant UI');
        }
        if (!copy && isMarkup(doc)) {
          const match = findAll(doc.text, CHAT_COPY, 1)[0];
          if (match) copy = ev(doc, match.index, 'chat copy on the page');
        }
      }
      if (!api || (!ui && !copy)) return null;
      if (docs.some((doc) => CHAT_DISCLAIMER.test(doc.text))) return [];
      return [api, ui || copy];
    }
  }
];

export const SECURITY_CHECK_IDS = SECURITY_CHECKS.map((check) => check.id);

export function getSecurityCheck(id) {
  return SECURITY_CHECKS.find((check) => check.id === id) || null;
}

/** The ten points as documentation rows. */
export function securityChecklist() {
  return SECURITY_CHECKS.map((check) => ({
    index: check.index,
    id: check.id,
    title: check.title,
    area: check.area,
    severity: check.severity,
    weight: check.weight,
    surface: check.surface,
    exposure: check.exposure,
    why: check.why,
    fix: check.fix
  }));
}

export const gradeFor = (score) =>
  score >= 97 ? 'A+' : score >= 93 ? 'A' : score >= 85 ? 'B' : score >= 75 ? 'C' : score >= 60 ? 'D' : 'F';

/**
 * Run the ten checks over parsed documents.
 *
 * @param {Array<{text: string, filename: string, starts?: number[], securityOnly?: boolean}>} docs
 */
export function runSecurityAudit(docs) {
  const points = [];
  for (const check of SECURITY_CHECKS) {
    let evidence = null;
    let error = null;
    try {
      evidence = check.detect(docs);
    } catch (failure) {
      evidence = null;
      error = failure && failure.message ? failure.message : String(failure);
    }
    const status = error ? 'n/a' : evidence === null ? 'n/a' : evidence.length ? 'fail' : 'pass';
    points.push({
      index: check.index,
      id: check.id,
      title: check.title,
      area: check.area,
      severity: check.severity,
      weight: check.weight,
      status,
      exposure: check.exposure,
      why: check.why,
      fix: check.fix,
      evidence: status === 'fail' ? evidence : [],
      reason: status === 'n/a' ? (error ? `Check could not run: ${error}` : `No ${check.surface} found in this project.`) : null
    });
  }

  let penalty = 0;
  for (const point of points) {
    if (point.status !== 'fail') continue;
    const hits = Math.max(1, point.evidence.length || 1);
    penalty += point.weight * Math.min(1.5, 0.6 + 0.18 * (hits - 1));
  }
  const score = Math.max(0, Math.min(100, Math.round(100 - penalty)));
  const failed = points.filter((point) => point.status === 'fail');
  const summary = {
    points: points.length,
    failed: failed.length,
    passed: points.filter((point) => point.status === 'pass').length,
    notApplicable: points.filter((point) => point.status === 'n/a').length,
    failedIds: failed.map((point) => point.id),
    critical: failed.filter((point) => point.severity === 'critical').length
  };

  return {
    ok: true,
    score,
    grade: gradeFor(score),
    passed: failed.length === 0,
    threshold: 100,
    points,
    summary,
    topFixes: failed.slice(0, 5).map((point) => ({ id: point.id, title: point.title, fix: point.fix })),
    stats: { files: docs.length, checksRun: SECURITY_CHECKS.length, durationMs: 0 }
  };
}

/* ------------------------------------------------------------------- inputs */

function docFrom(text, filename) {
  return { text: String(text ?? ''), filename, starts: lineStarts(String(text ?? '')) };
}

/** Audit one source string. */
export function auditSecuritySource(code, options = {}) {
  const text = String(code ?? '');
  if (!text.trim()) {
    return {
      ok: false,
      error: 'Empty input: pass HTML, JSX or source to audit.',
      score: null,
      grade: null,
      passed: null,
      points: [],
      summary: { points: 0, failed: 0, passed: 0, notApplicable: 0, failedIds: [], critical: 0 }
    };
  }
  const report = runSecurityAudit([docFrom(text, options.filename || 'input.html')]);
  report.stats.bytes = Buffer.byteLength(text);
  return report;
}

function walk(dir, collected) {
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    if (collected.length >= MAX_FILES) return;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name) || entry.name.startsWith('.')) continue;
      walk(full, collected);
    } else if (entry.isFile()) {
      const lower = entry.name.toLowerCase();
      if (SECURITY_EXTENSIONS.some((ext) => lower.endsWith(ext)) || lower === 'dockerfile') collected.push(full);
    }
  }
}

function readDocs(files, root) {
  const docs = [];
  for (const file of files) {
    let text;
    try {
      if (fs.statSync(file).size > MAX_BYTES) continue;
      text = fs.readFileSync(file, 'utf8');
    } catch {
      continue;
    }
    docs.push(docFrom(text, path.relative(root, file) || path.basename(file)));
  }
  return docs;
}

/** Audit a directory, a list of files, or a source string. */
export function auditSecurityTarget(target, options = {}) {
  if (target && typeof target === 'object' && Array.isArray(target.files)) {
    const docs = target.files
      .filter((file) => file && file.content != null)
      .map((file) => docFrom(file.content, file.path || file.relPath || 'file'));
    return runSecurityAudit(docs);
  }
  const raw = typeof target === 'string' ? target : '';
  const looksLikePath = raw.length < 4096 && !raw.includes('\n') && fs.existsSync(raw);
  if (!looksLikePath) return auditSecuritySource(raw, options);
  const stat = fs.statSync(raw);
  if (stat.isFile()) {
    const docs = readDocs([raw], path.dirname(raw));
    return runSecurityAudit(docs);
  }
  const files = [];
  walk(raw, files);
  const report = runSecurityAudit(readDocs(files, raw));
  report.stats.root = path.resolve(raw);
  report.stats.filesScanned = files.length;
  return report;
}

/* ------------------------------------------------------------------ reports */

const STATUS = { fail: 'FAIL', pass: 'pass', 'n/a': 'n/a' };

/** Markdown report for a chat or a pull request. */
export function formatSecurityReport(report) {
  if (!report.ok) return `UNSLOPME SECURITY: ${report.error}`;
  const lines = [];
  lines.push(`# Security and privacy audit — ${report.score}/100 (${report.grade}) ${report.passed ? 'PASS' : 'FAIL'}`);
  lines.push('');
  lines.push(
    `${report.summary.points} checks · ${report.summary.failed} failed · ${report.summary.passed} passed · ${report.summary.notApplicable} not applicable`
  );
  lines.push('');
  lines.push('| # | Check | Status | Severity | Area | First evidence |');
  lines.push('| - | - | - | - | - | - |');
  for (const point of report.points) {
    const first = point.evidence[0];
    lines.push(
      `| ${point.index} | ${point.title} | ${point.status === 'fail' ? '**FAIL**' : STATUS[point.status]} | ${point.severity} | ${point.area} | ${
        first ? `${first.file}:${first.line}` : ''
      } |`
    );
  }
  const fixes = report.points.filter((point) => point.status === 'fail');
  if (fixes.length) {
    lines.push('', '## Fixes');
    for (const point of fixes) {
      lines.push('', `**${point.index}. ${point.title}** — ${point.exposure}`, '', point.fix);
      for (const entry of point.evidence.slice(0, 3)) lines.push(`- \`${entry.file}:${entry.line}\` ${entry.note}: ${entry.snippet}`);
    }
  }
  const skipped = report.points.filter((point) => point.status === 'n/a');
  if (skipped.length) {
    lines.push('', '## Not applicable');
    for (const point of skipped) lines.push(`- ${point.title} — ${point.reason}`);
  }
  return lines.join('\n');
}

export default {
  SECURITY_CHECKS,
  SECURITY_CHECK_IDS,
  getSecurityCheck,
  securityChecklist,
  runSecurityAudit,
  auditSecuritySource,
  auditSecurityTarget,
  formatSecurityReport
};
