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
  includes: string[]
  badge?: string
  free?: boolean
}

export const products: Product[] = [
  {
    slug: 'money-reset-planner-2027',
    name: '2027 Money Reset Planner',
    summary: 'A calm, simple budget workbook with a page for every money job, plus 2027 calendars.',
    description: [
      'Fill in what you earn, what you owe and what you want to save, then come back each month to see how it went.',
      'Works in any currency. Black and white, low ink, and easy to use with a pen. Use the pages that help and skip the rest.'
    ],
    price: '$7 digital',
    gumroadUrl: 'https://ivoryandsaffron.gumroad.com/l/money-reset-2027',
    amazonUrl: 'https://www.amazon.com/dp/B0HX5W91FH',
    amazonNote: 'Paperback coming soon on Amazon.',
    includes: [
      'Start-here guide and simple money rules',
      'A 4-week reset plan and a 2027 overview',
      'Monthly budget, paycheck budget and bill tracker',
      'Spending log, savings tracker and sinking funds',
      'Debt payoff plan, 30-day no-spend challenge',
      'Monthly and yearly reviews, and 12 dated 2027 calendars'
    ],
    badge: 'Best seller'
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
  }
]

export const getProduct = (slug: string) => products.find(p => p.slug === slug)

// Products on the launch schedule. Shown as "Coming soon" until gumroadUrl is set. Move an item into `products` when it launches.
export interface UpcomingProduct { name: string; summary: string; price: string; target: string }
export const upcoming: UpcomingProduct[] = [
  { name: 'Ramadan Planner 2027', summary: 'Planner for the Ramadan month, with daily and weekly pages.', price: 'About $6', target: 'Launch by mid-January 2027' },
  { name: 'Debt Payoff Tracker Kit', summary: 'Track balances, payments and progress toward debt-free.', price: 'About $5', target: 'Pipeline' },
  { name: 'Savings Challenge Pack', summary: 'Printable savings challenges to build a habit one week at a time.', price: 'About $4', target: 'Pipeline' },
  { name: 'Weekly Meal Planner and Grocery List', summary: 'Plan the week\'s meals and build a shopping list in one place.', price: 'About $5', target: 'Pipeline' },
  { name: 'Money Reset Bundle', summary: 'The planner, debt tracker and savings pack in one bundle.', price: 'Bundle price', target: 'Later' }
]
