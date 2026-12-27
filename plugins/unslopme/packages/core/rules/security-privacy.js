/**
 * The 10-point security and privacy audit.
 *
 * These are not design opinions. Every one of the ten is a defect that has
 * cost real teams money: a missing privacy policy (CCPA statutory damages),
 * a provider key shipped in the bundle, an SMS form without TCPA consent, a
 * Supabase table with row-level security switched off, children's data with no
 * age gate, an unthrottled OTP endpoint, a third-party font CDN, a serverless
 * deploy with no spending cap, a face scan with no written consent, and an AI
 * chat widget that answers policy questions it should not.
 *
 * Each rule reports one of three states:
 *
 *   fail  the surface exists and the control is missing — a finding
 *   pass  the surface exists and the control is present
 *   n/a   the surface is not in this project, so the rule does not apply
 *
 * `n/a` is what keeps the audit honest: a static marketing page has no SMS
 * endpoint to throttle, and saying so is more useful than a green tick.
 */

import { createFinding } from '../lib/findings.js';
import { buildLineIndex, lineAt, excerpt, squish } from '../lib/text.js';
import { TOOL_NAME, VERSION } from '../lib/constants.js';

const CLIENT_KINDS = new Set(['markup', 'component', 'style', 'script']);

/** Files that can ship to a browser. Docs and data files are excluded. */
export function clientFiles(ctx) {
  return (ctx.files || []).filter((file) => CLIENT_KINDS.has(file.kind));
}

/** Markup documents the tokenizer already understood. */
function documents(ctx) {
  return ctx.documents || [];
}

function lineStartsOf(file) {
  return file.lineStarts || buildLineIndex(file.content);
}

/** One evidence record, with a line number and a short excerpt. */
export function evidenceAt(file, index, note, radius = 64) {
  return {
    file: file.label,
    line: lineAt(lineStartsOf(file), index) + (file.lineOffset || 0),
    snippet: squish(excerpt(file.content, index, radius)),
    value: note,
  };
}

