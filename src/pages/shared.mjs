// Published facts used on the site. Each was checked on 19 Dec 2026 against the linked page or,
// where marked, against the article's own headline. They describe the steel and construction
// industry, not Millproof's results.

export const URLS = {
  collapses: 'https://leadership.ng/nigeria-records-145-building-collapse-incidents-in-4-years/',
  union: 'https://saharareporters.com/2026/02/04/nigerian-steel-union-laments-circulation-substandard-iron-rods-amid-building-collapses',
  son: 'https://allafrica.com/stories/202409100564.html',
  kobe: 'https://www.steelmarketupdate.com/2017/10/21/steel-buyers-basics-kobe-steel-problems-and-how-to-avoid-them',
  saac: 'https://www.zawya.com/en/press-release/53-percent-of-steel-industry-professionals-affected-by-counterfeiting-mhcczav3'
};

export const STATS = [
  { figure: '~145', text: 'building collapses were recorded in Nigeria between 2022 and September 2025, about half of them in Lagos State.', source: 'Leadership, Oct 2025', url: URLS.collapses },
  { figure: '53%', text: 'of steel-industry professionals surveyed for the Steel Alliance Against Counterfeiting said they had been affected by counterfeit steel products.', source: 'Zawya press release, 2017', url: URLS.saac },
  { figure: '29%', text: 'of steel buyers who answered a Steel Market Update survey after the 2017 Kobe Steel scandal over falsified test certifications were concerned other mills cut corners on testing.', source: 'Steel Market Update, Oct 2017', url: URLS.kobe }
];

export const SIGNALS = [
  { title: 'Dealers are raising the alarm', text: 'In February 2026, Nigeria\'s iron rod and steel dealers\' union said substandard iron rods were still being made and sold, amid building collapses.', source: 'Sahara Reporters, Feb 2026 (headline)', url: URLS.union },
  { title: 'The regulator has warned producers', text: 'In September 2024, the Standards Organisation of Nigeria threatened to prosecute manufacturers and distributors of substandard steel products.', source: 'AllAfrica, Sep 2024 (headline)', url: URLS.son },
  { title: 'Certificates can be wrong at the source', text: 'The 2017 Kobe Steel scandal involved falsified test certifications from a major mill, and buyers downstream relied on them.', source: 'Steel Market Update, Oct 2017', url: URLS.kobe },
  { title: 'Weight tells you the size', text: 'A steel bar\'s weight per metre follows from its diameter: about 1.578 kg for 16 mm and 1.208 kg for 14 mm, at 7,850 kg per cubic metre. A light bar is a thin bar.', source: 'Calculated from bar diameter and steel density', url: '' }
];

export const LIMIT_NOTE = 'Millproof checks documents and site measurements and keeps the record. It is not a standards body or a testing laboratory, and it does not test steel itself. Your engineer decides whether steel is used.';

export const SOURCE_NOTE = 'These figures describe the steel and construction industry as reported between 2017 and 2026; the survey figures come from small, industry-run surveys. None of them is a result achieved by Millproof, which has no customers yet.';
