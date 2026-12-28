// Add every new digital or print product here. The shop, product pages and buy buttons are built from this list.
// Digital files are sold on Gumroad (gumroadUrl). Hard copies are sold on Amazon (amazonUrl), set to null until the listing is live.
export interface Product {
  slug: string
  name: string
  summary: string
  description: string[]
  price: string
  gumroadUrl: string | null
  amazonUrl: string | null
  amazonNote?: string
  // How the paperback differs from the download.
  paperbackNote?: string
  includes: string[]
  free?: boolean
}

// Each product needs a 16:9 cover at public/covers/<slug>.jpg and sample pages at public/previews/<slug>.jpg
export const products: Product[] = [
  {
    slug: 'money-reset-planner-2027',
    name: '2027 Money Reset Planner',
    summary: 'Plan your monthly budget, track bills and savings, and review your progress with dated 2027 calendars.',
    description: [
      'Fill in what you earn, what you owe and what you want to save, then come back each month to see how it went.',
      'Works in any currency. Black and white, low ink, and easy to use with a pen. Use the pages that help and skip the rest.'
    ],
    price: '$7 digital',
    gumroadUrl: 'https://ivoryandsaffron.gumroad.com/l/money-reset-2027',
    amazonUrl: 'https://www.amazon.com/dp/B0HX5W91FH',
    includes: [
      'Start-here guide and simple money rules',
      'A 4-week reset plan and a 2027 overview',
      'Monthly budget, paycheck budget and bill tracker',
      'Spending log, savings tracker and sinking funds',
      'Debt payoff plan, 30-day no-spend challenge',
      'Monthly and yearly reviews, and 12 dated 2027 calendars'
    ]
  },
  {
    slug: 'planner-bundle',
    name: 'Planner Bundle: 2027 Money, Weekly Meals and Wellness Printables',
    summary: 'Three printable planners together: the 2027 Money Reset Budget Planner, the weekly meal planner and the wellness tracker.',
    description: [
      'Money, meals and daily habits, on paper. This bundle holds three of our printables. Bought one at a time the three cost $17. The bundle is $12.',
      'Digital download only. Nothing is shipped. The meal and wellness pages are general planning tools, not medical or dietary advice, and no health, weight or money result is promised.',
      'The recipes are adapted from published recipes and have not been kitchen-tested. Allergen notes may be incomplete, so check every label.',
      'Personal use only. No sharing, resale or redistribution.'
    ],
    price: '$12 digital',
    gumroadUrl: 'https://ivoryandsaffron.gumroad.com/l/hnvvmi',
    amazonUrl: null,
    includes: [
      '2027 Money Reset Budget Planner: 22-page planner, 12 dated 2027 calendars and a 47-page hyperlinked tablet version (Letter, A4 and tablet PDFs)',
      'Weekly Meal Planner, Grocery List and Calorie Tracker: 16 pages (Letter and A4)',
      'Wellness Tracker: water, sleep, steps, mood and habits, 10 pages (Letter and A4)'
    ]
  },
  {
    slug: 'ramadan-adventure-2027-kids',
    name: 'My Ramadan Adventure 2027: Kids Planner and Activity Pages',
    summary: '24 printable pages of playful missions, kindness activities and coloring for kids. US Letter and A4 PDFs.',
    description: [
      'Help your child explore Ramadan with Hilal the moon, Noor the lantern and Tam the date through daily missions, creativity and small acts of kindness.',
      'Ramadan is expected to begin on 8 February 2027, subject to moon sighting.',
      'A digital download: nothing is shipped. Suggested for ages about 5 to 10, with an adult\'s help. Not religious or medical advice. For your own family only.'
    ],
    price: '$4 digital',
    gumroadUrl: 'https://ivoryandsaffron.gumroad.com/l/xnfemx',
    amazonUrl: null,
    includes: [
      '30 daily missions with stars to color',
      'Moon chart and goal stars',
      'Kindness jar, maze and word search',
      'Coloring pages and an Eid card to make',
      'A certificate at the end',
      '24 pages, US Letter and A4'
    ]
  },
  {
    slug: 'free-monthly-budget-kit',
    name: 'Free Monthly Budget Kit',
    summary: 'A free printable monthly budget and a 30-day no-spend tracker. Letter and A4.',
    description: [
      'Start here if you want to try a planner before buying one. Print at home and fill it in with a pen.'
    ],
    price: 'Free',
    gumroadUrl: 'https://ivoryandsaffron.gumroad.com/l/free-budget-kit',
    amazonUrl: null,
    includes: ['Printable monthly budget', '30-day no-spend tracker', 'Letter and A4 sizes'],
    free: true
  },
  {
    slug: 'weekly-meal-planner',
    name: 'Weekly Meal Planner, Grocery List and Calorie Tracker',
    summary: 'A printable meal planner with a balanced-plate guide, calorie and water tracker pages, grocery list pages and 11 recipe ideas.',
    description: [
      'Plan your meals for the week, check your pantry, then shop from a list grouped by aisle.',
      'The recipes are adapted from published recipes. We have not kitchen-tested them. Allergen notes may be incomplete, so check every label. General planning information, not medical or dietary advice.'
    ],
    price: '$5 digital',
    gumroadUrl: 'https://ivoryandsaffron.gumroad.com/l/klhpef',
    amazonUrl: 'https://www.amazon.com/dp/B0HXJQ7M3C',
    paperbackNote: 'The paperback is a longer edition: 118 pages covering 26 weeks, undated, printed in black ink.',
    includes: [
      'Start-here and balanced-plate guides',
      'Pantry check',
      '4 weekly meal plans',
      'Calorie and water tracker pages',
      'Grocery list pages',
      'Blank recipe cards and 11 recipe ideas',
      'US Letter and A4'
    ]
  },
  {
    slug: 'wellness-tracker',
    name: 'Wellness Tracker: Water, Sleep, Steps, Mood and Habits',
    summary: 'A printable tracker for water, sleep, movement, mood and habits, with an optional calorie column.',
    description: [
      'Note your water, sleep, steps and mood, check off your habits, and look back at the end of the month.',
      'Undated, so you can print it for any month. A personal log, not medical advice.'
    ],
    price: '$5 digital',
    gumroadUrl: 'https://ivoryandsaffron.gumroad.com/l/cspson',
    amazonUrl: 'https://www.amazon.com/dp/B0HXJL6NRQ',
    paperbackNote: 'The paperback is a longer edition: 52 pages covering 6 months, undated, printed in black ink.',
    includes: [
      'Start-here guide',
      'Month at a glance',
      'Habit tracker (up to 10 habits)',
      '5 weekly check-ins',
      'Monthly review',
      'US Letter and A4'
    ]
  }
]

export const getProduct = (slug: string) => products.find(p => p.slug === slug)

// Products on the launch schedule. Shown as "Coming soon" until gumroadUrl is set. Move an item into `products` when it launches.
export interface UpcomingProduct { name: string; summary: string; price: string; target: string }
export const upcoming: UpcomingProduct[] = [
  { name: 'My Ramadan Adventure 2027 Kids Paperback', summary: 'The paperback of our kids Ramadan planner and activity pages, coming to Amazon. The printable PDF is in the shop now.', price: 'About $10', target: 'In Amazon review' },
  { name: 'Debt Payoff Tracker Kit', summary: 'Track balances, payments and progress toward debt-free.', price: 'About $5', target: 'Pipeline' },
  { name: 'Savings Challenge Pack', summary: 'Printable savings challenges to build a habit one week at a time.', price: 'About $4', target: 'Pipeline' },
  { name: 'Money Reset Bundle', summary: 'The planner, debt tracker and savings pack in one bundle.', price: 'Bundle price', target: 'Later' }
]
