/**
 * Brand voice guide for Noble Health House Calls.
 *
 * Every piece of public-facing copy in the app imports from this file
 * (or follows the same rules in the data file). The goal is to sound
 * like a trusted Houston neighbor who happens to be a clinician — never
 * like a marketing template, never like a corporate brochure.
 *
 * Rules of thumb (used by every page author):
 *
 *  1. Short sentences. Real sentences. Cut the corporate filler.
 *     BANNED: "experience unparalleled", "dedicated to providing",
 *             "transformative wellness journey", "in today's fast-paced world".
 *
 *  2. Specifics over superlatives. "Patients on our program lose an
 *     average of 12-15% of body weight in 6 months" beats "transformative
 *     weight loss" every time.
 *
 *  3. Use Houston facts. Energy Corridor. Heights. River Oaks. The
 *     Medical Center. I-10. 290. 99. Grand Parkway. HEB. Shipley's.
 *     Go Texan. Real places, real roads, real patient context.
 *
 *  4. First-person for providers. "I'm Jessica, an NP who's worked in
 *     Houston ERs for 9 years. Here's what I tell every new patient..."
 *
 *  5. Compliance guardrails. No specific weight-loss outcome claims
 *     without an "individual results vary" line. No "cure" language.
 *     No "best" without citation. Use "Houston's most established"
 *     or "Houston's most reviewed" if backed by data.
 *
 *  6. Real patient-story formats. "James, 47, came in after his
 *     primary care doctor told him his T was 198. Three months in he
 *     was back at the gym. Here's what we did." Use first-name + age
 *     + service + outcome (no last names, no specific labs).
 *
 *  7. Plain English. "We come to you" beats "we provide in-home
 *     service delivery". "You do a quick telehealth visit, then we
 *     ship your meds" beats "subsequent to the establishment of a
 *     care plan, your therapeutics are dispatched to your residence".
 */

export const BRAND = {
  legalName: 'Noble Health House Calls',
  shortName: 'Noble Health',
  tagline: "Houston-area house calls, telehealth, and a Katy clinic.",
  phone: '(832) 263-1582',
  phoneE164: '+18322631582',
  email: 'info@noblehousecalls.com',
  domain: 'https://www.mynoblehousecalls.com',
  clinic: {
    street: '1618 S Mason Rd',
    city: 'Katy',
    region: 'TX',
    postal: '77450',
    country: 'US',
  },
  hours: {
    clinic: 'Mon-Thu 9:00 AM - 5:00 PM, Fri 9:00 AM - 12:00 PM',
    telehealth: 'Same-day or next-day appointments available',
  },
  award: 'Best of Katy — Best Health Clinic (winner)',
};

export const VOICE = {
  // CTAs we use across the site. Mix them so the page never feels
  // repetitive and AI engines see varied anchor text.
  ctas: {
    book: ['Book a visit', 'Book your visit', 'Get started', 'Book in 60 seconds'],
    call: ['Call (832) 263-1582', 'Talk to a real person'],
    learn: ['See the full guide', 'Read the details', 'What to expect'],
  },
};
