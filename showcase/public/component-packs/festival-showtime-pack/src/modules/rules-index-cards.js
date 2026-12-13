import { define } from '../_kit.js';

/* 14 — Rules index cards
   Four numbered, colour-coded rule cards in a stack. Each carries a
   4px 5px solid shadow and opens one at a time with a measured reveal. */

export const meta = {
  slug: 'rules-index-cards',
  name: 'Rules index cards',
  group: 'Schedule & Rules',
  blurb: 'Four numbered rule cards with 4px 5px hard shadows, colour coding, and one-at-a-time measured expansion.',
  hint: 'open a card'
};

const RULES = [
  {
    n: '01', tone: 'lime', title: 'Eligibility',
    summary: 'Who can enter, and with what',
    items: ['Undergraduate and postgraduate students only.', 'Bring a physical college ID — no soft copies.', 'One team per college, per event.']
  },
  {
    n: '02', tone: 'pink', title: 'Submissions',
    summary: 'Tracks, drives and deadlines',
    items: ['Hand your track list to the rep at the briefing.', 'Label every drive with your entry code.', 'Audio only — no mixed media on the desk.']
  },
  {
    n: '03', tone: 'cyan', title: 'Conduct',
    summary: 'How the site stays open to everyone',
    items: ['No glass, flares or open flame on site.', 'Keep language and costumes programme-safe.', 'Organisers’ rulings are final on the night.']
  },
  {
    n: '04', tone: 'amber', title: 'Scoring',
    summary: 'Points, ties and the trophy',
    items: ['First place takes 25 points in a group event.', 'Two points for every entry you field.', 'Ties break on the most first places.']
  }
];

const cards = RULES.map(
  (rule, i) => `    <article class="fx-rl__card fx-rl__card--${rule.tone}${i === 0 ? ' is-open' : ''}" data-card>
      <button class="fx-rl__head" type="button" data-toggle aria-expanded="${i === 0 ? 'true' : 'false'}" aria-controls="fx-rl-body-${i}">
        <span class="fx-rl__n">${rule.n}</span>
        <span class="fx-rl__titleWrap">
          <span class="fx-rl__title">${rule.title}</span>
          <span class="fx-rl__summary">${rule.summary}</span>
        </span>
        <span class="fx-rl__mark" aria-hidden="true"></span>
      </button>
      <div class="fx-rl__body" id="fx-rl-body-${i}" data-body>
        <ul class="fx-rl__list">
${rule.items.map((item) => `          <li>${item}</li>`).join('\n')}
        </ul>
      </div>
    </article>`
).join('\n');

const html = `
<div class="fx-rl">
  <div class="fx-rl__headRow">
    <p class="fx-rl__kicker">RULES · FOUR CARDS</p>
    <p class="fx-rl__hint">OPEN ONE</p>
  </div>
${cards}
</div>
`;

const css = `
.fx-rl{position:relative;width:100%;height:100%;overflow:hidden;background:#0D1117;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;display:flex;flex-direction:column;
  padding:14px 18px 16px;gap:6px}
.fx-rl *,.fx-rl *::before,.fx-rl *::after{box-sizing:border-box}
.fx-rl__headRow{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:2px}
.fx-rl__kicker{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.24em;
  color:#8492A2}
.fx-rl__hint{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.16em;
  color:#5B6878}
.fx-rl__card{background:#141B24;border:1px solid rgba(233,239,246,.14);overflow:hidden;flex-shrink:0;
  transition:transform .2s}
.fx-rl__card--lime{box-shadow:4px 5px 0 #C8FF00}
.fx-rl__card--pink{box-shadow:4px 5px 0 #EC4899}
.fx-rl__card--cyan{box-shadow:4px 5px 0 #37E6D2}
.fx-rl__card--amber{box-shadow:4px 5px 0 #FFB347}
.fx-rl__card:hover{transform:translate(-1px,-1px)}
.fx-rl__head{appearance:none;width:100%;border:0;background:transparent;color:inherit;cursor:pointer;
  display:flex;align-items:center;gap:10px;padding:8px 10px;text-align:left}
.fx-rl__head:focus-visible{outline:2px solid currentColor;outline-offset:-3px}
.fx-rl__n{font-family:'Commit Mono',ui-monospace,monospace;font-size:10px;letter-spacing:.06em;
  width:20px;flex-shrink:0}
.fx-rl__card--lime .fx-rl__n{color:#C8FF00}
.fx-rl__card--pink .fx-rl__n{color:#EC4899}
.fx-rl__card--cyan .fx-rl__n{color:#37E6D2}
.fx-rl__card--amber .fx-rl__n{color:#FFB347}
.fx-rl__titleWrap{display:flex;flex-direction:column;gap:1px;min-width:0;flex:1}
.fx-rl__title{font-size:12.5px;font-weight:500;letter-spacing:-.01em}
.fx-rl__summary{font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.05em;
  color:#8492A2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-rl__mark{position:relative;width:10px;height:10px;flex-shrink:0}
.fx-rl__mark::before,.fx-rl__mark::after{content:'';position:absolute;background:#8492A2;transition:transform .25s,background .25s}
.fx-rl__mark::before{ left:0;top:4px;width:10px;height:1.5px}
.fx-rl__mark::after{ left:4px;top:0;width:1.5px;height:10px}
.fx-rl__card.is-open .fx-rl__mark::after{transform:scaleY(0)}
.fx-rl__card.is-open .fx-rl__mark::before{background:#E9EFF6}
.fx-rl__body{display:grid;grid-template-rows:0fr;transition:grid-template-rows .32s cubic-bezier(.2,.7,.2,1)}
.fx-rl__card.is-open .fx-rl__body{grid-template-rows:1fr}
.fx-rl__body > *{overflow:hidden}
.fx-rl__list{margin:0;padding:0 12px 0 40px;list-style:none;display:flex;flex-direction:column;gap:3px}
.fx-rl__list li{font-size:9px;line-height:1.45;color:#B3C0CF;position:relative}
.fx-rl__list li::before{content:'—';position:absolute;left:-12px;color:#5B6878}
.fx-rl__card.is-open .fx-rl__list{padding-bottom:10px}
@media (prefers-reduced-motion:reduce){
  .fx-rl__card,.fx-rl__body,.fx-rl__mark::before,.fx-rl__mark::after{transition:none}
}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col gap-1.5 overflow-hidden bg-[#0D1117] px-[18px] pb-4 pt-3.5 text-[#E9EFF6] font-sans">
  <div class="mb-0.5 flex items-baseline justify-between">
    <p class="m-0 font-mono text-[7px] tracking-[0.24em] text-[#8492A2]">RULES · FOUR CARDS</p>
    <p class="m-0 font-mono text-[6.5px] tracking-[0.16em] text-[#5B6878]">OPEN ONE</p>
  </div>
${RULES.map(
  (rule, i) => `  <article class="fx-rl__card fx-rl__card--${rule.tone} overflow-hidden border border-[rgba(233,239,246,0.14)] bg-[#141B24]${i === 0 ? ' is-open' : ''}" data-card>
    <button class="fx-rl__head flex w-full cursor-pointer appearance-none items-center gap-2.5 border-0 bg-transparent px-2.5 py-2 text-left text-inherit" type="button" data-toggle aria-expanded="${i === 0 ? 'true' : 'false'}">
      <span class="fx-rl__n w-5 shrink-0 font-mono text-[10px] tracking-[0.06em]">${rule.n}</span>
      <span class="flex min-w-0 flex-1 flex-col gap-px">
        <span class="text-[12.5px] font-medium tracking-[-0.01em]">${rule.title}</span>
        <span class="truncate font-mono text-[6.5px] tracking-[0.05em] text-[#8492A2]">${rule.summary}</span>
      </span>
      <span class="fx-rl__mark relative h-2.5 w-2.5 shrink-0" aria-hidden="true"></span>
    </button>
    <div class="fx-rl__body grid" data-body>
      <ul class="fx-rl__list m-0 list-none pb-0 pl-10 pr-3">
