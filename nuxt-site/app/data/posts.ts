// Blog posts. Add a new post here; /blog and /blog/<slug> are built from this list.
// `productSlug` links the post's call-to-action to a product in products.ts.
export interface Section { heading: string; paragraphs: string[]; list?: string[] }
export interface Post {
  slug: string
  title: string
  summary: string
  date: string
  productSlug: string
  sections: Section[]
}

export const posts: Post[] = [
  {
    slug: 'how-to-make-a-monthly-budget',
    title: 'How to make a monthly budget that you will actually keep',
    summary: 'A simple monthly budget in five steps, with a free printable you can use this week.',
    date: '2026-12-23',
    productSlug: 'free-monthly-budget-kit',
    sections: [
      {
        heading: 'Start with what actually comes in',
        paragraphs: [
          'A budget starts with one number: the money you take home each month, after tax and deductions. If your pay changes from month to month, add up the last three months and divide by three. Use that as a safe starting figure.'
        ]
      },
      {
        heading: 'List your fixed bills',
        paragraphs: [
          'Fixed bills are the costs that stay about the same every month: rent, utilities, phone, internet, school fees, loan repayments and subscriptions. Write each one down with its due date. Seeing the full list in one place is often the first time people notice how much is committed before they spend anything.'
        ]
      },
      {
        heading: 'Plan the flexible spending',
        paragraphs: [
          'Groceries, fuel, transport, eating out and everyday shopping are the flexible part of your budget. Look at your bank or card statements for the last two months and average them. Give each category a limit for the month. A limit you can see is easier to keep than a vague intention.'
        ]
      },
      {
        heading: 'Set aside something for savings',
        paragraphs: [
          'Put savings in the budget before the month starts, not from whatever is left. Even a small amount works, as long as it is planned. If you cannot save anything yet, write down a small target and review it next month.'
        ]
      },
      {
        heading: 'Review at the end of the month',
        paragraphs: [
          'Compare what you planned with what you spent. Do not judge the result. Ask two questions: which limit was too tight, and which was too loose? Adjust the numbers for next month and start again. A budget is a tool you adjust, not a test you pass.'
        ]
      },
      {
        heading: 'Use a printable to keep it simple',
        paragraphs: [
          'You can do all of this on a blank page, but a printable with the right boxes makes it quicker to repeat each month. The free Monthly Budget Kit has a monthly budget page and a 30-day no-spend tracker, in Letter and A4. Print a few copies, fill one in, and see how it feels before you decide on anything bigger.'
        ]
      }
    ]
  },
  {
    slug: 'the-50-30-20-budget-rule-explained',
    title: 'The 50/30/20 budget rule, explained with a worked example',
    summary: 'What the 50/30/20 rule means, how to apply it to your own income, and where it does not fit.',
    date: '2026-12-23',
    productSlug: 'money-reset-planner-2027',
    sections: [
      {
        heading: 'What the rule says',
        paragraphs: [
          'The 50/30/20 rule splits your take-home pay into three groups. About 50 percent goes to needs, the costs you must pay to live. About 30 percent goes to wants, the things that make life enjoyable. About 20 percent goes to savings and paying down debt beyond the minimum.'
        ]
      },
      {
        heading: 'A worked example in rupees',
        paragraphs: [
          'Imagine a monthly take-home pay of Rs 100,000. Under the rule, that becomes Rs 50,000 for needs, Rs 30,000 for wants and Rs 20,000 for savings and debt. Rent, utilities, groceries, transport and minimum loan payments would fit inside the first Rs 50,000. Dining out, streaming subscriptions, clothes and hobbies would come from the Rs 30,000. The Rs 20,000 goes to an emergency fund first, then to goals.',
          'These numbers are only an example. The same split works in any currency, so use your own take-home pay.'
        ]
      },
      {
        heading: 'Where the rule needs adjusting',
        paragraphs: [
          'Rent in a big city can take more than half of take-home pay. If your needs are 60 percent, you can still use the rule as a guide. Take the extra from wants first, and give savings a small but steady amount. The goal is a clear picture, not perfect percentages.'
        ]
      },
      {
        heading: 'How to start this month',
        paragraphs: [
          'Add up last month\'s spending and sort each item into needs or wants. Compare the totals with 50 and 30 percent of your take-home pay. The gap shows you where to start. You do not need to fix everything in one month.'
        ]
      }
    ]
  },
  {
    slug: 'how-a-no-spend-challenge-works',
    title: 'How a no-spend challenge works, and how to run one for 30 days',
    summary: 'The rules, the tracker and the mistakes to avoid when you try a 30-day no-spend challenge.',
    date: '2026-12-23',
    productSlug: 'free-monthly-budget-kit',
    sections: [
      {
        heading: 'What counts as a no-spend day',
        paragraphs: [
          'A no-spend day is a day with no spending on things you did not plan for. Bills you already budgeted for and essentials such as food and fuel can stay in the plan. Write your rules down before you start, so you do not have to decide each day what counts.'
        ]
      },
      {
        heading: 'Set rules you can keep',
        paragraphs: [
          'Choose two or three simple rules. For example: no takeaway, no new clothes, and every purchase over a set amount waits 24 hours. Rules that are too strict tend to break in the first week and make people give up on the whole challenge.'
        ]
      },
      {
        heading: 'Track each day',
        paragraphs: [
          'Mark each day as a spend day or a no-spend day, and write down the reason for any spend. The reasons are the useful part. After a week you will see patterns, such as spending when you are tired or after a stressful call.'
        ]
      },
      {
        heading: 'Avoid the common mistakes',
        paragraphs: [
          'Do not run a challenge during a month with big planned costs, such as a wedding or a school term fee, unless you have budgeted for them. Do not treat one spend day as failure. Note it, carry on the next day, and keep going.'
        ]
      },
      {
        heading: 'Keep what you learn',
        paragraphs: [
          'When the 30 days end, decide which habit to keep. Often it is one rule, not all of them. Put the money you saved into a savings line in next month\'s budget, so the challenge leaves something behind.'
        ]
      }
    ]
  },
  {
    slug: 'sinking-funds-for-bills-that-come-once-a-year',
    title: 'Sinking funds: how to save for bills that come once a year',
    summary: 'How a sinking fund spreads yearly costs across the months, so they do not cause debt.',
    date: '2026-12-23',
    productSlug: 'money-reset-planner-2027',
    sections: [
      {
        heading: 'What a sinking fund is',
        paragraphs: [
          'A sinking fund is money you set aside every month for a cost that is not monthly. Car servicing, insurance renewals, school fees, gifts, festival spending and annual subscriptions all fit. Instead of paying a big bill from a credit card or an overdraft, you have been saving for it all year.'
        ]
      },
      {
        heading: 'How to work out the monthly amount',
        paragraphs: [
          'Write down the cost and the month it is due. Divide the cost by the number of months you have left until then. Put that amount into a separate sinking fund line in your budget each month. If a bill is Rs 24,000 due in 12 months, that is Rs 2,000 a month.'
        ]
      },
      {
        heading: 'Keep each fund separate',
        paragraphs: [
          'Give each fund its own line or its own savings account, if your bank allows it. When money sits in one pot, it is easy to spend it on something else. Separate lines make it clear what each pot is for.'
        ]
      },
      {
        heading: 'Start with the costs you already know',
        paragraphs: [
          'Look at last year\'s bank statements and card history. Note any yearly or irregular payment. You will often find three or four costs you forgot, and a sinking fund for each makes the year calmer.'
        ]
      }
    ]
  }
]

export const getPost = (slug: string) => posts.find(p => p.slug === slug)
