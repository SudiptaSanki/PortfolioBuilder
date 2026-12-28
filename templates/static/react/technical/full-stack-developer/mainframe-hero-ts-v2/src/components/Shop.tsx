import { SHOP_ITEMS } from '../data/site';
import { goToContact } from '../lib/nav';

export default function Shop() {
  return (
    <section id="shop" aria-labelledby="shop-title" className="relative border-t border-white/[0.07] py-24 sm:py-32">
      <div className="container-mf">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="shop-title"
            className="text-balance text-[clamp(34px,5.4vw,68px)] font-medium leading-[0.98] tracking-[-0.035em] text-chalk"
          >
            Shop
          </h2>
          <p className="max-w-[360px] text-pretty text-[15px] leading-relaxed text-muted">
            Small editions from the studio, printed in short runs. We post worldwide and email a
            payment link once you have chosen.
          </p>
        </div>

        <ul className="mt-10 grid gap-x-12 border-t border-white/10 sm:mt-14 sm:grid-cols-2">
          {SHOP_ITEMS.map((item) => (
            <li key={item.id} className="border-b border-white/10 py-6">
              <div className="flex items-start justify-between gap-6">
                <div className="min-w-0">
                  <h3 className="text-[18px] font-medium leading-snug tracking-[-0.015em] text-chalk">
                    {item.name}
                  </h3>
                  <p className="mt-1 max-w-[42ch] text-pretty text-[14px] leading-relaxed text-muted">
                    {item.spec}
                  </p>
                  <p className="mt-2 text-[12.5px] text-chalk/70">{item.stock}</p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-3">
                  <span className="tabular font-mono text-[19px] text-chalk">{item.price}</span>
                  <button
                    type="button"
                    onClick={() =>
                      goToContact({
                        topic: 'Shop',
                        message: `I'd like to order the ${item.name} (${item.spec}), ${item.price}. Please send me a payment link.`
                      })
                    }
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/20 px-5 text-[14px] text-chalk transition-colors hover:border-tangerine hover:bg-tangerine hover:text-ink"
                  >
                    Enquire
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
