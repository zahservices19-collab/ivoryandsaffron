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
    slug: 'how-to-plan-a-week-of-meals-and-groceries',
    title: 'How to plan a week of meals and write a grocery list that works',
    summary: 'A short weekly routine: check the pantry, choose the meals, then shop from one list.',
    date: '2026-12-24',
    productSlug: 'weekly-meal-planner',
    sections: [
      {
        heading: 'Check what you already have',
        paragraphs: [
          'Look in the pantry, fridge and freezer before you plan. Write down what needs using soon and build two or three meals around it. This is the easiest way to avoid buying something you already own.'
        ]
      },
      {
        heading: 'Look at the week before you choose meals',
        paragraphs: [
          'Mark the busy evenings, guests and meals you will eat out. Put quick dishes or leftovers on the busy days and keep longer cooking for the days you have time. You do not need to plan every meal. Planning the main meal of each day is a good start.'
        ]
      },
      {
        heading: 'Keep a short list of family favourites',
        paragraphs: [
          'Write down ten meals your household already likes. When you cannot think of anything, pick from that list. Add one new recipe a week if you want variety, and drop it if nobody enjoys it.'
        ]
      },
      {
        heading: 'Group the grocery list by aisle',
        paragraphs: [
          'Sort items into groups such as vegetables and fruit, dairy, meat, dry goods and household. You walk the shop once and are less likely to forget things. Check food labels for allergens that matter to your household.'
        ]
      }
    ]
  },
  {
    slug: 'how-to-use-a-habit-and-wellness-tracker',
    title: 'How to use a habit tracker without giving up after a week',
    summary: 'Track a few things, keep it quick, and look back at the end of the month.',
    date: '2026-12-24',
    productSlug: 'wellness-tracker',
    sections: [
      {
        heading: 'Start with three habits',
        paragraphs: [
          'A long list is hard to fill in every day. Choose two or three habits that matter to you now, such as a glass of water in the morning, a short walk or a set bedtime. You can add more once filling in the page feels normal.'
        ]
      },
      {
        heading: 'Pick one time to fill it in',
        paragraphs: [
          'Tie the tracker to something you already do, such as making tea in the evening. Leave the page and a pen where you will see them. It should take about a minute.'
        ]
      },
      {
        heading: 'Treat a missed day as information',
        paragraphs: [
          'An empty box is not a failure. Carry on the next day. If the same habit is empty most of the week, make it smaller or move it to a better time.'
        ]
      },
      {
        heading: 'Review once a month',
        paragraphs: [
          'Look back over water, sleep, movement and mood. Ask what helped on the good weeks. A paper log is for your own reflection and is not medical advice. Speak to a doctor about any health concern.'
        ]
      }
    ]
  },
  {
    slug: 'ramadan-activities-for-kids-2027',
    title: 'Ramadan 2027 with children: simple daily activities to try',
    summary: 'Gentle ideas to help children feel part of the month, from moon watching to a kindness jar.',
    date: '2026-12-24',
    productSlug: 'ramadan-adventure-2027-kids',
    sections: [
      {
        heading: 'When Ramadan 2027 is expected',
        paragraphs: [
          'Ramadan is expected to begin on 8 February 2027, subject to moon sighting. Check your local announcement nearer the time. Starting your preparations in January gives you time to print pages and gather colours.'
        ]
      },
      {
        heading: 'One small mission a day',
        paragraphs: [
          'Children enjoy a clear task they can finish. Ideas include helping to set the table, saying thank you to someone, sharing a toy or calling a grandparent. Let them colour a star when it is done.'
        ]
      },
      {
        heading: 'Watch the moon together',
        paragraphs: [
          'Draw the shape of the moon every few evenings. Over the month children can see it grow and shrink, and they can count down to Eid.'
        ]
      },
      {
        heading: 'Fill a kindness jar',
        paragraphs: [
          'Each time someone does something kind, write it on a slip of paper and drop it in a jar. Read the slips together at the end of the month.'
        ]
      },
      {
        heading: 'Make something for Eid',
        paragraphs: [
          'A homemade card for a relative or neighbour is a quiet activity for the last few days. Every family observes Ramadan in its own way, so choose what suits your child and your home.'
        ]
      }
    ]
  },
  {
    slug: 'a-weekly-reset-for-money-meals-and-habits',
    title: 'A weekly reset for money, meals and habits',
    summary: 'One sitting a week to check your spending, plan dinners and pick your habits.',
    date: '2026-12-24',
    productSlug: 'planner-bundle',
    sections: [
      {
        heading: 'Choose a regular time',
        paragraphs: [
          'Pick a quiet half hour, for example on the weekend. Doing the three jobs together means you remember all of them, and each one helps the next.'
        ]
      },
      {
        heading: 'Money first',
        paragraphs: [
          'Write down what you spent this week, check which bills are due next and compare the total with your monthly budget. Decide on a spending limit for the coming week, including food.'
        ]
      },
      {
        heading: 'Then meals',
        paragraphs: [
          'With the food limit in mind, check the pantry, choose your dinners and write the grocery list.'
        ]
      },
      {
        heading: 'Then habits',
        paragraphs: [
          'Look at last week\'s water, sleep and habit boxes. Keep what worked and choose one small thing to improve. Stop there. A reset you can finish is one you are likely to repeat.'
        ]
      }
    ]
  },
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
          'A budget starts with one number: the money you take home each month, after tax and deductions. If your pay changes from month to month, review recent amounts as context, plan cautiously around the money you actually have available, and revise the plan as payments arrive.'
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
        heading: 'A worked example in US dollars',
        paragraphs: [
          'Imagine a monthly take-home pay of $2,000. Under the rule, that becomes $1,000 for needs, $600 for wants and $400 for savings or extra debt payments. Rent, utilities, groceries, transport and minimum loan payments would fit inside the first $1,000. Dining out, streaming subscriptions, clothes and hobbies would come from the $600. The $400 goes to an emergency fund first, then to goals.',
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
          'Write down the cost and the month it is due. Divide the cost by the number of months you have left until then. Put that amount into a separate sinking fund line in your budget each month. For example, if a bill is $600 due in 12 months, that is $50 a month.'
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
