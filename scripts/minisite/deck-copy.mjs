/** Words for the presentations. Every line must be true of the released app. `shots` match gallery file or screen names. */
const c = (ground, ink, dim, accent, on, second = ground) => ({ ground, ink, dim, accent, on, second });

export const DECKS = {
  vaultcap: {
    repo: 'VaultCap', theme: 'dark', object: 'A steel and brass safe dial', line: 'Everything you own, locked in your phone.', lead: 'Accounts, documents and family papers in one encrypted place.',
    colors: c('#0c0c0c', '#f6f3ec', '#b9b5ab', '#e2b04a', '#1a1204'),
    problem: 'Your bank is in one app, your passport in a drawer, and your family has no idea where anything is.',
    features: [
      { title: 'One honest total.', text: 'Banks, cash, gold, property, loans and committees add up to a single net worth, in the currency you think in.', shots: ['finance--dashboard', 'finance--banks'] },
      { title: 'Papers that warn you first.', text: 'Passports, IDs, licences and warranties sit behind your PIN, with reminders before they run out.', shots: ['--documents', '--reminders'], flip: true },
      { title: 'Zakat, worked out.', text: 'It reads what you already saved, applies the silver or gold threshold you choose, and shows how it got there.', shots: ['--zakat'] },
    ],
    mac: { title: 'The same vault on a big screen.', shot: 'finance--dashboard' },
  },
  pulsecap: {
    repo: 'PulseCap', theme: 'dark', object: 'A 20 kilogram weight plate', line: 'Lift. Log it. Beat last time.',
    colors: c('#131313', '#ffffff', '#b8b6b2', '#ff6a2b', '#1b0a02'),
    problem: 'Nobody remembers what they lifted three Tuesdays ago.',
    features: [
      { title: 'Today, decided.', text: 'Open it and the session is waiting: what to lift, how heavy, how many. Miss a day and the plan waits for you.', shots: ['today--today', 'my-plan'] },
      { title: 'It knows a sore shoulder.', text: 'Tell it what hurts and the lifts that load that joint leave your plan. Every muscle still gets work.', shots: ['rehab'], flip: true },
      { title: 'Progress you can point at.', text: 'Records, body measurements and photos, all kept on your phone.', shots: ['progress--progress', 'nutrition'] },
    ],
  },
  soulcap: {
    repo: 'SoulCap', root: 'docs', theme: 'dark', object: 'A glowing paper lamp', line: 'A quiet place to steady yourself.', files: ['pitch.html', 'presentation.html'],
    colors: c('#0d0a18', '#fff6ea', '#cfc3d0', '#ffdcae', '#2b1a2e'),
    problem: 'When your chest is tight, you do not want a course. You want the next two minutes.',
    features: [
      { title: 'Start with what you feel.', text: 'Racing, flat, heavy, not sure. Pick one and it offers something short that people use for exactly that.', shots: ['now--now', 'calm--calm'] },
      { title: 'Breathe with it.', text: 'A slow circle, a count, nothing to get right. Techniques that are not for everyone say so before you begin.', shots: ['runner'], flip: true },
      { title: 'Write it down. Nobody reads it.', text: 'A private journal and a map of the people around you, stored only on your phone.', shots: ['journal', 'constellation'] },
    ],
  },
  steadycap: {
    repo: 'SteadyCap', theme: 'light', object: 'A walnut spirit level', line: 'Find your level again.',
    colors: c('#dbdddb', '#0d2b2c', '#3d5759', '#0b6b67', '#ffffff'),
    problem: 'Recovery is mostly ordinary days. It helps to have something steady in them.',
    features: [
      { title: 'One thing due now.', text: 'Medicines, check-ins and routines appear when they matter, not as a wall of tasks.', shots: ['today|dashboard'] },
      { title: 'Help in the worst minute.', text: 'SOS is in the middle of every screen. It works with no signal and walks you through, one step at a time.', shots: ['sos|emergency'], flip: true },
      { title: 'It will not shame you.', text: 'No streak pressure. If stopping suddenly could be dangerous, it tells you to speak to a doctor first.', shots: ['recovery', 'journal'] },
    ],
  },
  scentcap: {
    repo: 'ScentCap', root: 'public', theme: 'light', object: 'A glass perfume bottle', line: 'Your fragrance wardrobe, beautifully kept.', files: ['pitch.html'],
    colors: c('#d5d1cc', '#211a15', '#5a4f46', '#211a15', '#ffffff'),
    problem: 'Twelve bottles on the shelf, and you wear the same two.',
    features: [
      { title: 'A pick for this morning.', text: 'It weighs the weather, your plans and what you wore this week, then suggests one bottle and how many sprays.', shots: ['insights--advisor'] },
      { title: 'A diary your nose will thank you for.', text: 'Mark what you wore and see which bottles earn their place.', shots: ['insights--diary', 'insights--insights'], flip: true },
    ],
  },
  deeponycap: {
    repo: 'DeePonyCap', theme: 'light', object: 'A pink toy pony with a gold horn', line: 'Every little one has a home.',
    colors: c('#e1d8d9', '#43213a', '#70455f', '#b02d72', '#ffffff'),
    problem: 'You are in the shop. You think you already own that one. You are not sure.',
    features: [
      { title: 'The whole stable in your pocket.', text: 'Photos, series and condition for every figure, sorted the way you keep them.', shots: ['stable'] },
      { title: 'Know which shelf.', text: 'Draw your shelves once and it remembers who lives where. Keep the wishlist beside it.', shots: ['map', 'wishlist'], flip: true },
      { title: 'See what you have built.', text: 'Counts, value and gaps in each series. Take it all out as a spreadsheet whenever you like.', shots: ['stats'] },
    ],
  },
  cookcap: {
    repo: 'CookCap', root: 'public', theme: 'light', object: 'A copper cooking pot and wooden spoon', line: 'The family cookbook, kept like a real book.', lead: 'Recipes, cook mode, shopping lists and allergy warnings, all on your own device.',
    colors: c('#dbd4c8', '#36200f', '#6b523c', '#9c3f1c', '#ffffff'),
    problem: 'The best recipes in the family are in someone’s head, or in a screenshot from 2019.',
    features: [
      { title: 'It opens like a book.', text: 'A cover with your family name, chapters, paper tabs and pages that turn.', shots: ['book--contents--demo', 'book--recipe--demo'] },
      { title: 'Hands in the dough? One big step.', text: 'Cook mode shows a single step at a time, and the shopping list writes itself.', shots: ['cook--cooking-mode', 'plan--shopping-list'], flip: true },
      { title: 'It reads the ingredients.', text: 'Tell it who is allergic to what. Every recipe is checked line by line, and warned about before you cook.', shots: ['cook--allergy-warning'] },
    ],
  },
  travelcap: {
    repo: 'TravelCap', root: 'public', theme: 'light', object: 'A burgundy suitcase', line: 'Every trip, packed in one place.', files: ['pitch.html'],
    colors: c('#dfd9d2', '#2c0f1b', '#665048', '#6b1a36', '#ffffff'),
    problem: 'The hotel is in an email, the ticket is in a photo, and the gate closes in ten minutes.',
    features: [
      { title: 'Know what is missing.', text: 'It looks at your dates, passport and papers and tells you what still needs doing before you fly.', shots: ['trips--dashboard', 'trip-detail'] },
      { title: 'Works at thirty thousand feet.', text: 'Tickets, documents and packing lists are on your phone, so they open with no signal.', shots: ['packing', 'passport'], flip: true },
    ],
  },
  masterycap: {
    repo: 'MasteryCap', theme: 'light', object: 'A stack of cloth-bound books with a brass coin', line: 'Learn it properly, one step at a time.', lead: 'Money, software and trading, in English or Roman Urdu.', files: ['pitch.html'],
    colors: c('#dcd5ca', '#1c1810', '#5c5344', '#23402f', '#ffffff'),
    problem: 'Watching a hundred videos about trading is not the same as understanding it.',
    features: [
      { title: 'A campus, not a feed.', text: 'Money, software and trading taught in order, each lesson ending in something you have to do.', shots: ['campus--campus--demo\\.', 'school-of-money'] },
      { title: 'English or Roman Urdu.', text: 'Switch language inside any lesson. Nothing is lost.', shots: ['today--today--demo-ur'], flip: true },
      { title: 'Practise before it costs you.', text: 'Drills, quizzes and labs that come back after 3, 7, 14 and 30 days so it stays in.', shots: ['practice--practice'] },
    ],
  },
  ledgercap: {
    repo: 'LedgerCap', theme: 'dark', object: 'A brass and walnut abacus', line: 'Count what you own.', private: true,
    colors: c('#181614', '#f7efe0', '#bfb39d', '#e2b24a', '#1d1405'),
    problem: 'Three brokers, two funds, one spreadsheet nobody trusts.',
    features: [
      { title: 'One ledger for PSX and funds.', text: 'Every buy, sale and dividend, with what you really made after tax and fees.', shots: ['--home', '--portfolio'] },
      { title: 'It shows its working.', text: 'Scores come with the rule behind them. When there is not enough price history, it says so. Nothing here is investment advice.', shots: ['--research'], flip: true },
    ],
  },
};

export const FAMILY = {
  line: 'Software that stays with you.',
  lead: 'Nine small apps for real life. No account, no adverts, and your data never leaves your phone unless you send it.',
  say: ['Most apps are free because you are what they sell.', 'So we built the other kind.'],
  rulesTitle: 'Three promises, in every app.',
  rules: [['It is yours', 'What you write is stored on your own device. You can take a copy out, or wipe it, whenever you like.'], ['It works anywhere', 'After the first visit the apps open with no signal. Only things like weather and maps need a connection.'], ['It tells the truth', 'Estimates are called estimates. Health and money screens say what they are not.']],
  end: 'Pick one and try it.', endLead: 'They open in your browser and go on your Home Screen in about 30 seconds.',
  colors: c('#0f0d0a', '#f7f1e4', '#bdb29d', '#e2b04a', '#1a1204'),
};