${rule.items.map((item) => `        <li>${item}</li>`).join('\n')}
      </ul>
    </div>
  </article>`
).join('\n')}
</div>
`;

const twCss = `
.fx-rl__card{flex-shrink:0;transition:transform .2s}
.fx-rl__card--lime{box-shadow:4px 5px 0 #C8FF00}
.fx-rl__card--pink{box-shadow:4px 5px 0 #EC4899}
.fx-rl__card--cyan{box-shadow:4px 5px 0 #37E6D2}
.fx-rl__card--amber{box-shadow:4px 5px 0 #FFB347}
.fx-rl__card:hover{transform:translate(-1px,-1px)}
.fx-rl__head:focus-visible{outline:2px solid currentColor;outline-offset:-3px}
.fx-rl__card--lime .fx-rl__n{color:#C8FF00}
.fx-rl__card--pink .fx-rl__n{color:#EC4899}
.fx-rl__card--cyan .fx-rl__n{color:#37E6D2}
.fx-rl__card--amber .fx-rl__n{color:#FFB347}
.fx-rl__mark::before,.fx-rl__mark::after{content:'';position:absolute;background:#8492A2;transition:transform .25s,background .25s}
.fx-rl__mark::before{left:0;top:4px;width:10px;height:1.5px}
.fx-rl__mark::after{left:4px;top:0;width:1.5px;height:10px}
.fx-rl__card.is-open .fx-rl__mark::after{transform:scaleY(0)}
.fx-rl__card.is-open .fx-rl__mark::before{background:#E9EFF6}
.fx-rl__body{grid-template-rows:0fr;transition:grid-template-rows .32s cubic-bezier(.2,.7,.2,1)}
.fx-rl__card.is-open .fx-rl__body{grid-template-rows:1fr}
.fx-rl__body > *{overflow:hidden}
.fx-rl__list{gap:3px}
.fx-rl__list li{font-size:9px;line-height:1.45;color:#B3C0CF;position:relative}
.fx-rl__list li::before{content:'—';position:absolute;left:-12px;color:#5B6878}
.fx-rl__card.is-open .fx-rl__list{padding-bottom:10px}
@media (prefers-reduced-motion:reduce){.fx-rl__card,.fx-rl__body,.fx-rl__mark::before,.fx-rl__mark::after{transition:none}}
`;

function setup(root) {
  const cards = Array.from(root.querySelectorAll('[data-card]'));
  const ac = new AbortController();

  function toggle(card) {
    const open = card.classList.contains('is-open');
    cards.forEach((other) => {
      other.classList.remove('is-open');
      other.querySelector('[data-toggle]').setAttribute('aria-expanded', 'false');
    });
    if (!open) {
      card.classList.add('is-open');
      card.querySelector('[data-toggle]').setAttribute('aria-expanded', 'true');
    }
  }

  cards.forEach((card) => {
    card.querySelector('[data-toggle]').addEventListener('click', () => toggle(card), { signal: ac.signal });
  });

  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-rl',
  componentName: 'RulesIndexCards'
});

export const mount = component.mount;
export const code = component.code;
export default component;