/** Every match of a global regex, with an index, capped for safety. */
function matches(text, pattern, cap = 40) {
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
 * A match that carries regular-expression syntax is a pattern definition in a
 * detector, not a live call in the app: `signInWith(?:Password|Otp)`,
 * `face\\s*scan` and `service[_-]?role` are how a scanner describes a signal,
 * never what a page does. Parentheses alone are not a tell — `createClient(` is
 * ordinary code — so only escapes, non-capturing groups, character classes and
 * alternation mark a pattern. This keeps the audit readable when it is pointed
 * at a linter.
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

/* ------------------------------------------------------------------ signals */

const ANALYTICS =
  /googletagmanager\.com|google-analytics\.com|\bgtag\s*\(|plausible\.io|usefathom\.com|posthog\.(?:com|init)|mixpanel\.(?:com|init)|segment\.(?:com|io|init)|amplitude\.(?:com|init)|hotjar\.com|clarity\.ms|["']matomo|["']umami|@vercel\/analytics|\/insights\/script\.js/i;

const AUTH =
  /supabase\.auth|@supabase\/supabase-js|firebase\/auth|getAuth\s*\(|signInWith(?:Password|Otp|Popup|Redirect)|["']next-auth|NextAuth\s*\(|["']@clerk\/|["']@auth0|["']auth0-js|passport\.|["']bcrypt["']|["']jsonwebtoken["']|jwt\.sign/i;

const PAYMENT = /js\.stripe\.com|stripe\.com\/v1|@stripe\/|checkout\.sessions?\.create|paypal\.com\/sdk|["']razorpay|paddle\.com\/sdk/i;

const PRIVACY_HREF = /(?:href|to|action)\s*=\s*["'`{][^"'`}]*\b(?:privacy|privacidad|gizlilik|datenschutz|confidentialite|rgpd|privacidade)\b/i;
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
  /openai|anthropic|chat\/completions|chat\.completions|\/api\/chat|streamText|generateText|useChat|\bllm\b|gpt-4|gpt-4o|gpt-3\.5|claude-[a-z0-9]|gemini-[a-z0-9]|mistral|cohere|langchain|@ai-sdk|vercel\/ai/i;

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

/** Secrets that should never reach a browser bundle. */
const SECRET_PATTERNS = [
  { label: 'Google API key (AIza…)', re: /\bAIza[0-9A-Za-z_-]{30,}\b/g },
  { label: 'OpenAI or Stripe secret key (sk-…)', re: /\bsk-(?:proj-|live-|test-|ant-)?[0-9A-Za-z_-]{20,}\b/g },
  { label: 'GitHub token', re: /\bghp_[0-9A-Za-z]{30,}\b|\bgithub_pat_[0-9A-Za-z_]{20,}\b/g },
  { label: 'Slack token', re: /\bxox[abposr]-[0-9A-Za-z-]{10,}\b/g },
  { label: 'AWS access key id', re: /\bAKIA[0-9A-Z]{16}\b/g },
  { label: 'Private key block', re: /-----BEGIN (?:RSA |EC |OPENSSH |PGP )?PRIVATE KEY-----/g },
  {
    label: 'Secret behind a public env prefix',
    re: /\b(?:NEXT_PUBLIC|VITE|PUBLIC|REACT_APP|NUXT_PUBLIC|EXPO_PUBLIC|GATSBY|SVELTE_PUBLIC)_[A-Z0-9_]*(?:SECRET|PRIVATE|SERVICE_ROLE|PASSWORD|TOKEN|API_KEY)[A-Z0-9_]*/g,
  },
];

const PLACEHOLDER = /x{6,}|\.{3,}|YOUR[_A-Z]*|EXAMPLE|PLACEHOLDER|REDACTED|DUMMY|SAMPLE|FAKE|CHANGEME|<[a-z]+>/i;

/* ------------------------------------------------------------------- rules */

/**
 * The ten points. Each detector returns `null` when the surface is absent,
 * otherwise the evidence for a failure, or an empty array for a pass.
 */
export const SECURITY_POINTS = [
  {
    index: 1,
    id: 'missing-privacy-policy',
    title: 'No privacy policy where data is collected',
    area: 'Privacy notice',
    category: 'privacy',
    severity: 'high',
    weight: 9,
    surface: 'Any page with a form, an account, analytics or a payment link.',
    exposure: 'CCPA and CPRA statutory damages run to $2,500 per violation, and a settlement has been priced per download.',
    description:
      'The interface collects an email, a password, a phone number or a payment, or it loads analytics, and no privacy policy is reachable from it. The policy is the one page a regulator asks for first.',
    fix:
      'Publish a privacy policy page and link it in the footer of every page and beside every form. Name what is collected, why, who it is shared with, how long it is kept, and how a person asks for deletion.',
    detect(ctx) {
      const signals = [];
      const privacy = [];

      for (const file of clientFiles(ctx)) {
        if (PRIVACY_FILE.test(file.relPath)) privacy.push(evidenceAt(file, 0, 'privacy policy page', 40));
        if (file.kind !== 'markup' && file.kind !== 'component') continue;
        for (const match of matches(file.content, PRIVACY_HREF, 6)) {
          privacy.push(evidenceAt(file, match.index, 'privacy policy link'));
        }
        for (const match of matches(file.content, PRIVACY_TEXT, 4)) {
          privacy.push(evidenceAt(file, match.index, 'privacy policy link text'));
        }
      }

      for (const doc of documents(ctx)) {
        const file = doc.file;
        const form = doc.elements.find((element) => element.name === 'form');
        if (form) signals.push(evidenceAt(file, form.start, '<form> collects input'));
        const field = doc.elements.find(
          (element) =>
            element.name === 'input' &&
            /^(?:email|password|tel|text|number)$/i.test(element.attrs.type || '') &&
            !/hidden/i.test(element.attrs.type || ''),
        );
        if (!form && field) signals.push(evidenceAt(file, field.start, 'input collects user data'));
        for (const match of matches(file.content, ANALYTICS, 2)) {
          signals.push(evidenceAt(file, match.index, 'analytics or tag manager'));
        }
        for (const match of matches(file.content, AUTH, 2)) {
          signals.push(evidenceAt(file, match.index, 'account or auth surface'));
        }
        for (const match of matches(file.content, PAYMENT, 2)) {
          signals.push(evidenceAt(file, match.index, 'payment surface'));
        }
      }
      for (const file of clientFiles(ctx)) {
        if (file.kind === 'script' && AUTH.test(file.content)) {
          const match = matches(file.content, AUTH, 1)[0];
          if (match) signals.push(evidenceAt(file, match.index, 'account or auth surface'));
        }
      }

      if (!signals.length) return null;
      if (privacy.length) return [];
      const seen = new Set();
      return signals
        .filter((entry) => {
          const key = `${entry.file}:${entry.value}`;
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        })
        .slice(0, 6);
    },
  },
  {
    index: 2,
    id: 'frontend-api-key-leak',
    title: 'Provider key exposed in front-end code',
    area: 'Secrets',
    category: 'security',
    severity: 'critical',
    weight: 12,
    surface: 'Markup, components, styles and scripts that ship to the browser.',
    exposure: 'A leaked key is billed to the owner within minutes, and every key in a public bundle is public.',
    description:
      'A provider key — Gemini, OpenAI, Stripe, GitHub, Slack, AWS, or a private key block — appears in code that ships to the browser, or a secret is read through a public environment prefix such as NEXT_PUBLIC_ or VITE_.',
    fix:
      'Move the call behind a server route and keep the key in a server-only environment variable. Revoke the exposed key now, then restrict the new one to the server IPs or an HTTP referrer where the provider allows it.',
    detect(ctx) {
      const hits = [];
      for (const file of clientFiles(ctx)) {
        for (const pattern of SECRET_PATTERNS) {
          for (const match of matches(file.content, pattern.re, 4)) {
            if (PLACEHOLDER.test(match.text)) continue;
            hits.push(evidenceAt(file, match.index, pattern.label));
          }
        }
      }
      return hits;
    },
  },
  {
    index: 3,
    id: 'third-party-font-cdn',
    title: 'Fonts loaded from a third-party CDN',
    area: 'Third-party requests',
    category: 'privacy',
    severity: 'medium',
    weight: 5,
    surface: 'Any document or stylesheet that loads a web font.',
    exposure: 'A German court held that shipping a visitor’s IP address to Google Fonts without consent is unlawful; damages letters followed.',
    description:
      'A `<link>` or `@import` pulls fonts from fonts.googleapis.com, fonts.gstatic.com, Adobe Fonts or another third-party host. Every visitor’s IP address and user agent leaves your domain before the page renders.',
    fix:
      'Download the WOFF2 files you use, subset them to the characters you need, serve them from your own domain with `font-display: swap` and a long cache header, and remove the third-party `<link>`.',
    detect(ctx) {
      const hits = [];
      const linkPattern =
        /<link\b[^>]*href\s*=\s*["'][^"']*(?:fonts\.googleapis\.com|fonts\.gstatic\.com|use\.typekit\.net|fonts\.cdnfonts\.com|fast\.fonts\.net)[^"']*["'][^>]*>/gi;
      const cssPattern =
        /@import\s+(?:url\(\s*)?["']?[^"')\s]*(?:fonts\.googleapis\.com|fonts\.gstatic\.com|use\.typekit\.net|fonts\.cdnfonts\.com|fast\.fonts\.net)[^"')\s]*|url\(\s*["']?https?:\/\/(?:fonts\.gstatic\.com|use\.typekit\.net|fonts\.cdnfonts\.com|fast\.fonts\.net)/gi;
      for (const file of clientFiles(ctx)) {
        for (const match of matches(file.content, linkPattern, 4)) hits.push(evidenceAt(file, match.index, 'third-party font <link>'));
        for (const match of matches(file.content, cssPattern, 4)) hits.push(evidenceAt(file, match.index, 'third-party font @import'));
      }
      return hits;
    },
  },
  {
    index: 4,
    id: 'sms-missing-consent',
    title: 'Phone field without SMS consent language',
    area: 'Messaging consent',
    category: 'privacy',
    severity: 'high',
    weight: 8,
    surface: 'Any form with a phone or SMS field.',
    exposure: 'TCPA damages run from $500 to $1,500 per text, per person, and are recoverable by a class.',
    description:
      'A phone field, an OTP form or an SMS opt-in collects a number and there is no explicit consent disclosure: what will be sent, how often, that message and data rates apply, and how to stop.',
    fix:
      'Add an unchecked consent checkbox with the full disclosure — “I agree to receive recurring automated text messages from <brand> at the number provided. Consent is not a condition of purchase. Message and data rates may apply. Reply STOP to opt out, HELP for help.” — and keep a timestamped record of each opt-in.',
    detect(ctx) {
      const hits = [];
      for (const doc of documents(ctx)) {
        const file = doc.file;
        const fields = doc.elements.filter(
          (element) =>
            element.name === 'input' &&
            ((element.attrs.type || '').toLowerCase() === 'tel' ||
              /phone|mobile|cell|sms/i.test(
                `${element.attrs.name || ''} ${element.attrs.id || ''} ${element.attrs.placeholder || ''}`,
              )),
        );
        if (!fields.length) continue;
        const content = file.content;
        const hasConsentField = CONSENT_FIELD.test(content);
        for (const field of fields) {
          let scope = content;
          let scopeStart = field.start;
          const form = (() => {
            let node = field.parentNode;
            while (node && node.name !== 'form') node = node.parentNode;
            return node;
          })();
          if (form && form.innerEnd != null) {
            scope = content.slice(form.innerStart, form.innerEnd);
            scopeStart = form.innerStart;
          } else {
            const from = Math.max(0, field.start - 1400);
            const to = Math.min(content.length, field.start + 1400);
            scope = content.slice(from, to);
            scopeStart = from;
          }
          if (CONSENT_TEXT.test(scope) || CONSENT_FIELD.test(scope) || (hasConsentField && CONSENT_TEXT.test(scope))) continue;
          hits.push(evidenceAt(file, field.start, 'phone or SMS field without consent language'));
          void scopeStart;
        }
      }
      return hits;
    },
  },
  {
    index: 5,
    id: 'supabase-open-rls',
    title: 'Supabase client with no row-level security',
    area: 'Data access',
    category: 'security',
    severity: 'high',
    weight: 9,
    surface: 'A project that talks to Supabase from the browser.',
    exposure: 'An anon key plus a table without RLS policy is a public read/write API for every row, and CCPA treats the leak as a breach.',
    description:
      'The client queries Supabase, but nothing in the project enables row-level security or creates a policy. The anon key is public by design, so the database is only as private as its policies.',
    fix:
      'Run `alter table <name> enable row level security;` on every table, add a policy per operation scoped to `auth.uid()`, keep the service-role key on the server only, and check each table with the anon key before shipping.',
    detect(ctx) {
      let client = null;
      let serviceRole = null;
      for (const file of clientFiles(ctx)) {
        if (!['script', 'component', 'markup'].includes(file.kind)) continue;
        if (!client && SUPABASE.test(file.content)) {
          const match = matches(file.content, SUPABASE, 1)[0];
          if (match) client = evidenceAt(file, match.index, 'Supabase client');
        }
        const role = matches(file.content, SERVICE_ROLE, 1)[0];
        if (role && !serviceRole) serviceRole = evidenceAt(file, role.index, 'service-role key in client code');
      }
      if (!client && !serviceRole) return null;
      const policy = (ctx.files || []).find((file) => RLS.test(file.content));
      if (serviceRole) return client ? [serviceRole, client] : [serviceRole];
      if (policy) return [];
      return [client];
    },
  },
  {
    index: 6,
    id: 'coppa-age-gate',
    title: "Children's product with no age gate",
    area: 'Children’s data',
    category: 'privacy',
    severity: 'high',
    weight: 8,
    surface: 'A product written for children, families, classrooms or games.',
    exposure: 'COPPA penalties run to $51,744 per violation, per child, per day.',
    description:
      'The page is written for children — kids, classroom, under 13, bedtime stories — and it collects data with no age gate, no parental consent and no notice about what is collected from a child.',
    fix:
      'Ask for a birth year before collecting anything, block the flow under 13, and for the under-13 path collect verifiable parental consent plus a guardian email. Keep the child’s data minimal and never serve behavioural ads.',
    detect(ctx) {
      const kidEvidence = [];
      const dataSignals = [];
      for (const doc of documents(ctx)) {
        const file = doc.file;
        const kid =
          matches(file.content, KID_CONTEXT, 2)[0] ||
          matches(doc.meta?.title || '', KID_CONTEXT, 1)[0] ||
          matches(file.relPath, KID_CONTEXT, 1)[0];
        if (!kid) continue;
        kidEvidence.push(evidenceAt(file, kid.index, 'written for children'));
        if (doc.elements.some((element) => element.name === 'form' || element.name === 'input')) {
          dataSignals.push(evidenceAt(file, 0, 'form on a children’s page', 40));
        }
        const analytic = matches(file.content, ANALYTICS, 1)[0];
        if (analytic) dataSignals.push(evidenceAt(file, analytic.index, 'analytics on a children’s page'));
      }
      for (const file of clientFiles(ctx)) {
        if (file.kind !== 'script') continue;
        if (KID_CONTEXT.test(file.relPath) && (AUTH.test(file.content) || ANALYTICS.test(file.content))) {
          dataSignals.push(evidenceAt(file, 0, 'child-facing script with accounts or analytics', 40));
        }
      }
      if (!kidEvidence.length && !dataSignals.length) return null;
      const gated = (ctx.files || []).some((file) => AGE_GATE.test(file.content));
      if (gated) return [];
      if (!kidEvidence.length) return null;
      const hits = [...kidEvidence.slice(0, 2), ...dataSignals.slice(0, 2)];
      return hits.length ? hits : kidEvidence.slice(0, 2);
    },
  },
  {
    index: 7,
    id: 'unthrottled-auth-sms',
    title: 'OTP or SMS endpoint with no rate limit',
    area: 'Endpoint abuse',
    category: 'security',
    severity: 'high',
    weight: 9,
    surface: 'A server route that sends an OTP or an SMS, or that verifies a code.',
    exposure: 'SMS pumping turns an unthrottled code endpoint into a five-figure bill in an afternoon.',
    description:
      'The project defines its own route for sending or verifying codes, and nothing in it limits how often a single number, IP or session can call it.',
    fix:
      'Rate limit per phone number, per IP and per session with a short window (for example 5 sends per hour, 10 verifies per 10 minutes), return 429 with a retry-after, require a server-side challenge before dispatch, and alert on a spend spike.',
    detect(ctx) {
      const endpoints = [];
      const routePattern =
        /(?:app|router|server|api|route|handler)\.(?:post|get|put|patch)\s*\(\s*[`'"]\/?[^`'"]*(?:otp|verify|sms|code|login|signin|sign-in|signup|register|2fa|mfa|reset|password|verification)[^`'"]*[`'"]/i;
      for (const file of clientFiles(ctx)) {
        if (!['script', 'component'].includes(file.kind)) continue;
        const route = matches(file.content, routePattern, 1)[0];
        if (route) {
          endpoints.push(evidenceAt(file, route.index, 'code or SMS route'));
          continue;
        }
        if (/export\s+(?:async\s+)?function\s+(?:POST|GET)\b|export\s+default\s+(?:async\s+)?function\s+(?:handler|POST)/.test(file.content)) {
          if (/(?:otp|verify|sms|code|login|2fa|mfa|password)/i.test(file.relPath)) {
            endpoints.push(evidenceAt(file, 0, 'route handler for a code endpoint', 40));
          }
        }
      }
      if (!endpoints.length) return null;
      const limited = (ctx.files || []).some((file) => RATE_LIMIT.test(file.content));
      if (limited) return [];
      return endpoints.slice(0, 4);
    },
  },
  {
    index: 8,
    id: 'missing-spend-cap-hint',
    title: 'Deploy config with no spending cap or DDoS note',
    area: 'Cloud spend',
    category: 'security',
    severity: 'low',
    weight: 3,
    surface: 'A project that ships with a hosting or serverless config.',
    exposure: 'A traffic spike or a scraping loop on metered functions is billed to the owner with no ceiling.',
    description:
      'The project carries a deploy config, and nothing in the repository records a budget, a usage cap, a concurrency limit, rate limiting or a WAF. This one is a reminder rather than a defect: the control usually lives in the provider dashboard, not in the repository.',
    fix:
      'Set a hard spending limit and an alert in the host’s billing settings, cap function concurrency and max duration, put the CDN or WAF in front of the API, and write the chosen limits into the deploy config so the next person can see them.',
    detect(ctx) {
      const configs = (ctx.files || []).filter((file) => DEPLOY_CONFIG.test(file.relPath.split('/').pop() || ''));
      if (!configs.length) return null;
      const capped = configs.some((file) => SPEND_CAP.test(file.content));
      if (capped) return [];
      const hits = configs.slice(0, 3).map((file) => evidenceAt(file, 0, 'deploy config without a spend or rate note', 40));
      return hits;
    },
  },
  {
    index: 9,
    id: 'biometric-consent',
    title: 'Camera or face scan with no written consent',
    area: 'Biometrics',
    category: 'privacy',
    severity: 'high',
    weight: 7,
    surface: 'A flow that opens the camera for a face scan, identity check or gesture control.',
    exposure: 'BIPA allows $1,000 per negligent and $5,000 per intentional violation, with no proof of harm required.',
    description:
      'The interface starts a camera for a face scan, facial landmarks or biometric matching, and there is no consent notice, no retention statement and no written release.',
    fix:
      'Show a consent screen before the camera starts: what is captured, what is measured, whether the image is stored or processed on device, how long it is kept, and how it is deleted. Record the consent, and offer a non-biometric path.',
    detect(ctx) {
      const flows = [];
      for (const file of clientFiles(ctx)) {
        if (!['markup', 'component', 'script'].includes(file.kind)) continue;
        const strong = matches(file.content, BIOMETRIC_STRONG, 2)[0] || matches(file.content, BIOMETRIC_CAMEL, 2)[0];
        if (strong) {
          flows.push(evidenceAt(file, strong.index, 'biometric or face-scan flow'));
          continue;
        }
        const camera = matches(file.content, CAMERA, 1)[0];
        if (!camera) continue;
        const window = file.content.slice(Math.max(0, camera.index - 400), camera.index + 400);
        if (/\bface|selfie|scan\s+your|verify\s+your\s+identity|photo\s+of\s+yourself|gesture\b/i.test(window)) {
          flows.push(evidenceAt(file, camera.index, 'camera opened for a face or identity check'));
        }
      }
      if (!flows.length) return null;
      const consented = (ctx.files || []).some((file) => BIOMETRIC_CONSENT.test(file.content));
      if (consented) return [];
      return flows.slice(0, 3);
    },
  },
  {
    index: 10,
    id: 'chatbot-policy-disclaimer',
    title: 'AI chat widget with no policy disclaimer',
    area: 'AI disclosure',
    category: 'privacy',
    severity: 'medium',
    weight: 5,
    surface: 'A chat widget backed by a language model.',
    exposure: 'A model that invents a refund, a delivery date or a legal term is a statement the business has to honour.',
    description:
      'An AI-backed chat widget is on the page with no visible note that the answers are automated, may be wrong, and are not the contract. The widget is the place customers will quote back to you.',
    fix:
      'Put a persistent line under the composer — “Automated assistant. Answers may be inaccurate. Policies and prices in the help centre apply.” — link the policy page, escalate refund and legal questions to a human, and log the answers the widget gives.',
    detect(ctx) {
      let api = null;
      let ui = null;
      for (const file of clientFiles(ctx)) {
        if (!api && ['script', 'component'].includes(file.kind)) {
          const match = matches(file.content, AI_API, 1)[0];
          if (match) api = evidenceAt(file, match.index, 'model call in the app');
        }
        if (!ui && ['markup', 'component'].includes(file.kind)) {
          const match = matches(file.content, CHAT_UI, 1)[0];
          if (match) ui = evidenceAt(file, match.index, 'chat or assistant UI');
        }
      }
      let copyHit = null;
      for (const doc of documents(ctx)) {
        const match = matches(doc.text?.text || '', CHAT_COPY, 1)[0];
        if (match) {
          copyHit = evidenceAt(doc.file, 0, 'chat copy on the page', 40);
          break;
        }
      }
      const widget = api && (ui || copyHit);
      if (!widget) return null;
      const disclaimer = (ctx.files || []).some((file) => CHAT_DISCLAIMER.test(file.content));
      if (disclaimer) return [];
      return [api, ui || copyHit].filter(Boolean);
    },
  },
];

export function securityRuleIds() {
  return SECURITY_POINTS.map((point) => point.id);
}

export function getSecurityPoint(id) {
  return SECURITY_POINTS.find((point) => point.id === id) || null;
}

/** Public, stable list for docs, MCP resources and the CLI index. */
export function listSecurityPoints() {
  return SECURITY_POINTS.map((point) => ({
    index: point.index,
    id: point.id,
    title: point.title,
    area: point.area,
    category: point.category,
    severity: point.severity,
    weight: point.weight,
    surface: point.surface,
    exposure: point.exposure,
    description: point.description,
    fix: point.fix,
  }));
}

function normaliseFilter(value) {
  if (!value) return null;
  const list = value instanceof Set ? [...value] : Array.isArray(value) ? value : String(value).split(',');
  const set = new Set(list.map((entry) => String(entry).trim()).filter(Boolean));
  return set.size ? set : null;
}

/**
 * Evaluate every point.
 *
 * @param {object} ctx project context from `loadProject` / `buildProject`
 * @param {{only?: string[]|string|Set, ignore?: string[]|string|Set}} [options]
 */
export function evaluateSecurityPoints(ctx, options = {}) {
  const only = normaliseFilter(options.only ?? options.securityOnly);
  const ignore = normaliseFilter(options.ignore) || new Set();
  const points = [];
  for (const point of SECURITY_POINTS) {
    if (only && !only.has(point.id)) continue;
    if (ignore.has(point.id)) continue;
    let hits = null;
    let error = null;
    try {
      hits = point.detect(ctx);
    } catch (failure) {
      hits = null;
      error = failure && failure.message ? failure.message : String(failure);
    }
    const status = error ? 'n/a' : hits === null ? 'n/a' : hits.length ? 'fail' : 'pass';
    points.push({
      index: point.index,
      id: point.id,
      title: point.title,
      area: point.area,
      category: point.category,
      severity: point.severity,
      weight: point.weight,
      status,
      exposure: point.exposure,
      description: point.description,
      fix: point.fix,
      evidence: status === 'fail' ? hits : [],
      reason:
        status === 'n/a'
          ? error
            ? `Check could not run: ${error}`
            : `No ${point.surface.charAt(0).toLowerCase()}${point.surface.slice(1)} found in this project.`
          : null,
    });
  }
  return points;
}

function findingFor(point) {
  return createFinding({
    id: point.id,
    title: point.title,
    category: point.category,
    severity: point.severity,
    weight: point.weight,
    message: point.description,
    fix: point.fix,
    evidence: point.evidence,
    count: point.evidence.length,
    source: 'security',
    tags: ['security', 'privacy', point.area],
    docs: 'security',
  });
}

/**
 * Run the ten points and return findings plus the point table.
 *
 * @param {object} ctx
 * @param {object} [options]
 */
export function runSecurityChecks(ctx, options = {}) {
  const points = evaluateSecurityPoints(ctx, options);
  const findings = points.filter((point) => point.status === 'fail').map(findingFor);
  return { points, findings };
}

/** Compact summary used inside the main audit report. */
export function summarizeSecurity(points) {
  const summary = { points: points.length, failed: 0, passed: 0, notApplicable: 0, failedIds: [], critical: 0 };
  for (const point of points) {
    if (point.status === 'fail') {
      summary.failed += 1;
      summary.failedIds.push(point.id);
      if (point.severity === 'critical') summary.critical += 1;
    } else if (point.status === 'pass') summary.passed += 1;
    else summary.notApplicable += 1;
  }
  return summary;
}

/**
 * The dedicated 10-point report used by `unslopme audit --security`,
 * `audit_security` (MCP) and `POST /audit/security`.
 *
 * @param {object} ctx
 * * @param {{threshold?: number, only?: string[], ignore?: string[], now?: number}} [options]
 */
export function auditSecurityContext(ctx, options = {}) {
  const started = Date.now();
  const threshold = Number.isFinite(options.threshold) ? options.threshold : 80;
  const points = evaluateSecurityPoints(ctx, options);
  const findings = points.filter((point) => point.status === 'fail').map(findingFor);

  let penalty = 0;
  for (const finding of findings) {
    const hits = Math.max(1, finding.count || 1);
    penalty += finding.weight * Math.min(1.5, 0.6 + 0.18 * (hits - 1));
  }
  const score = Math.max(0, Math.min(100, Math.round(100 - penalty)));
  const summary = summarizeSecurity(points);
  const grade = score >= 97 ? 'A+' : score >= 93 ? 'A' : score >= 85 ? 'B' : score >= 75 ? 'C' : score >= 60 ? 'D' : 'F';

  return {
    tool: TOOL_NAME,
    report: 'security',
    version: VERSION,
    target: ctx.target,
    targetKind: ctx.targetKind,
    generatedAt: new Date(options.now ?? Date.now()).toISOString(),
    score,
    grade,
    passed: summary.failed === 0,
    threshold,
    summary,
    points,
    findings,
    stats: {
      files: ctx.stats?.files ?? 0,
      documents: (ctx.documents || []).length,
      durationMs: Date.now() - started,
    },
  };
}
