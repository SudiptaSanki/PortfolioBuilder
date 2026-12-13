/* Tala Tea — demo content. Every name, price and date here is written for the template. */
window.TALA = (function () {
  'use strict';

  var seasons = [
    {
      key: 'first',
      tab: 'First Flush',
      short: 'first',
      title: 'First Flush',
      window: 'April to June',
      temp: '70',
      time: '1:30',
      leaf: '5',
      water: '150',
      line: 'The spring picking, opened in the months when the light is still generous. Green leaf, low temperature, and nothing to hide behind.',
      notes: [
        ['Cut grass and warm rice', 'Shizuoka sencha, 320 m', 'pale jade'],
        ['Melon rind', 'Fuding white peony, 860 m', 'honeyed'],
        ['Green almond', 'Darjeeling first flush, 2,080 m', 'muscatel']
      ]
    },
    {
      key: 'roast',
      tab: 'Winter Roast',
      short: 'roast',
      title: 'Winter Roast',
      window: 'November to January',
      temp: '96',
      time: '2:00',
      leaf: '5',
      water: '150',
      line: 'Leaf finished over charcoal in the yard, then rested three weeks. It gives up its sweetness slowly, which suits a room where people stay for two hours.',
      notes: [
        ['Cocoa and toasted rice', 'Hojicha, Uji', 'no bitterness'],
        ['Rye bread', 'Solstice Black, house blend', 'malt'],
        ['Lilac and cream', 'Larch Tip oolong, Alishan', 'charcoal finish']
      ]
    },
    {
      key: 'aged',
      tab: 'Aged Oolong',
      short: 'aged',
      title: 'Aged Oolong',
      window: 'Any month, better in the dark',
      temp: '95',
      time: '1:45',
      leaf: '5',
      water: '150',
      line: 'Tins from the back shelf, opened for the winter list. Nine years and eleven years in, the green has gone and what is left tastes like honey and old paper.',
      notes: [
        ['Honey and bay leaf', 'Dong Ding, nine years', 'brown sugar'],
        ['Cellar and dates', 'Ripe pu-erh, Menghai', 'thick'],
        ['Dried longan', 'Cellar oolong 2014, Nantou', 'cooling finish']
      ]
    },
    {
      key: 'smoke',
      tab: 'Smoked Pine',
      short: 'smoke',
      title: 'Smoked Pine',
      window: 'December to February',
      temp: '96',
      time: '3:00',
      leaf: '5',
      water: '160',
      line: 'Two teas that pass through the smokehouse behind the studio. Birch for the black, pine needles for the stems. Both are stronger than they smell in the tin.',
      notes: [
        ['Pine resin', 'Birch Smoke, smoked in Sävar', 'dried plum'],
        ['Woodsmoke and salt', 'Pine Needle Kukicha', 'clean, short'],
        ['Campfire on wool', 'the room after the last sitting', 'not a tasting note']
      ]
    }
  ];

  var harvests = [
    {
      id: 'ume-first',
      name: 'Ume First Flush',
      origin: 'Shizuoka, Japan',
      grower: 'Mariko Fujii, plots 4 and 5',
      elevation: 320,
      temp: 70,
      time: '1:30',
      leaf: '5 g / 150 ml',
      price: 210,
      season: 'first',
      liquor: '#9EBF62',
      stock: 14,
      notes: {
        aroma: 'Cut grass, warm rice, a little sea air.',
        liquor: 'Pale jade and clear, with almost no astringency.',
        body: 'Light, with a soft grip at the back of the tongue.',
        finish: 'Buckwheat and citrus peel, about a minute long.'
      },
      brew: 'Seventy degrees, ninety seconds, then pour it all out. The second pot wants eighty degrees and forty seconds. The third is for the dishwater.',
      story: 'Mariko picks this in the last week of April, before the frost leaves the low rows. We take eight kilos a year and keep four for the counter.'
    },
    {
      id: 'cloud-ridge',
      name: 'Cloud Ridge Bai Mu Dan',
      origin: 'Fuding, Fujian',
      grower: 'Chen family, ridge plots',
      elevation: 860,
      temp: 85,
      time: '3:30',
      leaf: '4.5 g / 150 ml',
      price: 240,
      season: 'first',
      liquor: '#C6CF8C',
      stock: 9,
      notes: {
        aroma: 'Melon rind, dry hay, white pepper.',
        liquor: 'Straw gold with a faint green edge.',
        body: 'Rounder than the sencha, and it holds heat well.',
        finish: 'Honeydew, then a clean mineral note.'
      },
      brew: 'Eighty-five degrees. Three and a half minutes western, or twelve-second pours in a gaiwan if you have the patience.',
      story: 'Buds and one leaf, withered in the sun on bamboo mats. The farmer calls it the lazy tea because there is almost nothing to do to it after picking.'
    },
    {
      id: 'frost-darjeeling',
      name: 'Frost Darjeeling',
      origin: 'Darjeeling, West Bengal',
      grower: 'Rungmook, north section',
      elevation: 2080,
      temp: 88,
      time: '3:00',
      leaf: '4 g / 150 ml',
      price: 290,
      season: 'first',
      liquor: '#C9B267',
      stock: 6,
      notes: {
        aroma: 'Green almond and wet slate.',
        liquor: 'Light amber, bright at the edge.',
        body: 'Thin in a good way, like white wine.',
        finish: 'Muscatel that arrives late and stays.'
      },
      brew: 'Eighty-eight degrees, three minutes. Do not add milk; it will go flat and sulk.',
      story: 'The garden sits high enough that the first flush comes three weeks after the valley. We buy one lot a year and it never lasts past March.'
    },
    {
      id: 'kiln-genmaicha',
      name: 'Kiln Yard Genmaicha',
      origin: 'Uji, Kyoto',
      grower: 'blended in Sävar',
      elevation: 60,
      temp: 90,
      time: '1:45',
      leaf: '5 g / 150 ml',
      price: 160,
      season: 'roast',
      liquor: '#C4A05C',
      stock: 21,
      notes: {
        aroma: 'Toasted barley, popcorn, a green undertone.',
        liquor: 'Hazy amber.',
        body: 'Full and savoury, the most food-friendly tea we pour.',
        finish: 'Roasted grain and a little salt.'
      },
      brew: 'Ninety degrees, one minute forty-five. Grandmothers and children both take it with a spoon of honey, which we pretend not to notice.',
      story: 'The barley is toasted on a tray in the kiln yard the day after a firing, while the chamber is still cooling. It takes about four minutes and smells like the whole street is baking.'
    },
    {
      id: 'winter-hojicha',
      name: 'Winter Roast Hojicha',
      origin: 'Uji, Kyoto',
      grower: 'Okada cooperative',
      elevation: 75,
      temp: 96,
      time: '2:00',
      leaf: '5 g / 150 ml',
      price: 180,
      season: 'roast',
      liquor: '#A9602F',
      stock: 17,
      notes: {
        aroma: 'Cocoa nib and toasted rice.',
        liquor: 'Deep amber, almost red in a thin cup.',
        body: 'Soft, low tannin, no edges.',
        finish: 'Dark caramel that fades quickly.'
      },
      brew: 'Ninety-six degrees, two minutes. It is the one tea on the shelf you can leave standing for ten minutes without ruining.',
      story: 'Stems and older leaf, roasted until the sugars turn. Low in caffeine, which is why it is the last pot of the evening and the first one in the morning.'
    },
    {
      id: 'larch-tip',
      name: 'Larch Tip Oolong',
      origin: 'Alishan, Chiayi',
      grower: 'Wen family, 1,200 m plot',
      elevation: 1200,
      temp: 90,
      time: '2:00',
      leaf: '5 g / 150 ml',
      price: 340,
      season: 'roast',
      liquor: '#C8A24A',
      stock: 8,
      notes: {
        aroma: 'Lilac, cream, a little warm wood.',
        liquor: 'Clear gold with a green rim.',
        body: 'Silky and thick for a lightly oxidised leaf.',
        finish: 'Cream and orange blossom, long.'
      },
      brew: 'Ninety degrees, two minutes, five grams. It takes a fourth pot without complaint.',
      story: 'Finished over charcoal in November rather than in an electric roaster, which costs us a day and gives the leaf its smoke-free warmth.'
    },
    {
      id: 'dong-ding-nine',
      name: 'Nine-Year Dong Ding',
      origin: 'Nantou, Taiwan',
      grower: 'Lin family, stored in Sävar',
      elevation: 800,
      temp: 95,
      time: '1:45',
      leaf: '5 g / 150 ml',
      price: 420,
      season: 'aged',
      liquor: '#8E4E28',
      stock: 5,
      notes: {
        aroma: 'Honey, bay leaf, old bookshelf.',
        liquor: 'Russet with an oiled shine.',
        body: 'Thick and cooling at once.',
        finish: 'Brown sugar and sandalwood.'
      },
      brew: 'Ninety-five degrees, one minute forty-five. Re-steep five times and give the last one to someone you like.',
      story: 'Nine years in a clay jar in a cold room, opened twice a year to breathe. We bought the jar in 2017 and have been rationing it since.'
    },
    {
      id: 'ember-puerh',
      name: 'Ember Pu-erh',
      origin: 'Menghai, Yunnan',
      grower: 'Bulang co-op, 2016 pressing',
      elevation: 1450,
      temp: 100,
      time: '0:20',
      leaf: '6 g / 120 ml',
      price: 380,
      season: 'aged',
      liquor: '#5C2C1B',
      stock: 8,
      notes: {
        aroma: 'Cellar floor, dates, wet bark.',
        liquor: 'Near black and opaque.',
        body: 'Syrupy, with a grip that stays in the cheeks.',
        finish: 'Dried fruit and a cool, clean aftertaste.'
      },
      brew: 'Boiling water, twenty seconds in a small pot. Rinse the leaf once and throw that water away.',
      story: 'Pressed in 2016 and stored in Kunming until last spring. It arrived in a paper bundle that smelled like a basement, in the best way.'
    },
    {
      id: 'cellar-oolong',
      name: 'Cellar Oolong 2014',
      origin: 'Nantou, Taiwan',
      grower: 'Huang family, re-roasted 2019',
      elevation: 700,
      temp: 92,
      time: '2:15',
      leaf: '5 g / 150 ml',
      price: 360,
      season: 'aged',
      liquor: '#9A5A2A',
      stock: 4,
      notes: {
        aroma: 'Dried longan and cedar shavings.',
        liquor: 'Amber, slightly cloudy when hot.',
        body: 'Medium, cooling, with a mineral spine.',
        finish: 'Longan and a cool menthol trace.'
      },
      brew: 'Ninety-two degrees, two and a quarter minutes. It opens up in the second pot, so do not judge the first.',
      story: 'Re-roasted in 2019 to stop it going flat, then put back in the dark. Four tins left; when they are gone, they are gone.'
    },
    {
      id: 'birch-smoke',
      name: 'Birch Smoke',
      origin: 'Nantou leaf, smoked in Sävar',
      grower: 'our own smokehouse',
      elevation: 90,
      temp: 96,
      time: '3:00',
      leaf: '5 g / 150 ml',
      price: 260,
      season: 'smoke',
      liquor: '#6B4822',
      stock: 11,
      notes: {
        aroma: 'Pine resin, dried plum, a little tar.',
        liquor: 'Dark copper.',
        body: 'Round and smoky without being harsh.',
        finish: 'Plum skin and woodsmoke.'
      },
      brew: 'Ninety-six degrees, three minutes. Milk is allowed here, and so is a second pot at five minutes if you want it braver.',
      story: 'A black base from Nantou, hung in the smokehouse for two days over birch that has dried since the previous winter. The first batch was too wet and tasted like a wet ashtray. We waited.'
    },
    {
      id: 'pine-kukicha',
      name: 'Pine Needle Kukicha',
      origin: 'Shizuoka stems, smoked here',
      grower: 'our own smokehouse',
      elevation: 90,
      temp: 80,
      time: '2:30',
      leaf: '5 g / 150 ml',
      price: 150,
      season: 'smoke',
      liquor: '#7E6A34',
      stock: 16,
      notes: {
        aroma: 'Woodsmoke, sea salt, green stem.',
        liquor: 'Pale olive, slightly hazy.',
        body: 'Light and savoury, almost like broth.',
        finish: 'Short, salty, clean.'
      },
      brew: 'Eighty degrees, two and a half minutes. Good with the rye and the cured trout; less good with anything sweet.',
      story: 'Stems from the spring crop, smoked for six hours over a bundle of pine needles from the ridge behind the house. It is the cheapest thing on the shelf and the one we drink most.'
    },
    {
      id: 'solstice-black',
      name: 'Solstice Black',
      origin: 'Assam and Yunnan, blended here',
      grower: 'house blend, batch 14',
      elevation: 180,
      temp: 96,
      time: '4:00',
      leaf: '5 g / 200 ml',
      price: 200,
      season: 'roast',
      liquor: '#7C3A20',
      stock: 19,
      notes: {
        aroma: 'Malt, rye bread, a whisper of smoke.',
        liquor: 'Deep red-brown with a gold edge.',
        body: 'Full and malty, built for a cold room.',
        finish: 'Bread crust and burnt sugar.'
      },
      brew: 'Ninety-six degrees, four minutes, five grams to two hundred millilitres. One pot will carry a table of four through a plate of rye.',
      story: 'Two thirds Assam for the malt, one third Yunnan for the body, blended in the studio in batches of six kilos. Batch fourteen is the one we are happy with.'
    }
  ];

  var journal = [
    {
      left: {
        date: '14 Nov',
        tag: 'Smokehouse',
        title: 'First pot of Birch Smoke',
        text: 'The birch was still wet. Two days in the smokehouse and the leaf took the tar but not the plum. We have hung the rest of the wood under the eaves and will try again in a week.',
        art: 'cup'
      },
      right: {
        date: '21 Nov',
        tag: 'Kiln',
        title: 'Thirty-eight cups, nine kept',
        text: 'The ash glaze crawled on half the batch where it sat too thick. Nine cups are good. Inge says nine is a normal winter and has already started wedging clay for the next firing.',
        art: 'bowl'
      }
    },
    {
      left: {
        date: '27 Nov',
        tag: 'Shelf',
        title: 'A cup from Kyoto',
        text: 'Ø. brought back a celadon cup with a foot ring cut so fine you can feel the tool marks. We put it on the shelf with the others that are not for sale. It gets used on Sundays.',
        art: 'cup'
      },
      right: {
        date: '3 Dec',
        tag: 'Brewing',
        title: 'Seventy-eight, not eighty',
        text: 'Two degrees cooler and the buckwheat in the first flush arrives before the grass. Tried it four times to be sure. The counter card now says 78 and the pot on the shelf is labelled in pencil.',
        art: 'bowl'
      }
    },
    {
      left: {
        date: '9 Dec',
        tag: 'Room',
        title: 'The kettle descales',
        text: 'Ume water is soft but not that soft. A litre of vinegar, an hour, and the element is clean. The boil comes back to five minutes for four litres, which is what the timing cards assume.',
        art: 'cup'
      },
      right: {
        date: '21 Dec',
        tag: 'Solstice',
        title: 'The longest night',
        text: 'Nine at the long table, five hours, one power cut at 15:40. The candles did the rest and nobody asked for the lights. We closed at ten and walked home in snow up to the knee.',
        art: 'bowl'
      }
    },
    {
      left: {
        date: '4 Jan',
        tag: 'Room',
        title: 'Snow on the skylight',
        text: 'Four hours of daylight and half of it came through the glass at an angle that lands on the second table. Moved the reserve book so people can read their own name in it.',
        art: 'cup'
      },
      right: {
        date: '11 Jan',
        tag: 'Kiln',
        title: 'Cone 10, four hours late',
        text: 'The wood was greener than last year. We sat up until two and the reduction was better for it: the iron slip broke to rust on every rim instead of half of them.',
        art: 'bowl'
      }
    },
    {
      left: {
        date: '26 Jan',
        tag: 'Shelf',
        title: 'The last of the Dong Ding',
        text: 'Two hundred grams left in the jar. We are keeping it for the February sittings and not selling it by the tin any more. The price on the shelf card has been wrong since autumn.',
        art: 'cup'
      },
      right: {
        date: '2 Feb',
        tag: 'Season',
        title: 'Last sitting of the winter list',
        text: 'The sun was still up at four. We poured the smoked pine for the last time this year and put the spring cards back in the drawer. The room felt enormous without the dark in it.',
        art: 'bowl'
      }
    }
  ];

  var teaware = [
    {
      id: 'kurada-chawan',
      name: 'Kurada Chawan',
      kind: 'Tea bowl',
      price: 1150,
      spec: 'ash glaze · cone 10',
      text: 'A wide bowl with a cut foot and a glaze that breaks grey-green over the rim. Holds 320 ml, which is more than a bowl needs to.',
      art: 'chawan'
    },
    {
      id: 'solstice-kyusu',
      name: 'Solstice Kyusu',
      kind: 'Side-handle pot',
      price: 980,
      spec: 'unglazed · 260 ml',
      text: 'Thrown in two parts and joined at the shoulder. The spout is set low so the last of the pour comes out clean.',
      art: 'kyusu'
    },
    {
      id: 'mist-yunomi',
      name: 'Mist Yunomi, pair',
      kind: 'Tall cups',
      price: 620,
      spec: 'celadon · 180 ml',
      text: 'Two cups, thrown to the same weight within ten grams. The taller one drinks cooler; we always give it to the person on the left.',
      art: 'yunomi'
    },
    {
      id: 'iron-pitcher',
      name: 'Iron Slip Pitcher',
      kind: 'Pourer',
      price: 780,
      spec: 'iron slip · 340 ml',
      text: 'A straight-sided pitcher for a table of four. The slip is brushed on in two coats and breaks to rust wherever the clay shows through.',
      art: 'pitcher'
    },
    {
      id: 'gaiwan-six',
      name: 'Gaiwan No. 6',
      kind: 'Lidded bowl',
      price: 520,
      spec: 'porcelain · 110 ml',
      text: 'The sixth of a set of nine. Thin enough to read the colour of the liquor through the wall, with a lid that seats without a rattle.',
      art: 'gaiwan'
    },
    {
      id: 'tall-vase',
      name: 'Tall Vase, Unglazed',
      kind: 'Vase',
      price: 1480,
      spec: 'wood-fired · 38 cm',
      text: 'Fired in the front chamber where the flame passes. One side is flashed orange, the other is the colour of a wet stone.',
      art: 'vase'
    }
  ];

  var glazes = [
    {
      id: 'birch-ash',
      name: 'Birch Ash',
      swatch: '#7E9A6B',
      short: 'cone 10 · reduction',
      firing: 'Cone 10, reduced from 900 °C',
      clay: 'Grey stoneware, 20 % grog',
      thickness: 'Two dips, 1 mm',
      note: 'Ash from the smokehouse, sieved and washed twice. It runs at the rim where it is thin and pools into a green glass where it is not. Every cup from the last three firings has a different edge because the ash came from a different week.'
    },
    {
      id: 'iron-slip',
      name: 'Iron Slip',
      swatch: '#3A2B22',
      short: 'cone 9–10 · brushed',
      firing: 'Cone 9 to 10, held one hour',
      clay: 'Buff stoneware',
      thickness: 'Brushed, two coats',
      note: 'A slip rather than a glaze, brushed on over a thin white liner. Where the clay is exposed at the rim it breaks to rust. This is the finish on the pitchers and the tall vase.'
    },
    {
      id: 'matcha-ash',
      name: 'Matcha Ash',
      swatch: '#9FB294',
      short: 'cone 10 · thin',
      firing: 'Cone 10, slow cool',
      clay: 'Porcelain',
      thickness: 'One dip, 0.5 mm',
      note: 'Spent matcha from the counter, dried and burned, mixed with feldspar. Thin, pale, and easily marked by a spoon. It crawls where it sits thick, which is why the bowls are dipped rather than poured.'
    },
    {
      id: 'salt-grey',
      name: 'Salt Grey',
      swatch: '#AEBDB6',
      short: 'cone 10 · salt',
      firing: 'Cone 10, salt at 1,180 °C',
      clay: 'Porcelain with sand',
      thickness: 'None — the kiln glazes it',
      note: 'No glaze at all. The salt vapour meets the silica in the clay and makes its own skin, pitted and cool grey. The inside is left raw, so it takes the colour of the tea after a month.'
    }
  ];

  var faqs = [
    {
      q: 'I do not drink caffeine after four.',
      a: 'Say so in the notes and we will pour hojicha or the pine needle infusion in place of the last tea. Both are low enough that people sleep. The first two pours of the flight are the ones with caffeine in them.'
    },
    {
      q: 'Is there food, and can it be gluten-free?',
      a: 'Each sitting comes with rye, cultured butter, cured trout and a cardamom bun from the bakery on the square. Gluten-free and dairy-free versions are made to order if you tell us two days ahead. The kitchen is small and not nut-free.'
    },
    {
      q: 'Can I get into the room with a wheelchair?',
      a: 'The courtyard entrance has a ramp and the door is 92 cm wide. The long table has two places with no fixed bench, and the toilet is step-free. The street door has two steps, so use the courtyard on the river side.'
    },
    {
      q: 'How long does a sitting last?',
      a: 'Forty-five minutes for the short flight, ninety for the solstice flight. Nobody is asked to leave while the pot is still warm, but the second sitting starts at half past six.'
    },
    {
      q: 'Can I bring a child?',
      a: 'Children over ten are welcome at the three o\'clock sitting and pay for a short flight. The room is small and the tea is hot, so we do not seat prams or very young children.'
    },
    {
      q: 'What happens if I need to cancel?',
      a: 'Tell us 48 hours before and there is nothing to pay. We take no card online and no deposit; the tea is settled at the table. If you cancel late we may ask you to take a counter seat next time instead of the long table.'
    }
  ];

  return {
    seasons: seasons,
    harvests: harvests,
    journal: journal,
    teaware: teaware,
    glazes: glazes,
    faqs: faqs
  };
})();
