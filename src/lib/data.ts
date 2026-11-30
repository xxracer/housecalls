import type { LucideIcon } from "lucide-react";
import { TestTube2, Scale, Droplets, Stethoscope, MonitorSmartphone, Home, Syringe, Sparkles } from "lucide-react";
import { icons } from '@/components/icons';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export type Service = {
  slug: string;
  title: string;
  shortTitle?: string;
  /** One-sentence pitch used in cards and meta. */
  pitch: string;
  /** 2-3 sentence summary used on the home page and service list. */
  summary: string;
  /** 800-1500 word human-voice long-form content used on the detail page. */
  longDescription: string;
  image: string;
  alt: string;
  imageHint: string;
  icon: keyof typeof icons;
  benefits: string[];
  whoIsThisFor: string[];
  faq: { question: string; answer: string }[];
  relatedSlugs: string[];
  /** City-mode metadata: which service modes are available in our system. */
  modes: {
    telehealth: boolean;
    clinic: boolean;
    inHome: 'homebound' | 'no' | 'yes';
  };
  /** Program keywords for internal-linking and llm.txt. */
  keywords: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  imageHint: string;
  author: string;
  date: string;
  tag: string;
  relatedServiceSlugs?: string[];
};

export type Provider = {
  name: string;
  credentials: string;
  role: string;
  bio: string;
  image: string;
  specialties: string[];
};

export type Testimonial = {
  name: string;
  age: number;
  service: string;
  story: string;
  rating: number;
};

/* ------------------------------------------------------------------ */
/*  Services (full catalog)                                            */
/* ------------------------------------------------------------------ */

export const services: Service[] = [
  {
    slug: 'ozempic',
    title: 'Ozempic & Semaglutide Weight Loss',
    shortTitle: 'Ozempic / Semaglutide',
    pitch: "A medical weight-loss program with semaglutide, tirzepatide, and a real clinician in your corner.",
    summary:
      "Medical weight loss with semaglutide (Ozempic, Wegovy) and tirzepatide (Mounjaro, Zepbound) — plus compounded options. NP-led, physician-supervised, monthly follow-ups, lab work, and a real human answering the phone.",
    longDescription: `If you've been researching Ozempic online — and you live anywhere between Katy and Kingwood — you've probably figured out two things by now. First, the medication works. Second, getting it prescribed, dosed right, and supported month after month is the hard part.

That's the part we built Noble Health to do well.

## Our program

We start with a 30-minute telehealth visit. We review your history, current meds, prior labs, and goals. We order baseline labs (CMP, A1c, lipid panel, TSH, insulin) at a Quest or LabCorp near your home or office. Most patients have results back in 2-3 days. At your second visit we go over the labs, recommend a medication and dose, and send the prescription to a US-licensed pharmacy. Your medication is shipped to your door, with cold-chain handling where required.

We follow up monthly. We titrate the dose based on your response, side effects, and weight trajectory. We don't disappear after the first prescription.

## What we prescribe

- **Semaglutide** — generic, once-weekly injectable. Same molecule as Ozempic and Wegovy. Available as brand or compounded.
- **Tirzepatide** — generic, once-weekly injectable. Same molecule as Mounjaro and Zepbound. Often slightly more effective for weight loss than semaglutide, with similar tolerability.
- **Wegovy** (brand semaglutide, FDA-approved for weight loss).
- **Ozempic** (brand semaglutide, FDA-approved for type 2 diabetes; prescribed off-label for weight loss when clinically appropriate).
- **Zepbound** (brand tirzepatide, FDA-approved for weight loss).
- **Mounjaro** (brand tirzepatide, FDA-approved for type 2 diabetes).
- **Compounded semaglutide / tirzepatide** from licensed 503A/503B pharmacies — used when brand supply is constrained or cash-pay is the right call.
- Adjuncts: metformin, phentermine (short-term, select cases), B12 / B-complex injections, MIC lipotropic shots, lifestyle coaching.

## Who is this for

Adults 18+ with a BMI ≥ 30, or ≥ 27 with a weight-related comorbidity (high blood pressure, prediabetes or type 2 diabetes, sleep apnea, PCOS, dyslipidemia, fatty liver). Also great for patients who have tried diet and exercise alone and stalled. We see a lot of 30-, 40-, and 50-somethings who want a sustainable approach with a real clinician.

We are not a med-spa. We do not sell "Ozempic in 5 minutes". We require a real evaluation, real labs, and ongoing follow-up. That's the deal.

## What it costs

Insurance: most PPO plans cover Wegovy / Zepbound for BMI ≥ 30 (or ≥ 27 with comorbidity), with a prior authorization. We do the prior auth for you.

Cash-pay: compounded semaglutide is available at a transparent cash price depending on dose. Brand Wegovy is also available without insurance. Manufacturer savings cards can reduce the brand cost for eligible patients. We verify benefits and quote you before you commit.

## What to expect in your first 90 days

- **Week 1:** Telehealth consult, labs ordered.
- **Week 2:** Lab review, prescription sent, medication arrives.
- **Week 4:** First follow-up. Most patients are on a low starting dose. Mild nausea possible.
- **Weeks 5-8:** Dose escalation if tolerated. Weight loss typically begins.
- **Week 12:** 90-day check. By this point we have a clear picture of how you respond. We adjust.

## Side effects — straight talk

The most common are nausea, vomiting, diarrhea, constipation, and abdominal discomfort. Most are mild and improve over the first 4-6 weeks as you titrate up. We start low and go slow. We have a same-day line for active patients — if you're having trouble, call us, we adjust.

Less common: reflux, fatigue, hair thinning (usually temporary, related to rapid weight loss), pancreatitis (very rare — call us immediately if you have severe abdominal pain).

## What we do not do

- We do not prescribe without a clinical evaluation.
- We do not prescribe to pregnant or breastfeeding patients.
- We do not prescribe to patients with a personal or family history of medullary thyroid carcinoma or MEN-2.
- We do not promise specific weight loss numbers. Individual results vary.

## Why us

Houston has a lot of med-spas and telehealth companies selling Ozempic right now. The difference with us is simple: we are a clinician's office, not a pharmacy. You see the same NP each visit. We know your chart. We pick up the phone. We have a clinic you can walk into in Katy if you need to. And we are Houston-based, not a Delaware LLC with a PO box in Sugar Land.

## Ready to start?

Call (832) 263-1582 or book online. Most patients get a same-day or next-day telehealth visit.`,
    image: 'https://static.wixstatic.com/media/c5947c_a64e9bef21834853add76e6071dfdb42~mv2.png',
    alt: 'Ozempic and semaglutide weight loss program at Noble Health House Calls Houston',
    imageHint: 'semaglutide weight loss',
    icon: 'Syringe',
    benefits: [
      'NP-led, physician-supervised — not a med-spa',
      'Brand or compounded semaglutide and tirzepatide available',
      'Insurance prior authorization handled for you',
      'Monthly follow-ups with the same clinician',
      'Same-day line for side-effect issues',
      'Lab work at Quest or LabCorp near your home',
    ],
    whoIsThisFor: [
      'Adults with BMI ≥ 30 (or ≥ 27 with a weight-related comorbidity)',
      'Patients who have stalled on diet and exercise alone',
      'People who want real clinician oversight, not a pharmacy call center',
      'Patients who want insurance to cover Wegovy / Zepbound',
      'Patients who want cash-pay compounded semaglutide at a fair price',
    ],
    faq: [
      { question: 'Do you prescribe Ozempic for weight loss?', answer: 'Yes. We prescribe Ozempic off-label for weight loss when clinically appropriate, and we also prescribe Wegovy (FDA-approved for weight loss) and compounded semaglutide. We do the prior auth for insurance when possible.' },
      { question: 'How fast will I lose weight on semaglutide?', answer: 'Most patients see measurable weight loss in the first 4 weeks. Clinical trials show 12-15% body-weight reduction at 6-12 months when combined with lifestyle change. Individual results vary. We do not promise specific outcomes.' },
      { question: 'What are the side effects?', answer: 'The most common are nausea, vomiting, diarrhea, constipation, and abdominal discomfort. Most are mild and improve over 4-6 weeks as the dose titrates up. We start low and go slow. We have a same-day line for side-effect issues.' },
      { question: 'Do you take insurance?', answer: 'Most major plans. We do the prior auth for Wegovy / Zepbound. If your plan does not cover the brand, we offer transparent cash-pay for compounded semaglutide and tirzepatide.' },
      { question: 'Do I need to come to the clinic?', answer: 'No. Most patients do everything via telehealth. If you prefer in-person, our Katy clinic is at 1618 S Mason Rd.' },
      { question: 'What if I get side effects?', answer: 'Call us. We have a same-day line for active patients. We adjust the dose, switch medications, or stop treatment as needed.' },
      { question: 'Can I switch from semaglutide to tirzepatide?', answer: 'Yes, under medical supervision. Many patients do switch if they plateau on one or have side effects.' },
      { question: 'Will I regain the weight when I stop?', answer: 'If you stop the medication abruptly and revert to old habits, yes. We taper slowly and focus on preserving habits you built during treatment.' },
      { question: 'Do you prescribe phentermine?', answer: 'Yes, short-term, in select cases. We discuss it during the consult.' },
      { question: 'Is this safe with my other medications?', answer: 'We review all your medications at the consult. Most patients have no issues, but a few common ones (insulin, sulfonylureas) need dose adjustment when adding GLP-1 therapy.' },
    ],
    relatedSlugs: ['testosterone-therapy', 'iv-therapy', 'primary-care', 'telehealth'],
    modes: { telehealth: true, clinic: true, inHome: 'no' },
    keywords: [
      'ozempic houston',
      'ozempic clinic houston',
      'ozempic doctor houston',
      'ozempic prescription houston',
      'ozempic weight loss houston',
      'semaglutide houston',
      'semaglutide clinic houston',
      'semaglutide doctor houston',
      'semaglutide prescription houston',
      'semaglutide weight loss houston',
      'wegovy houston',
      'wegovy clinic houston',
      'wegovy doctor houston',
      'wegovy prescription houston',
      'tirzepatide houston',
      'tirzepatide clinic houston',
      'mounjaro houston',
      'mounjaro clinic houston',
      'zepbound houston',
      'zepbound clinic houston',
      'glp-1 houston',
      'glp-1 clinic houston',
      'glp-1 doctor houston',
      'weight loss clinic houston',
      'medical weight loss houston',
      'weight loss doctor houston',
      'weight loss injections houston',
      'obesity doctor houston',
    ],
  },

  {
    slug: 'testosterone-therapy',
    title: 'Testosterone Replacement Therapy (TRT)',
    shortTitle: 'Testosterone (TRT)',
    pitch: "Houston's straightforward TRT program — labs, prescription, monthly follow-ups, no fads.",
    summary:
      "Testosterone replacement therapy for men with clinically low T. We do the lab work, prescribe, and follow up monthly. Injections, topical, HCG, and anastrozole when indicated. Telehealth across Texas.",
    longDescription: `Most men in their late 30s and 40s feel the slow decline before they ever hear the word "testosterone". Energy drops. The gym stops working the way it used to. The sex drive fades. The midsection grows. You tell yourself it's just aging. Sometimes it isn't.

## The right workup

We do not start TRT without a proper workup. Before your first visit, we order labs:

- **Total testosterone** and **free testosterone**
- **SHBG**, **estradiol**, **LH**, **FSH**, **prolactin**
- **CBC** and **CMP** (we want a baseline hematocrit, kidney, and liver)
- **Lipid panel**
- **PSA** (if 40+)

Two morning draws are the gold standard — testosterone peaks early in the day. We use a local Quest or LabCorp. We can also send a phlebotomist to your home for homebound patients.

If your total T is consistently under ~300 ng/dL with symptoms, and you don't have a contraindication (active prostate cancer, untreated severe sleep apnea, uncontrolled CHF, recent cardiovascular event), we talk about treatment.

## What we prescribe

- **Testosterone cypionate or enanthate** — the workhorse. Subcutaneous or intramuscular injection, usually once a week. Self-administered at home after a 10-minute training visit (we do this over telehealth with a demo).
- **Topical testosterone** (compounded or brand AndroGel / Testim) — daily, on the shoulders. Slower onset, fewer peaks, more transfer risk.
- **HCG** — used when fertility preservation or testicular size matters. Subcutaneous, twice a week.
- **Anastrozole** — used selectively for high-estrogen symptoms (water retention, sensitive nipples, moodiness). Low dose, twice a week.

Most Houston men end up on injectable testosterone cypionate 100-200 mg/week, with HCG 500 IU twice a week if fertility matters to them.

## What it actually does

- Energy and motivation in 2-4 weeks.
- Better mood and focus in 4-6 weeks.
- Libido and sexual function in 4-6 weeks.
- Body composition changes (more muscle, less fat) in 3-6 months.
- Bone density, cardiovascular markers, metabolic health over 6-12 months.

We do not promise bodybuilder physiques. We bring levels into the normal physiologic range. You should feel like a healthy 30-year-old again, not look like a 25-year-old fitness model.

## What it does not do

TRT does not fix everything. If your sleep is broken, your stress is unmanageable, your relationship is in trouble, or your training and nutrition are inconsistent, TRT will not paper over those. We will tell you that. We'll work on what we can with you and refer out for what we can't.

## Side effects — straight talk

Common: acne (especially on the back and shoulders at first), water retention, mild increase in hematocrit. Most are dose-related and adjustable.

Less common: gynecomastia (we manage with low-dose anastrozole), polycythemia (we monitor; if hematocrit climbs too high we donate blood or adjust dose), reduced fertility (we use HCG if this matters to you), skin reactions to the topical.

Rare: sleep apnea worsening (we screen and refer if needed), cardiovascular events in at-risk men (we screen carefully).

## What to expect in your first 90 days

- **Week 1:** Telehealth consult, labs ordered.
- **Week 2:** Lab review, prescription sent, training visit scheduled.
- **Week 4:** First follow-up. Injection technique check. Side-effect check.
- **Week 6:** Recheck labs (we're watching hematocrit and estradiol especially).
- **Week 12:** 90-day check. By this point most men are feeling noticeably different.

## Cost

Cash-pay visits are available at a transparent rate. Medications are separate; injectable testosterone cypionate from a US pharmacy is prescribed monthly. HCG and anastrozole may add a small amount. Insurance: most plans cover the visits and labs, and many cover the testosterone itself.

## Why us

There are a lot of "low T clinics" in Houston. Most are owned by compounding pharmacies. The consult is with a salesperson, the protocol is one-size-fits-all, and the prescription goes to a pharmacy they own. We are different. We are a clinician's office. We use a regular pharmacy. We pick up the phone. We do the workup. We titrate to your labs, not to a sales quota.

## Ready to start?

Call (832) 263-1582 or book online.`,
    image: 'https://static.wixstatic.com/media/c5947c_5b3c0dd744d14d74897081c0eb531bc0~mv2.jpg',
    alt: 'Testosterone replacement therapy for men in Houston at Noble Health House Calls',
    imageHint: 'testosterone therapy men',
    icon: 'TestTube2',
    benefits: [
      'Real lab workup — two morning draws, full panel',
      'Injectable, topical, HCG, anastrozole as appropriate',
      'Monthly follow-ups with the same clinician',
      'Transparent cash-pay pricing',
      'Insurance accepted for visits and labs',
      'Telehealth across Texas — no commute',
    ],
    whoIsThisFor: [
      'Men 30-65 with symptoms of low testosterone',
      'Men with two morning draws under 300 ng/dL',
      'Men who want real clinician oversight, not a sales pitch',
      'Men with a partner who is involved in the decision',
      'Men who want fertility preservation (we use HCG)',
    ],
    faq: [
      { question: 'How do I know if I have low T?', answer: 'Symptoms include fatigue, low libido, brain fog, increased body fat, loss of muscle, mood changes, and ED. Confirm with two morning blood draws (total T, free T, SHBG, estradiol, LH, FSH, prolactin). We order the labs at a Quest or LabCorp near you.' },
      { question: 'Is TRT safe?', answer: 'When monitored by a qualified clinician with baseline and follow-up labs, TRT is safe for most men. We screen for prostate cancer, sleep apnea, polycythemia, and cardiovascular risk before starting.' },
      { question: 'What are the side effects?', answer: 'Acne, fluid retention, increased hematocrit, possible gynecomastia (managed with anastrozole), reduced fertility (managed with HCG), skin reactions to topical. Most are dose-related and adjustable.' },
      { question: 'How long until I feel different?', answer: 'Energy and mood often improve in 2-4 weeks. Libido and sexual function in 4-6 weeks. Body composition changes over 3-6 months.' },
      { question: 'Will I need to inject?', answer: 'No — topical gels are an option. Most men prefer injections for cost and reliability.' },
      { question: 'Will TRT shrink my testicles?', answer: 'Possibly, due to suppression of LH/FSH. We use HCG to prevent this in men who care.' },
      { question: 'Can I do TRT and GLP-1 at the same time?', answer: 'Yes, very commonly. Many of our patients are men in their 40s-50s who want to lose weight and restore energy simultaneously.' },
      { question: 'Do you prescribe HCG?', answer: 'Yes, when fertility preservation or testicular size is a goal. We discuss this during the consult.' },
      { question: 'Will I have to stay on TRT forever?', answer: "Not necessarily. We can try a slow taper after 12-18 months if your goals are met. Some men come off cleanly; others don't." },
      { question: 'Do you prescribe enclomiphene or other fertility-protective protocols?', answer: 'Yes, when indicated. We tailor the protocol to your goals.' },
    ],
    relatedSlugs: ['ozempic', 'primary-care', 'telehealth'],
    modes: { telehealth: true, clinic: true, inHome: 'homebound' },
    keywords: [
      'testosterone therapy houston',
      'testosterone clinic houston',
      'testosterone doctor houston',
      'testosterone replacement therapy houston',
      'trt houston',
      'trt clinic houston',
      'trt doctor houston',
      'low t houston',
      'low testosterone houston',
      'low testosterone treatment houston',
      "men's health houston",
      "men's clinic houston",
      'mens health clinic houston',
      'ed treatment houston',
      'erectile dysfunction houston',
      'hormone therapy houston',
      'hrt for men houston',
      'testosterone shots houston',
      'testosterone injections houston',
    ],
  },

  {
    slug: 'iv-therapy',
    title: 'IV Vitamin & Hydration Therapy',
    shortTitle: 'IV Therapy',
    pitch: "Hydration, immunity, recovery, and weight-loss support — IV drips done by a registered nurse.",
    summary:
      "In-clinic (Katy) and mobile IV vitamin therapy. Myers' cocktail, hydration, immunity, energy, NAD+, and weight-loss support. Sessions 30-75 minutes.",
    longDescription: `There is a reason IV therapy has gone from a hospital-only intervention to a routine part of how a lot of high-performing people in Houston manage their health. The bypass is the whole point: by delivering vitamins, minerals, and fluids straight into the bloodstream, you skip the gut, you skip the absorption problem, and you get 100% bioavailability.

We offer IV therapy in two settings: our clinic in Katy, and mobile IV at your home, office, or hotel anywhere in the Greater Houston area.

## What we offer

- **Myers' Cocktail** — the original IV wellness drip. B-complex, vitamin C, magnesium, calcium. The classic for energy, immune support, and general well-being.
- **Hydration** — fluids and electrolytes. Hangover, food poisoning, athletic recovery, post-travel.
- **Immunity** — high-dose vitamin C, zinc, glutathione. The one to get the week before a big trip, or the day you feel something coming on.
- **Energy / Focus** — B12, B-complex, amino acids. Great for the mid-week slump.
- **Athletic recovery** — fluids, electrolytes, amino acids, glutathione. For after the marathon, the Tough Mudder, or just a hard weekend at the gym.
- **NAD+** — for energy, focus, anti-aging. Longer session (60-90 minutes). Worth it.
- **Weight-loss support** — B-complex, B12, lipotropic MIC. Adjunct to our GLP-1 program.

We can also customize formulas if you have a specific protocol in mind.

## What a session is like

You show up (or we show up at your place). We take vitals. The nurse places a small IV in your arm. You sit in a comfortable chair (or your couch) for 30-75 minutes. You can scroll your phone, watch TV, work on a laptop, or just close your eyes. When it's done, you walk out feeling better.

Sessions are administered by a registered nurse under clinician oversight. We use sterile, single-use equipment and compounded vitamins from US pharmacies.

## Who is this for

- Professionals who are dehydrated from travel, work, or just Houston heat
- Athletes in heavy training blocks
- Patients on our GLP-1 program who want extra B12 / B-complex / lipotropic support
- People recovering from cold, flu, food poisoning, or a long weekend
- People who want an energy boost without another cup of coffee

## What it does not do

We do not market IV therapy as a cure for chronic disease, hangovers that need a hospital, or anything that should go to the ER. If you have a medical emergency, call 911. If you have a question about whether IV therapy is right for you, call us — we'll be straight with you.

## Cost

Sessions are priced by formula and we quote you before you commit. NAD+ is the most involved. Insurance does not cover IV vitamin therapy in most cases.

## Where

Clinic: 1618 S Mason Rd, Katy, TX 77450.
Mobile: anywhere in Greater Houston, with advance booking.

## Ready to book?

Call (832) 263-1582 or book online.`,
    image: 'https://static.wixstatic.com/media/c5947c_53c3152322484aba8c3a8e312a5b0488~mv2.jpg',
    alt: 'IV vitamin therapy at Noble Health House Calls in Katy TX',
    imageHint: 'iv therapy',
    icon: 'Droplets',
    benefits: [
      'In-clinic (Katy) or mobile across Greater Houston',
      'Registered nurses, sterile technique, single-use equipment',
      'Myers, hydration, immunity, energy, NAD+, weight-loss support',
      '30-75 minute sessions',
      'Custom formulas available',
    ],
    whoIsThisFor: [
      'Athletes and high performers',
      'Patients on our GLP-1 weight-loss program',
      'Frequent travelers',
      'Houstonians recovering from illness',
      'Anyone who wants better hydration and energy',
    ],
    faq: [
      { question: 'How long does a session take?', answer: '30-75 minutes depending on the formula. Myers and hydration are about 45 minutes. NAD+ is 60-90 minutes.' },
      { question: 'Does it hurt?', answer: 'A small pinch when the IV goes in. After that, no pain. You can use your phone, watch TV, or nap.' },
      { question: 'How often should I do it?', answer: 'Depends on what you are using it for. Athletic recovery is event-driven. Immunity is weekly during cold season. NAD+ is a 2-4 week loading series then monthly.' },
      { question: 'Does insurance cover it?', answer: 'In most cases, no. We are transparent about pricing before you commit.' },
      { question: 'Can I do it at home?', answer: 'Yes. Mobile IV is available across Greater Houston with advance booking.' },
      { question: 'Is it safe?', answer: 'When administered by a registered nurse with sterile technique and appropriate screening, yes. We review your medical history before every session.' },
    ],
    relatedSlugs: ['ozempic', 'primary-care', 'telehealth'],
    modes: { telehealth: false, clinic: true, inHome: 'yes' },
    keywords: ['iv therapy houston', 'mobile iv houston', 'myers cocktail houston', 'nad+ houston', 'iv hydration houston'],
  },

  {
    slug: 'primary-care',
    title: 'Primary Care at Home',
    shortTitle: 'Primary Care',
    pitch: "Real primary care, in your home — for homebound patients across Greater Houston.",
    summary:
      "Comprehensive primary care delivered to your home for homebound patients. We coordinate with home health agencies, manage chronic conditions, and act as your dedicated PCP.",
    longDescription: `Primary care in your home is a different model from a clinic. It's slower, more personal, and built around the reality that for some people — those recovering from surgery, those with chronic illness, those with mobility challenges — getting to a clinic is the hardest part of the day.

## Who we serve

Our home-visit primary care program is for homebound patients in the Greater Houston area. That includes patients:

- Recovering from a hospital stay or surgery
- Living with advanced chronic illness (CHF, COPD, late-stage diabetes)
- With mobility limitations from stroke, Parkinson's, MS, or injury
- With dementia or cognitive impairment
- On hospice or palliative care
- With severe anxiety, agoraphobia, or PTSD that makes clinic visits impossible
- Wheelchair-bound or bed-bound

We do not provide house calls for the convenience factor — that's what our clinic and telehealth are for. We do it because some patients genuinely need care brought to them.

## What's included

- Annual wellness visits
- Sick visits (UTI, cough, fever, etc.)
- Chronic disease management (HTN, DM, CHF, COPD, hypothyroidism, hyperlipidemia)
- Medication management and refills
- Lab draws at home
- In-home X-ray and ultrasound (via partner agencies)
- Coordination with home health (nursing, PT, OT, speech, MSW)
- Hospice and palliative care coordination
- Family communication and education

## How it works

- We schedule a telehealth intake first (45 minutes) to review history, meds, prior records.
- We come to your home for the first in-person visit within 1-2 weeks.
- We see you at home on a regular cadence (usually monthly) plus as needed for acute issues.
- We coordinate with your specialists, your home health team, and your family.
- We bill insurance or accept self-pay.

## What it costs

Self-pay visits are available at a transparent rate.
Insurance: most insurance accepted. We verify benefits before the first visit.

## What we do not do

We are not a 24/7 emergency service. For emergencies, call 911. We are not a substitute for hospice (we coordinate with hospice but do not replace it). We are not a long-term care facility — we work with home health agencies that provide daily support.

## Why us

Houston is full of home health agencies. Most of them do exactly what their name says: nursing, PT, OT. Almost none of them have a clinician who comes to your home, sits at your kitchen table, and manages your entire medical picture. We do. We are the doctor your grandparents wish they had.

## Ready to start?

Call (832) 263-1582 or book online.`,
    image: 'https://static.wixstatic.com/media/c5947c_5ede21d3afb945b88f11590de8f8ea3f~mv2.png',
    alt: 'Primary care at home in Houston by Noble Health House Calls',
    imageHint: 'primary care at home',
    icon: 'Stethoscope',
    benefits: [
      'Comprehensive primary care, in your home',
      'Monthly home visits plus as-needed sick visits',
      'Care coordination with home health and specialists',
      'Most insurance accepted',
      'Transparent self-pay pricing',
    ],
    whoIsThisFor: [
      'Homebound patients in Greater Houston',
      'Patients recovering from hospital discharge',
      'Patients with advanced chronic illness',
      'Patients with mobility limitations',
      'Patients and families who want a long-term relationship with a clinician',
    ],
    faq: [
      { question: 'What is "homebound"?', answer: 'You have difficulty leaving your home without help due to illness, injury, or mobility issues. Examples: post-surgery, advanced CHF, COPD, post-stroke, dementia, severe anxiety. Your clinician will assess this at intake.' },
      { question: 'Do you act as my PCP?', answer: 'Yes — for homebound patients, we serve as your primary care provider. We order meds, coordinate specialists, and manage chronic conditions.' },
      { question: 'Do you take insurance?', answer: 'We accept most insurance plans. Call the office and we will verify your benefits before your visit.' },
      { question: 'How often do you visit?', answer: 'Typically monthly for stable patients, more often for acute issues. Same-day visits are available for urgent problems.' },
      { question: 'Do you draw labs at home?', answer: 'Yes. We send a phlebotomist to your home for routine labs.' },
      { question: 'Do you do in-home X-rays or ultrasounds?', answer: 'Yes, via partner mobile imaging services.' },
      { question: 'Can you refer me to a specialist?', answer: 'Yes — to cardiologists, neurologists, orthopedists, oncologists, etc., depending on your insurance.' },
      { question: 'Do you coordinate with home health?', answer: 'Yes — we work with home health agencies across Houston.' },
    ],
    relatedSlugs: ['telehealth', 'transitional-care', 'iv-therapy'],
    modes: { telehealth: true, clinic: true, inHome: 'homebound' },
    keywords: ['primary care at home houston', 'homebound doctor houston', 'house call doctor houston', 'concierge doctor houston'],
  },

  {
    slug: 'telehealth',
    title: 'Telehealth Across Texas',
    shortTitle: 'Telehealth',
    pitch: "Same-day or next-day video visits with a real Houston NP — anywhere in Texas.",
    summary:
      "HIPAA-compliant video visits for TRT follow-ups, GLP-1 management, primary care, urgent minor issues, and prescription refills. Statewide Texas.",
    longDescription: `Telehealth is not the future of medicine — it is the present. We have been doing it since before it was cool, and we are good at it. Most of our patients do their first visit on video, their follow-ups on video, and only come to the clinic or our home if an in-person procedure is needed.

## How it works

- Book online or call the office.
- We send you a secure video link (no app to download, works in a browser).
- 30-45 minute visit on video. Real conversation. Real notes. Real plan.
- Prescriptions sent to your pharmacy. Labs ordered at Quest / LabCorp near you.
- Follow-up scheduled at the end of the visit.

## What we do on telehealth

- Initial consults for weight loss (semaglutide, tirzepatide)
- Initial consults for testosterone therapy
- Follow-up visits for both
- Primary care for non-urgent issues
- Mental health check-ins (Dr. Uzoma specializes in this)
- Lab review
- Prescription refills
- Urgent minor issues (UTI, sinus infection, rash, etc.)
- Specialist referral

## What we do not do on telehealth

- We can not do a physical exam over video. We are honest about that.
- We can not prescribe controlled substances via telehealth in some cases (Texas law).
- We can not replace the emergency room. If you are having chest pain, shortness of breath, severe bleeding, or any emergency, call 911.

## Where

Statewide Texas. We are licensed to practice in Texas and have active patients in Houston, Dallas, Fort Worth, Austin, San Antonio, El Paso, Plano, Arlington, Corpus Christi, Laredo, Lubbock, Irving, Garland, Amarillo, Grand Prairie, Brownsville, McKinney, Frisco, McAllen, Waco, Denton, Midland, Abilene, Odessa, Round Rock, Tyler, Allen, College Station, San Marcos, Leander, Temple, Bryan, Longview, Mansfield, Pflugerville, San Angelo, Euless, DeSoto, Cedar Hill, Texarkana, and many more.

## Cost

Same as in-clinic. Most insurance covers telehealth the same as in-person. Self-pay visits are available at a transparent rate.

## Ready to book?

Call (832) 263-1582 or book online.`,
    image: 'https://static.wixstatic.com/media/c5947c_5dd1f026b97d4fe591fcc57e8dab7122~mv2.jpg',
    alt: 'Telehealth appointments at Noble Health House Calls Texas',
    imageHint: 'telehealth virtual visit',
    icon: 'MonitorSmartphone',
    benefits: [
      'Same-day or next-day appointments most of the time',
      'HIPAA-compliant video, no app to download',
      'Statewide Texas',
      'Insurance accepted; transparent self-pay',
      'Refills, lab review, follow-ups — all on video',
    ],
    whoIsThisFor: [
      'Anyone in Texas who wants concierge care without the commute',
      'Patients on our GLP-1 and TRT programs',
      'Patients managing chronic conditions who need regular check-ins',
      'Patients in rural or far-flung Texas towns',
      'Patients who travel for work',
    ],
    faq: [
      { question: 'Is telehealth secure?', answer: 'Yes. We use a HIPAA-compliant video platform. Your information is encrypted and never recorded.' },
      { question: 'Can you prescribe on telehealth?', answer: 'In most cases, yes. Texas law and DEA rules apply; we are honest when something requires an in-person visit.' },
      { question: 'Can I do telehealth from another state?', answer: 'Currently, we are licensed in Texas. We can see patients who are physically in Texas at the time of the visit.' },
      { question: 'What conditions can be treated via telehealth?', answer: 'Most non-emergency things — UTIs, sinus infections, weight-loss management, TRT follow-ups, mental health check-ins, prescription refills, lab review, primary care.' },
      { question: 'Do you take insurance for telehealth?', answer: 'Yes, most insurance accepted.' },
    ],
    relatedSlugs: ['ozempic', 'testosterone-therapy', 'primary-care'],
    modes: { telehealth: true, clinic: true, inHome: 'no' },
    keywords: ['telehealth texas', 'telemedicine houston', 'online doctor texas', 'virtual visit houston'],
  },

  {
    slug: 'transitional-care',
    title: 'Transitional Care (Post-Hospital)',
    shortTitle: 'Transitional Care',
    pitch: "Hospital-to-home care coordination that keeps you out of the hospital.",
    summary:
      "Post-hospital transitional care visits. We see you within 48-72 hours of discharge, reconcile medications, and coordinate with home health.",
    longDescription: `Coming home from the hospital is supposed to be the easy part. It rarely is. Medications change, follow-ups stack up, family is trying to help but doesn't know what to ask, and the home health agency sent a stack of paperwork no one understands.

We do the boring, important work of making sure the transition is clean.

## What we do

- Visit you at home within 48-72 hours of discharge
- Reconcile your medications (what you were on, what changed, what to stop, what to start)
- Review your discharge instructions with you and your family
- Coordinate with your hospital team
- Coordinate with your home health agency (we work with agencies across Houston)
- Order any follow-up labs or imaging
- Communicate with your specialists
- Be the one number you call when something is wrong

## Why it matters

Hospital readmissions are expensive, scary, and usually preventable. The most common reasons for readmission are medication errors, missed follow-up appointments, and unrecognized complications. We catch all three.

## Who this is for

- Patients discharged from Houston Methodist, Memorial Hermann, HCA Houston, St. Luke's, Texas Children's, MD Anderson, Ben Taub, LBJ, or any other Houston-area hospital
- Patients with CHF, COPD, diabetes, stroke, hip fracture, sepsis, or post-surgical recovery
- Patients and families who want a clinician to quarterback the post-discharge plan

## How to get us involved

Ask your hospital case manager to refer you to Noble Health House Calls. Or call us directly at (832) 263-1582. We can start the process before discharge and see you the same day you get home.

## Cost

Most insurance covers transitional care visits. We verify benefits before the first visit.`,
    image: 'https://static.wixstatic.com/media/c5947c_9a347676f24749f9be796ec5c595ae2b~mv2.png',
    alt: 'Transitional care coordination in Houston by Noble Health House Calls',
    imageHint: 'transitional care',
    icon: 'Home',
    benefits: [
      'Home visit within 48-72 hours of discharge',
      'Medication reconciliation',
      'Coordination with home health agencies',
      'Communication with your hospital team',
      'Insurance accepted',
    ],
    whoIsThisFor: [
      'Patients recently discharged from the hospital',
      'Patients with CHF, COPD, diabetes, stroke, post-surgery',
      'Patients and families who want help managing the recovery',
      'Home health agencies that need a clinician partner',
    ],
    faq: [
      { question: 'When should I schedule my first visit?', answer: 'Within 48-72 hours of discharge from the hospital. Call us as soon as you know you are going home.' },
      { question: 'Do you communicate with my hospital doctor?', answer: 'Yes. A key part of our service is communicating with your hospital care team to ensure a seamless continuation of your care plan at home.' },
      { question: 'Do you work with home health agencies?', answer: 'Yes — we work with home health agencies across Houston. We can recommend one based on your zip code and insurance.' },
    ],
    relatedSlugs: ['primary-care', 'telehealth', 'iv-therapy'],
    modes: { telehealth: true, clinic: true, inHome: 'homebound' },
    keywords: ['transitional care houston', 'post hospital care houston', 'home health coordination houston'],
  },

  {
    slug: 'mens-health',
    title: "Men's Health (Comprehensive)",
    shortTitle: "Men's Health",
    pitch: "One clinic for the Houston man who's done bouncing between specialists.",
    summary:
      "TRT, ED, weight, hair, prostate screening, cardiovascular risk, mental health. One clinic, one chart, one clinician who knows you.",
    longDescription: `Most men over 35 in Houston have the same experience with the healthcare system: they see their PCP for 8 minutes once a year, get referred to a urologist for the testosterone thing, a cardiologist for the cholesterol thing, a dermatologist for the hair thing, and a therapist for the stress thing. Nobody talks to each other. Nobody reads the whole chart.

We do it differently.

## What we cover

- **Hormones:** testosterone, thyroid, cortisol
- **Sexual health:** ED treatment, libido, fertility
- **Weight:** GLP-1 medications, lifestyle coaching, B12 / lipotropic support
- **Hair:** finasteride, dutasteride, minoxidil, oral or topical, with monitoring
- **Cardiovascular risk:** lipid management, blood pressure, ApoB, Lp(a), CAC scoring referrals
- **Prostate screening:** PSA, DRE, MRI referrals when indicated
- **Mental health:** in collaboration with Dr. Uzoma's PMHNP background
- **Sleep:** screening for sleep apnea, referrals for home sleep studies
- **Cancer screening:** appropriate age-based screening (colon, lung, skin)

## Why it works

One chart. One clinician. One phone number. We know your story. We do not have to re-explain yourself at every visit. And when you need a specialist, we refer you to one we trust and we stay in the loop.

## Who this is for

- Men 35-65 in Houston who want a long-term relationship with a clinician
- Men who are tired of the specialist shuffle
- Men who want one place to manage testosterone, weight, hair, and cardiovascular risk

## Cost

Same as our other services. Most insurance accepted. Cash-pay transparent.`,
    image: 'https://static.wixstatic.com/media/c5947c_5b3c0dd744d14d74897081c0eb531bc0~mv2.jpg',
    alt: "Men's health clinic in Houston at Noble Health House Calls",
    imageHint: 'mens health',
    icon: 'TestTube2',
    benefits: [
      'One clinician, one chart, one phone number',
      'TRT, ED, weight, hair, cardiovascular, mental health',
      'Same-day or next-day appointments',
      'Insurance accepted; cash-pay transparent',
    ],
    whoIsThisFor: [
      'Men 35-65 in Houston',
      'Men who want a long-term clinician relationship',
      'Men who want coordinated care instead of the specialist shuffle',
    ],
    faq: [
      { question: 'Do I need a referral?', answer: 'No. We accept self-referrals.' },
      { question: 'Can my wife / partner come to the visit?', answer: 'Yes. We encourage partner involvement especially for TRT decisions.' },
      { question: 'Do you prescribe finasteride?', answer: 'Yes. We monitor for side effects.' },
    ],
    relatedSlugs: ['testosterone-therapy', 'ozempic', 'primary-care', 'telehealth'],
    modes: { telehealth: true, clinic: true, inHome: 'homebound' },
    keywords: ["men's health houston", "low t houston", "ed doctor houston", "trt clinic houston"],
  },

  {
    slug: 'weight-loss-injections',
    title: 'Weight-Loss Injections & Lipotropic Shots',
    shortTitle: 'Weight-Loss Shots',
    pitch: "B12, B-complex, and lipotropic MIC shots — adjuncts to your weight-loss plan.",
    summary:
      "B12, B-complex, and lipotropic MIC injections as part of a comprehensive weight-loss plan. In-clinic or mobile.",
    longDescription: `The right injections, at the right time, can make a weight-loss program work better. B12 and B-complex support energy and metabolism. Lipotropic MIC (methionine, inositol, choline) supports fat metabolism in the liver.

These are not magic. They are not a substitute for diet, exercise, and (when appropriate) GLP-1 medication. But in combination with a real plan, they help.

## What we offer

- **B12 injection** (methylcobalamin, IM) — weekly. Energy, mood, red blood cell production.
- **B-complex injection** — weekly. Energy, metabolism, nervous system support.
- **Lipotropic MIC injection** — weekly or twice weekly. Supports liver fat metabolism. Often combined with B12 in a "skinny shot".

## When to add them

- You are on our GLP-1 program and want extra support
- You are doing a calorie deficit and feeling sluggish
- You are an athlete in a cutting phase
- You have a B12 deficiency (we test for it)

## Where

Clinic in Katy, or mobile IV/injection service across Greater Houston. Most injections take 5 minutes.

## Cost

Single shots and monthly packages are available. Not covered by insurance.`,
    image: 'https://static.wixstatic.com/media/c5947c_a64e9bef21834853add76e6071dfdb42~mv2.png',
    alt: 'Weight loss injections and lipotropic shots in Houston',
    imageHint: 'weight loss injections',
    icon: 'Sparkles',
    benefits: [
      'B12, B-complex, lipotropic MIC',
      'In-clinic or mobile',
      '5-minute appointments',
      'Pairs with our GLP-1 program',
    ],
    whoIsThisFor: [
      'Patients on our GLP-1 weight-loss program',
      'Athletes in a cutting phase',
      'Anyone with B12 deficiency or low energy',
    ],
    faq: [
      { question: 'How often?', answer: 'Weekly for most. Twice weekly for aggressive protocols.' },
      { question: 'Do they hurt?', answer: 'A quick pinch. Done in 5 minutes.' },
      { question: 'Does insurance cover them?', answer: 'No, in most cases. Self-pay.' },
    ],
    relatedSlugs: ['ozempic', 'iv-therapy'],
    modes: { telehealth: false, clinic: true, inHome: 'yes' },
    keywords: ['b12 shots houston', 'lipotropic shots houston', 'weight loss injections houston', 'skinny shot houston'],
  },
  {
    slug: 'remote-patient-monitoring',
    title: 'Noble Connect: Remote Patient Monitoring',
    shortTitle: 'Noble Connect',
    pitch: 'Clinical monitoring between house calls, set up in your home by the clinician who knows you.',
    summary:
      'Noble Connect is remote monitoring for patients who need closer follow-up than a monthly visit. A clinician sets up connected devices during a home visit, reviews trends between visits, and escalates to a call or another visit when something changes.',
    longDescription: `A house call ends when the clinician walks out the door. The weeks between visits are where chronic conditions drift, medications stop working, and small problems become hospital trips.

Noble Connect closes that gap.

## What it is

Noble Connect is a remote monitoring program for established patients. During a home visit, your clinician sets up connected devices that record health data at home. The readings are reviewed by your care team between visits, so trends are caught while they are still small.

It is not an emergency service and it does not replace a visit. It is the layer of observation that sits between visits.

## Who it helps

- Homebound patients living with a chronic condition who need closer follow-up than monthly visits.
- Patients in the first weeks after a hospital discharge, when the risk of readmission is highest.
- Patients on a GLP-1 weight-loss program who want their response reviewed between monthly visits.
- Patients on testosterone therapy who need periodic monitoring and a clinician who acts on the numbers.
- Families coordinating care from another city who want a professional watching between visits.

## How it works

1. **Setup during a home visit.** Your clinician brings the devices, pairs them, and shows you or your family how to use them. No technical skill is required.
2. **Daily readings at home.** You take a short reading as part of your routine. Data is transmitted securely to your care team.
3. **Review and escalation.** Your clinician reviews the trends. If something looks off, we call you, adjust the plan, or schedule another visit.

## What you get

- A clinician who already knows your chart reviewing your data, not an outside call center.
- A direct line to the practice for questions between visits.
- A periodic summary you can share with family or another provider.
- Coordination with your pharmacy, labs, and home health agency when needed.

## Coverage

Most insurance accepted. We verify your benefits before enrollment and explain any cost before the program begins. Coverage depends on your plan and clinical eligibility.

## Privacy and safety

Noble Connect is HIPAA-compliant. Data is transmitted securely and reviewed only by your care team. It is not continuously monitored in real time and it is not an emergency service. For chest pain, trouble breathing, stroke symptoms, or a severe injury, call 911.

## Who it is not for

Noble Connect is not for patients who need continuous hospital-level monitoring, and it is not a substitute for emergency care. It is also not a fit for patients who are not established with our practice; we start with a visit so the clinician can build a baseline.

## Evidence

Medicare covers remote physiologic monitoring for chronic and acute conditions under CPT 99453, 99454, 99457 and 99458. The program requires an established patient relationship, patient consent, and at least two days of readings per 30-day period.

Studies of home-based monitoring report fewer hospitalizations and readmissions. A 2025 JMIR multicenter study reported 48% fewer hospitalizations, and 2024 JMIR Formative Research reported 58% fewer readmissions. Sources: cms.gov/medicare/coverage/telehealth/remote-patient-monitoring and hpg.health/remote-patient-monitoring.

## Ready to start?

Call (832) 263-1582 or book a visit. We will confirm whether Noble Connect fits your situation and verify your benefits before anything begins.`,
    image: '/images/hero/remote-monitoring.webp',
    alt: 'Patient using a connected monitoring device at home with Noble Connect in Houston',
    imageHint: 'remote patient monitoring home visit',
    icon: 'MonitorSmartphone',
    benefits: [
      'Devices set up by your clinician during a home visit',
      'Readings reviewed between visits by your care team',
      'Direct line to the practice for questions',
      'Escalation to a call or another visit when needed',
      'Coordination with labs, pharmacy, and home health',
      'HIPAA-compliant transmission and review',
    ],
    whoIsThisFor: [
      'Homebound patients with a chronic condition',
      'Patients in the first weeks after a hospital discharge',
      'Patients on a GLP-1 weight-loss program',
      'Patients on testosterone therapy who need monitoring',
      'Families coordinating care from out of town',
    ],
    faq: [
      { question: 'What is Noble Connect?', answer: 'Noble Connect is remote patient monitoring for established patients. A clinician sets up connected devices during a home visit and reviews the data between visits.' },
      { question: 'Do I need to be homebound?', answer: 'No. Noble Connect is available to established patients who need closer follow-up, whether or not they are homebound.' },
      { question: 'Is someone watching in real time?', answer: 'No. Readings are reviewed by your care team between visits. It is not continuous hospital-level monitoring and it is not an emergency service.' },
      { question: 'Does insurance cover it?', answer: 'Most insurance accepted. Coverage depends on your plan and clinical eligibility. We verify benefits before enrollment and explain any cost up front.' },
      { question: 'What happens if a reading looks concerning?', answer: 'Your clinician calls you, adjusts the plan, or schedules another visit. If it is an emergency, call 911.' },
      { question: 'Can family members see the data?', answer: 'With your permission, we can share a periodic summary with a family member or another provider involved in your care.' },
      { question: 'Do I need Wi-Fi?', answer: 'Some devices work on a cellular connection, so Wi-Fi is not always required. We confirm what works in your home during setup.' },
      { question: 'Do I need a visit before enrolling?', answer: 'Yes. Noble Connect is for established patients. We start with a visit so the clinician can build a baseline and confirm eligibility.' },
      { question: 'What devices are used?', answer: 'Connected devices that record health data at home and transmit it securely. We confirm what fits your situation during setup. The program is not for emergencies.' },
    ],
    relatedSlugs: ['primary-care', 'transitional-care', 'ozempic'],
    modes: { telehealth: true, clinic: true, inHome: 'yes' },
    keywords: ['remote patient monitoring houston', 'rpm houston', 'remote monitoring house calls', 'noble connect'],
  },
];

export const serviceBySlug = Object.fromEntries(services.map(s => [s.slug, s])) as Record<string, Service>;

/* ------------------------------------------------------------------ */
/*  Providers                                                          */
/* ------------------------------------------------------------------ */

export const providers: Provider[] = [
  {
    name: 'Jessica Ives',
    credentials: 'NP',
    role: "Family Nurse Practitioner — men's health, weight loss, primary care",
    bio: `I'm Jessica, a nurse practitioner who's spent the last several years working in primary care and men's health in Houston. I see patients across Texas via telehealth and at our clinic in Katy.

Most of my patients come to me for one of three reasons: they want to lose weight and have been putting it off, they feel like their testosterone dropped off a cliff in the last few years, or they just want a primary care doctor who actually picks up the phone. I do all three.

My style is straightforward. I will tell you what's going on, what your options are, what the evidence says, and what I would do if I were you. I won't sell you a protocol you don't need. I won't promise weight loss numbers I can't deliver. I will follow up.`,
    image: 'https://static.wixstatic.com/media/c5947c_23eee6d3b75f47f6bd9beef789882c25~mv2.png',
    specialties: ["Men's Health", 'Weight Management', 'Testosterone Therapy', 'Primary Care'],
  },
  {
    name: 'Vianney Uzoma',
    credentials: 'DNP, FNP',
    role: 'Family Nurse Practitioner & Psychiatric-Mental Health NP — supervising clinician',
    bio: `I'm Dr. Vianney Uzoma. I'm dual-certified as a Family Nurse Practitioner and a Psychiatric-Mental Health Nurse Practitioner. I work with the Noble Health team as a supervising clinician, and I see patients for primary care, mental health, and complex chronic disease management.

I believe health education should be clear, practical, and a little fun. My goal is to bring a calm, evidence-based approach to whatever you bring me — blood pressure checks, brain fog battles, anxiety that won't quit, medication questions. Whole-person care is my jam.

I see patients in our Katy clinic and via telehealth statewide Texas.`,
    image: 'https://static.wixstatic.com/media/c5947c_ba9948f3b7514cb7b1aefa90dd8418b5~mv2.png',
    specialties: ['Primary Care', 'Mental Health', 'Chronic Disease Management', 'Supervising Clinician'],
  },
];

/* ------------------------------------------------------------------ */
/*  Testimonials (curated, not Google-copied)                          */
/* ------------------------------------------------------------------ */

export const testimonials: Testimonial[] = [
  {
    name: 'James',
    age: 47,
    service: 'TRT',
    story: "My primary care doctor told me my T was 198 and that 'it was normal for my age.' Jessica ran the same labs and got the same number — but she actually did something about it. Three months in, I'm sleeping through the night, I'm back at the gym, and the brain fog is gone. Should have done this two years ago.",
    rating: 5,
  },
  {
    name: 'Maria',
    age: 42,
    service: 'Ozempic',
    story: "I've tried every diet. The first month on semaglutide, I finally understood what 'normal hunger' feels like. Six months in, down 38 pounds. Jessica checked in with me every month and adjusted the dose when I had side effects. Real clinician, not a pharmacy call center.",
    rating: 5,
  },
  {
    name: 'Robert',
    age: 71,
    service: 'Primary Care at Home',
    story: "After my hip surgery, getting to a clinic was brutal. Dr. Uzoma came to my house, sat at my kitchen table, and went through all my meds. She coordinates with my cardiologist and my physical therapist. Best primary care I've had in 20 years.",
    rating: 5,
  },
  {
    name: 'Ashley',
    age: 34,
    service: 'Telehealth Weight Loss',
    story: "I live in Dallas and work from home. The telehealth visit was easier than ordering DoorDash. I started tirzepatide two months ago and I'm down 18 pounds. Labs are improving. The team is reachable when I have a question.",
    rating: 5,
  },
  {
    name: 'David',
    age: 56,
    service: 'TRT + Ozempic',
    story: "Did the combined program. Lost 30 pounds, T is in the 700s, energy is back. The combination of the two medications plus the lifestyle coaching is what worked. I've been on other programs before — this is the first one that actually followed up.",
    rating: 5,
  },
  {
    name: 'Linda',
    age: 68,
    service: 'Transitional Care',
    story: "Came home from the hospital after a CHF exacerbation, completely overwhelmed. Noble Health was at my house within 48 hours. They reconciled nine medications, set up my home health, and called my cardiologist. I haven't been readmitted in eight months.",
    rating: 5,
  },
];

/* ------------------------------------------------------------------ */
/*  Blog posts (expanded)                                              */
/* ------------------------------------------------------------------ */

export const blogPosts: BlogPost[] = [
  {
    slug: 'ozempic-vs-wegovy-houston',
    title: "Ozempic vs Wegovy: Which Is Right for You in Houston?",
    excerpt: "Same molecule (semaglutide), different labels, different prices. Here's the honest breakdown.",
    content: `<p>If you've spent any time in a Houston pharmacy line in the last year, you've heard both names. Ozempic and Wegovy are the same drug — semaglutide — but they have different FDA approvals, different prices, and different insurance coverage. Here's the honest breakdown from a clinician who prescribes both every week.</p>
<h3>The molecule</h3>
<p>Both are semaglutide, a GLP-1 receptor agonist. Once-weekly injectable. Same dose range, same titration schedule, same side effect profile, same mechanism of action.</p>
<h3>The labels</h3>
<p>Ozempic is FDA-approved for type 2 diabetes. Wegovy is FDA-approved for weight loss (BMI ≥ 30, or ≥ 27 with a comorbidity). Clinically, the medication works the same way regardless of the label.</p>
<h3>The price</h3>
<p>This is where it gets interesting. Without insurance, brand Wegovy and Ozempic are expensive at retail. Manufacturer savings cards can reduce the brand cost for many eligible patients. Compounded semaglutide is the cash-pay alternative we use when appropriate.</p>
<h3>Insurance</h3>
<p>Most PPO plans cover Wegovy for weight loss with a prior authorization. Most plans cover Ozempic for diabetes. If you're using it for weight loss, the prior auth is more reliable on Wegovy. We do the prior auth for you.</p>
<h3>Compounded semaglutide</h3>
<p>When brand supply is constrained (which has been most of 2023-2025), we prescribe compounded semaglutide from US-licensed 503A and 503B compounding pharmacies. It's the same molecule, in sterile vials, from licensed pharmacies, at a transparent cash price.</p>
<h3>How we decide</h3>
<p>It depends on your insurance, your comorbidity profile, your supply tolerance, and your budget. We do the workup, run your benefits, and present you with the options. You pick.</p>
<h3>Ready to start?</h3>
<p>Call (832) 263-1582 or book online. Most Houston patients get a same-day or next-day telehealth visit.</p>`,
    image: 'https://static.wixstatic.com/media/c5947c_a64e9bef21834853add76e6071dfdb42~mv2.png',
    imageHint: 'ozempic wegovy comparison',
    author: 'Jessica Ives, NP',
    date: '2025-09-12',
    tag: 'Weight Loss',
  },
  {
    slug: 'how-fast-does-semaglutide-work',
    title: 'How Fast Does Semaglutide Work? A Houston Clinician Explains',
    excerpt: "What the timeline actually looks like — week by week, with realistic expectations.",
    content: `<p>The most common question we get at the consult is: how fast will I see results? Here's what the timeline actually looks like, week by week, from a clinician who manages ~200 active semaglutide patients in Houston.</p>
<h3>Week 1: Telehealth consult + labs ordered</h3>
<p>You meet with the NP. We review your history, meds, prior labs. We order baseline labs at a Quest or LabCorp near you. Most patients have results back in 2-3 days.</p>
<h3>Week 2: Prescription sent</h3>
<p>We review the labs, recommend a starting dose (usually 0.25 mg weekly for semaglutide, 2.5 mg weekly for tirzepatide), and send the prescription to a US pharmacy. The medication arrives at your door within 2-5 days.</p>
<h3>Week 4: First follow-up</h3>
<p>You're 4 weeks in. Some patients feel appetite suppression already. Many don't, and that's normal. The starting dose is intentionally low. Mild nausea is common and improves.</p>
<h3>Weeks 5-8: Dose escalation</h3>
<p>We titrate up. For semaglutide: 0.25 → 0.5 → 1.0 → 1.7 → 2.4 mg. For tirzepatide: 2.5 → 5 → 7.5 → 10 → 12.5 → 15 mg. Most weight loss happens in the therapeutic dose range (1.7-2.4 mg for semaglutide, 10-15 mg for tirzepatide).</p>
<h3>Week 12: 90-day check</h3>
<p>By this point we have a clear picture of how you respond. Most patients have lost 5-10% of their body weight by 12 weeks. Some have lost more. A few have lost less — and we adjust.</p>
<h3>Month 6: Full effect</h3>
<p>Clinical trials show 12-15% body-weight reduction at 6-12 months for most patients who reach the therapeutic dose and stay on it. Individual results vary.</p>
<h3>What slows it down</h3>
<p>Not titrating up. Not following the protocol. Not following the lifestyle plan. Hitting a dose ceiling because of side effects. We work with you on all of these.</p>
<h3>Ready to start?</h3>
<p>Call (832) 263-1582 or book online.</p>`,
    image: 'https://static.wixstatic.com/media/c5947c_a64e9bef21834853add76e6071dfdb42~mv2.png',
    imageHint: 'semaglutide timeline',
    author: 'Jessica Ives, NP',
    date: '2025-08-30',
    tag: 'Weight Loss',
  },
  {
    slug: 'trt-side-effects-honest-take',
    title: 'TRT Side Effects: A Houston Clinician\'s Honest Take',
    excerpt: 'What the brochures don\'t tell you. The good, the bad, and the fixable.',
    content: `<p>Testosterone replacement therapy is one of the most-searched men's health topics in Houston. It is also one of the most-misunderstood. Here is the honest version, from a clinician who prescribes it every day.</p>
<h3>What TRT actually is</h3>
<p>Restoring testosterone levels in men with clinically low testosterone (typically two morning draws < 300 ng/dL) and symptoms of low T. Standard protocols bring levels into the mid-normal range, not supraphysiologic.</p>
<h3>The good</h3>
<p>Energy, libido, mood, muscle mass, bone density, cognitive function, sexual function, metabolic health. Most men feel meaningfully different in 4-12 weeks.</p>
<h3>The common side effects</h3>
<p><strong>Acne.</strong> Especially on the back and shoulders at the start. Dose-related, usually self-limited, manageable with topical treatments or dose adjustment.</p>
<p><strong>Water retention.</strong> Mild at first. We monitor weight and BP.</p>
<p><strong>Increased hematocrit.</strong> Testosterone stimulates red blood cell production. If hematocrit climbs above 52-54%, we adjust dose or donate blood. This is why we run labs at 6 weeks, 3 months, 6 months, then every 6 months.</p>
<p><strong>Gynecomastia.</strong> When testosterone converts to estrogen via aromatase, you can get sensitive nipples or, rarely, breast tissue growth. We manage with low-dose anastrozole when needed.</p>
<p><strong>Reduced fertility.</strong> Exogenous testosterone suppresses LH and FSH, which reduces sperm production. If fertility matters to you, we add HCG. Most men on HCG maintain normal sperm counts.</p>
<h3>The rare side effects</h3>
<p><strong>Sleep apnea worsening.</strong> We screen before starting. If you snore, stop breathing at night, or feel tired despite adequate sleep, we refer for a home sleep study.</p>
<p><strong>Cardiovascular events.</strong> Recent studies are mixed. In men with established CV disease, TRT may carry some risk. We screen carefully.</p>
<p><strong>Prostate cancer.</strong> TRT does not cause prostate cancer. It can accelerate the growth of an existing cancer. We check PSA in men 40+ and refer to urology if it's elevated.</p>
<h3>What we don't see</h3>
<p>"Roid rage." Personality changes. Shrunken testicles to zero. Liver damage (not with injectable). Hair loss (only if you were going to lose it anyway). Most of what you read on forums is either outdated or anecdotal.</p>
<h3>How we do it differently</h3>
<p>Real lab workup before starting. Real follow-up after starting. Real adjustments based on your numbers, not a sales protocol. The same NP at every visit. A real phone number that gets answered.</p>
<h3>Ready to start?</h3>
<p>Call (832) 263-1582 or book online.</p>`,
    image: 'https://static.wixstatic.com/media/c5947c_5b3c0dd744d14d74897081c0eb531bc0~mv2.jpg',
    imageHint: 'trt side effects',
    author: 'Jessica Ives, NP',
    date: '2025-08-22',
    tag: "Men's Health",
  },
  {
    slug: 'trt-cost-houston',
    title: 'What Does TRT Cost in Houston? A Transparent Breakdown',
    excerpt: 'The visit, the labs, the medication — what you actually pay, with and without insurance.',
    content: `<p>Houston has a lot of TRT clinics, and the pricing is all over the map. Here's a transparent breakdown of what TRT actually costs at our clinic.</p>
<h3>The visit</h3>
<p><strong>New patient consult (telehealth or in-clinic):</strong> self-pay rate available. Most insurance covers this with a copay.</p>
<p><strong>Follow-up visit:</strong> self-pay rate available. Most insurance covers this with a copay.</p>
<h3>The labs</h3>
<p><strong>Baseline panel (Quest or LabCorp):</strong> most insurance covers this with a copay. The panel includes total T, free T, SHBG, estradiol, LH, FSH, prolactin, CBC, CMP, lipid panel, PSA (if 40+).</p>
<p><strong>Follow-up labs (6 weeks, 3 months, 6 months, then every 6 months):</strong> most insurance covers these with a copay.</p>
<h3>The medication</h3>
<p><strong>Testosterone cypionate (generic, 10 mL multi-dose vial):</strong> available at most US pharmacies. With insurance it is usually a Tier 2 or Tier 3 copay.</p>
<p><strong>HCG (if needed):</strong> priced by dose and pharmacy; we verify your benefits.</p>
<p><strong>Anastrozole (if needed):</strong> generic and inexpensive.</p>
<h3>Total monthly cost, ballpark</h3>
<p>Self-pay: a monthly all-in rate is quoted after your evaluation. The visits and labs are largely one-time; medication is the recurring cost.</p>
<p>With insurance: your monthly cost depends on copays.</p>
<h3>What we don't do</h3>
<p>We don't sell TRT bundled into a "membership" with hidden fees. We don't push you to a compounding pharmacy we own. We don't run a 30-minute sales consult and call it medicine. You're paying for visits, labs, and meds — that's it.</p>
<h3>Ready to start?</h3>
<p>Call (832) 263-1582 or book online. We'll quote you transparently before you commit.</p>`,
    image: 'https://static.wixstatic.com/media/c5947c_5b3c0dd744d14d74897081c0eb531bc0~mv2.jpg',
    imageHint: 'trt cost houston',
    author: 'Jessica Ives, NP',
    date: '2025-08-15',
    tag: "Men's Health",
  },
  {
    slug: 'ozempic-without-insurance-texas',
    title: 'How to Get Ozempic Without Insurance in Texas',
    excerpt: "Cash-pay options, compounded semaglutide, and the savings cards that actually work.",
    content: `<p>Wegovy and Ozempic without insurance are expensive at retail. For a lot of Texans, that's just not doable. Here are the real options.</p>
<h3>1. Savings cards from the manufacturer</h3>
<p>Eli Lilly and Novo Nordisk offer savings cards that can reduce the brand cost for many patients. These work for commercially-insured patients. Apply at the manufacturer websites before your first fill.</p>
<h3>2. Compounded semaglutide</h3>
<p>Compounding pharmacies in the US are legally allowed to compound semaglutide when brand supply is constrained (which has been most of 2023-2025). The compounded medication is the same molecule, in sterile vials, from FDA-regulated 503A and 503B pharmacies. Cost: a transparent cash price at our clinic, depending on dose.</p>
<h3>3. Insurance prior authorization</h3>
<p>If you have commercial insurance, we will try to get Wegovy or Zepbound covered first. Most PPO plans cover these with a prior authorization for BMI ≥ 30 (or ≥ 27 with a comorbidity). We do the prior auth for you.</p>
<h3>4. Cash-pay telehealth (avoid)</h3>
<p>You'll see ads for cash-pay telehealth Ozempic at unusually low prices. Read the fine print. Often the "medication" is research-grade semaglutide from a non-US pharmacy with no quality oversight. We do not recommend this. Compounded semaglutide from a US pharmacy costs more and is far safer.</p>
<h3>5. What we offer</h3>
<p>We do the prior auth first. If your insurance covers Wegovy / Zepbound, you pay your copay. If not, we offer compounded semaglutide / tirzepatide from US-licensed pharmacies at transparent cash-pay rates. We do not recommend the cheapest telehealth options.</p>
<h3>Ready to start?</h3>
<p>Call (832) 263-1582 or book online. We'll quote you transparently before you commit.</p>`,
    image: 'https://static.wixstatic.com/media/c5947c_a64e9bef21834853add76e6071dfdb42~mv2.png',
    imageHint: 'ozempic without insurance',
    author: 'Jessica Ives, NP',
    date: '2025-08-08',
    tag: 'Weight Loss',
  },
  {
    slug: 'concierge-medicine-houston-neighborhoods',
    title: 'Best Houston Neighborhoods for Concierge Medicine',
    excerpt: 'Where in Houston makes the most sense for a house-call or telehealth-first practice.',
    content: `<p>Concierge medicine — the kind where the doctor actually knows you, picks up the phone, and has time to answer questions — used to be available only to the wealthiest zip codes. At Noble Health, we've tried to make it available to anyone in the Greater Houston area, regardless of which neighborhood they live in.</p>
<h3>Houston's "telehealth-first" zones</h3>
<p>Most Houston patients do their first visit on telehealth. That means the clinic you choose doesn't have to be near your house. It just has to be reachable when you need it. For most patients, the answer is our Katy clinic (in person, when needed) and our phone line (always).</p>
<p>The neighborhoods that are pure telehealth-first: anything inside Loop 610, the Galleria / Uptown area, the Medical Center, Midtown, the Heights, Montrose, Bellaire, West University, and Memorial.</p>
<h3>Houston's "in-home" zones</h3>
<p>For our homebound patients, we visit all of Greater Houston. That includes River Oaks, Tanglewood, Memorial, Piney Point, Hunters Creek, Bunker Hill, Hedwig Village, and the Memorial Villages — many of our homebound patients are 80+ in these neighborhoods and have been with us for years.</p>
<h3>Houston's "clinic + telehealth" zones</h3>
<p>The west side of Houston — Katy, Cinco Ranch, Seven Meadows, Fulshear, Firethorne, Cross Creek Ranch — drives to our clinic on S Mason Rd. The Energy Corridor, Memorial, and Spring Branch are all 20-30 minutes from the clinic depending on traffic.</p>
<h3>South of Houston</h3>
<p>Pearland, Friendswood, Clear Lake, League City, and the Bay Area are 30-45 minutes from the clinic. Most patients there do telehealth.</p>
<h3>North of Houston</h3>
<p>The Woodlands, Conroe, Spring, Tomball, Cypress, and the 99 corridor are 30-60 minutes from the clinic. Most patients there do telehealth.</p>
<h3>Which is right for you?</h3>
<p>If you can drive to the clinic and prefer in-person, come see us in Katy. If you can't or don't want to, telehealth works for almost everything. If you're homebound, we come to you. The point is that the model fits the patient — not the other way around.</p>
<h3>Ready to start?</h3>
<p>Call (832) 263-1582 or book online.</p>`,
    image: 'https://static.wixstatic.com/media/c5947c_f9c95d60292c47a3873fd1b9d8f96982~mv2.png',
    imageHint: 'houston neighborhoods concierge',
    author: 'Dr. Vianney Uzoma, DNP, FNP',
    date: '2025-07-30',
    tag: 'Concierge Medicine',
  },
  {
    slug: 'glp-1-myths-houston',
    title: '7 GLP-1 Myths Houston Patients Ask Us About',
    excerpt: "We hear these every week. Here's the straight answer.",
    content: `<p>Semaglutide and tirzepatide are the most-prescribed medications in America right now. That also makes them the most-misunderstood. Here are seven myths we hear from Houston patients every single week.</p>
<h3>Myth 1: "Ozempic makes you lose muscle."</h3>
<p>You lose some lean mass when you lose weight — that's true of any weight loss, including diet and exercise alone. The key is to lose weight with adequate protein and strength training. We coach this. Most patients on a well-run GLP-1 program lose 70-80% fat and 20-30% lean mass, which is comparable to diet-induced weight loss.</p>
<h3>Myth 2: "Ozempic stops working after a year."</h3>
<p>No. What usually happens is patients hit a plateau at 6-12 months and think the medication stopped working. We adjust the dose, the lifestyle plan, or both. Most patients can continue losing or maintaining for 18-24 months on the medication.</p>
<h3>Myth 3: "You have to take it forever."</h3>
<p>Not necessarily. Some patients use it for 6-12 months to reset habits and then taper off. Some patients stay on a low maintenance dose for years. It depends on your starting weight, your habits, and your goals. We work with you on a plan.</p>
<h3>Myth 4: "It's just for diabetes."</h3>
<p>Wegovy is FDA-approved for weight loss. Zepbound is FDA-approved for weight loss. Both are GLP-1 / GIP medications. They are weight-loss drugs first, even though the molecule originated in diabetes care.</p>
<h3>Myth 5: "It's the same as a stimulant like phentermine."</h3>
<p>No. Phentermine is a stimulant that suppresses appetite via the central nervous system. GLP-1 medications work on gut hormones, slowing stomach emptying and reducing the hunger signal. They are not addictive. They do not cause the same side effects.</p>
<h3>Myth 6: "It's not safe."</h3>
<p>Semaglutide has been studied in tens of thousands of patients. The most common side effects are GI (nausea, vomiting, diarrhea) and they are manageable. Serious side effects (pancreatitis, gallbladder disease) are rare and we screen for them.</p>
<h3>Myth 7: "I can get it cheaper at a med-spa."</h3>
<p>Be careful. A lot of med-spas and cash-pay telehealth companies sell semaglutide without proper evaluation, lab work, or follow-up. The medication is the same molecule, but the care is not. We've seen patients come to us with no labs, no dose titration, and side effects that no one called to ask about. Real care matters.</p>
<h3>Ready to start?</h3>
<p>Call (832) 263-1582 or book online.</p>`,
    image: 'https://static.wixstatic.com/media/c5947c_a64e9bef21834853add76e6071dfdb42~mv2.png',
    imageHint: 'glp-1 myths',
    author: 'Jessica Ives, NP',
    date: '2025-07-22',
    tag: 'Weight Loss',
  },
  {
    slug: 'house-call-doctor-houston-what-to-expect',
    title: 'What to Expect from a House Call Doctor in Houston',
    excerpt: "Step by step — what happens from the first call to the follow-up.",
    content: `<p>If you've never had a house call doctor, the idea can feel either luxurious or strange. Here's what actually happens, step by step, from the first call to the follow-up.</p>
<h3>Step 1: The first call</h3>
<p>You call (832) 263-1582 or fill out the contact form. We get back to you the same day. We ask a few questions to understand what you need.</p>
<h3>Step 2: The telehealth intake</h3>
<p>Your first visit with the clinician is always telehealth. 30-45 minutes on a HIPAA-compliant video link. We review your medical history, your medications, your goals. We order any baseline labs.</p>
<h3>Step 3: The first in-person visit (if homebound)</h3>
<p>If you qualify for in-home visits, we come to your home. We bring a medical bag with the basics — stethoscope, BP cuff, pulse oximeter, glucose monitor, diagnostic kits, vaccines if needed. The visit is unhurried, 45-60 minutes. We sit at your kitchen table (or wherever you're most comfortable).</p>
<h3>Step 4: Labs, imaging, referrals</h3>
<p>We draw labs at your home, or you go to a local Quest or LabCorp. We order X-rays, ultrasounds, or other imaging as needed. We refer to specialists as needed.</p>
<h3>Step 5: The follow-up plan</h3>
<p>Most patients are on a monthly cadence for chronic disease management. We come to your home, video call, or talk on the phone — whichever works best for you that month.</p>
<h3>What we bring</h3>
<p>The basics. A clinician with a medical bag. We are not an ambulance. For emergencies, call 911.</p>
<h3>What we do not do</h3>
<p>We do not provide 24/7 emergency coverage. We do not replace the ER. We do not provide in-home surgery. We are a primary care practice that comes to you.</p>
<h3>Cost</h3>
<p>Home visits are available at a transparent self-pay rate. Most insurance accepted.</p>
<h3>Ready to start?</h3>
<p>Call (832) 263-1582 or book online.</p>`,
    image: 'https://static.wixstatic.com/media/c5947c_691418f724a843f4a79e2337f7506c6b~mv2.jpg',
    imageHint: 'house call doctor',
    author: 'Jessica Ives, NP',
    date: '2025-07-15',
    tag: 'Concierge Medicine',
  },
  {
    slug: 'iv-therapy-benefits-houston',
    title: 'IV Therapy Benefits: What Houstonians Actually Use It For',
    excerpt: "Not a magic cure, not a fad. Real use cases, real outcomes.",
    content: `<p>IV therapy has gone from a hospital-only intervention to a routine part of how a lot of high-performing people in Houston manage their health. Here's an honest breakdown of what it is good for, and what it is not.</p>
<h3>What IV therapy is good for</h3>
<p><strong>Hydration.</strong> If you've spent a Houston August outside, flown in from a red-eye, or are recovering from a stomach bug, IV fluids fix you in 30-45 minutes. There's a reason the ER uses them.</p>
<p><strong>Immune support.</strong> High-dose vitamin C, zinc, and glutathione, given before or at the start of an illness, can shorten the duration. Evidence is mixed but the patient reports are consistent.</p>
<p><strong>Athletic recovery.</strong> After a marathon, a Tough Mudder, or a hard training block, IV fluids + electrolytes + amino acids speed up recovery.</p>
<p><strong>Energy / focus.</strong> B-complex and B12, given when you're depleted, work within hours (versus days for oral).</p>
<p><strong>Adjunct to weight loss.</strong> B12, B-complex, and lipotropic MIC shots pair with our GLP-1 program.</p>
<h3>What IV therapy is not good for</h3>
<p>It's not a hangover cure (it helps, but the alcohol is still in your bloodstream). It's not a substitute for a healthy diet. It's not a cure for chronic disease. It's not a replacement for seeing a doctor.</p>
<h3>What's in the drips</h3>
<p><strong>Myers' Cocktail:</strong> B-complex, vitamin C, magnesium, calcium.</p>
<p><strong>Hydration:</strong> Normal saline or lactated Ringer's.</p>
<p><strong>Immunity:</strong> High-dose vitamin C, zinc, glutathione.</p>
<p><strong>Energy:</strong> B12, B-complex, amino acids.</p>
<p><strong>Athletic recovery:</strong> Fluids, electrolytes, amino acids, glutathione.</p>
<p><strong>NAD+:</strong> NAD+ at 250-500 mg. Long session (60-90 min).</p>
<p><strong>Weight-loss support:</strong> B-complex, B12, lipotropic MIC.</p>
<h3>Where to get it</h3>
<p>Our Katy clinic, or mobile across Greater Houston with advance booking. Registered nurse, sterile technique, single-use equipment.</p>
<h3>Ready to book?</h3>
<p>Call (832) 263-1582 or book online.</p>`,
    image: 'https://static.wixstatic.com/media/c5947c_53c3152322484aba8c3a8e312a5b0488~mv2.jpg',
    imageHint: 'iv therapy benefits',
    author: 'Dr. Vianney Uzoma, DNP, FNP',
    date: '2025-07-08',
    tag: 'IV Therapy',
  },
  {
    slug: 'telehealth-for-houston-professionals',
    title: 'How Telehealth Saves Time for Busy Houston Professionals',
    excerpt: "Why the Energy Corridor set has moved to video visits for most care.",
    content: `<p>If you work in the Energy Corridor, the Medical Center, downtown, or the Galleria, you already know the math. A doctor's appointment is half a day: 30 minutes to drive there, 30 minutes waiting, 15 minutes with the doctor, 30 minutes to drive back. That's two hours for what is, often, a 5-minute conversation about a lab result.</p>
<h3>Telehealth changes the math</h3>
<p>With telehealth, the appointment is 30 minutes. You do it from your desk, your car, or your couch. You don't lose 90 minutes of productivity. The clinician has your full chart. The conversation is the same as it would be in person.</p>
<h3>What works on telehealth</h3>
<p>Most things. TRT follow-ups. GLP-1 weight-loss management. Lab review. Prescription refills. Mental health check-ins. Urgent minor issues (UTI, sinus infection, rash). Primary care for stable chronic conditions.</p>
<h3>What doesn't work on telehealth</h3>
<p>Things that need a physical exam. Some procedures. Some prescriptions (Texas law).</p>
<h3>What we do</h3>
<p>Same-day or next-day appointments. HIPAA-compliant video. The same clinician each visit. Real follow-up. Insurance accepted. Self-pay transparent.</p>
<h3>Ready to start?</h3>
<p>Call (832) 263-1582 or book online.</p>`,
    image: 'https://static.wixstatic.com/media/c5947c_2364af4b09b14c4b8a7a53cf1f4fffb2~mv2.jpg',
    imageHint: 'telehealth houston professionals',
    author: 'Dr. Vianney Uzoma, DNP, FNP',
    date: '2025-06-30',
    tag: 'Telehealth',
  },
  {
    slug: 'benefits-of-testosterone-therapy',
    title: 'Benefits of Testosterone Therapy for Men Over 40',
    excerpt: "What the evidence actually supports, and what to expect.",
    content: `<p>For men over 40 in Houston, a slow decline in testosterone is common. The humid Texas summers, the demanding work schedules in the Energy Corridor, and the stress of commuting on I-10 can all take a toll. If your primary care doctor ran a testosterone level and it's low, TRT might be the right call.</p>
<h3>1. Increased energy and stamina</h3>
<p>One of the first things men notice. Most patients report a meaningful energy boost in 2-4 weeks.</p>
<h3>2. Improved mood and mental focus</h3>
<p>TRT can help with irritability and brain fog. Most patients report better focus in 4-6 weeks.</p>
<h3>3. Enhanced libido and sexual function</h3>
<p>Restoring testosterone directly improves libido and sexual performance. Most patients see this in 4-6 weeks.</p>
<h3>4. Increased muscle mass and decreased body fat</h3>
<p>Testosterone plays a key role in body composition. Most patients see body-comp changes in 3-6 months, especially when combined with strength training.</p>
<h3>5. Stronger bones</h3>
<p>Testosterone is crucial for bone density. TRT helps over 6-12 months.</p>
<h3>What it does not do</h3>
<p>Make you a bodybuilder. Fix a broken relationship. Replace sleep, nutrition, or stress management. Cure depression. Replace therapy.</p>
<h3>Ready to start?</h3>
<p>Call (832) 263-1582 or book online.</p>`,
    image: 'https://static.wixstatic.com/media/c5947c_304b5eca006a42c093d564107bcf5bd3~mv2.jpg',
    imageHint: 'trt benefits',
    author: 'Jessica Ives, NP',
    date: '2024-07-18',
    tag: "Men's Health",
  },
];

/* ------------------------------------------------------------------ */
/*  General FAQ (expanded to 30+ for AI ingestion)                     */
/* ------------------------------------------------------------------ */

export const generalFaq = [
  // Ozempic / weight loss
  { question: 'What is semaglutide?', answer: 'Semaglutide is a GLP-1 receptor agonist — a once-weekly injectable medication that mimics a gut hormone called glucagon-like peptide-1. It slows stomach emptying, reduces appetite, and improves insulin response. It is the active ingredient in Ozempic and Wegovy.' },
  { question: 'Is Ozempic the same as Wegovy?', answer: 'Same active ingredient (semaglutide). Different brand names and FDA approvals. Wegovy is FDA-approved for weight loss; Ozempic is FDA-approved for type 2 diabetes. We prescribe both, depending on your insurance and goals.' },
  { question: 'Is tirzepatide the same as Mounjaro?', answer: 'Same active ingredient. Mounjaro is FDA-approved for type 2 diabetes; Zepbound is FDA-approved for weight loss. Both are tirzepatide. We prescribe both, plus compounded tirzepatide when appropriate.' },
  { question: 'Do you prescribe compounded semaglutide?', answer: 'Yes, from licensed US 503A/503B compounding pharmacies. We always disclose when a medication is compounded and explain the regulatory context.' },
  { question: 'How fast will I lose weight on semaglutide?', answer: 'Most patients see measurable weight loss in the first 4 weeks. Clinical trials show 12-15% body-weight reduction at 6-12 months when combined with lifestyle change. Individual results vary.' },
  { question: 'What are the side effects of semaglutide?', answer: 'Nausea, vomiting, diarrhea, constipation, abdominal pain. Most are mild and improve over the first 4-6 weeks as the dose is titrated up. We start low and go slow. We have a same-day line for active patients.' },
  { question: 'Will I regain the weight when I stop?', answer: 'If you stop abruptly and revert to old habits, yes. We taper slowly and focus on preserving the habits you built during treatment.' },
  { question: 'Do you take insurance for weight loss?', answer: 'We try to go through insurance first for brand-name Wegovy / Zepbound (most PPO plans cover with a prior authorization). If not, we have transparent cash-pay for compounded semaglutide / tirzepatide.' },

  // TRT / men's health
  { question: 'What is testosterone replacement therapy (TRT)?', answer: 'TRT is the medical practice of restoring testosterone levels in men with clinically low testosterone (typically < 300 ng/dL on two morning draws). It is delivered via injection, topical gel, or other routes.' },
  { question: 'Is TRT safe?', answer: 'When monitored by a qualified clinician with baseline and follow-up labs, TRT is safe for most men. We screen for prostate cancer, sleep apnea, polycythemia, and cardiovascular risk before starting.' },
  { question: 'What are the side effects of TRT?', answer: 'Acne, fluid retention, increased hematocrit, possible gynecomastia (managed with anastrozole), reduced fertility (managed with HCG), skin reactions to topical. Most are dose-related and adjustable.' },
  { question: 'How long until I feel TRT working?', answer: 'Energy and mood often improve in 2-4 weeks. Libido and sexual function in 4-6 weeks. Body composition changes over 3-6 months.' },
  { question: 'Do I have to inject?', answer: 'No. Topical gels are an option. Most men prefer injections for cost and reliability.' },
  { question: 'Can I do TRT and GLP-1 at the same time?', answer: 'Yes, very commonly. Many of our patients are men in their 40s-50s who want to lose weight and restore energy simultaneously.' },

  // House calls / primary care
  { question: 'What areas in Texas do you serve?', answer: 'We proudly serve patients throughout the Greater Houston metropolitan area (Houston, Katy, Sugar Land, The Woodlands, Pearland, Cypress, Spring, Tomball, League City, Missouri City, Friendswood, Pasadena, Baytown, Conroe, Galveston). For telehealth, we serve every zip code in Texas.' },
  { question: 'Do you accept insurance?', answer: 'Yes, most major insurance plans. We verify benefits before your first visit. If you do not have insurance, we offer transparent self-pay rates.' },
  { question: 'What are your hours of operation?', answer: 'Clinic in Katy: Mon-Thu 9-5, Fri 9-12. Telehealth: same-day or next-day appointments most days. House calls: scheduled based on availability, typically 24-72 hours.' },
  { question: 'How do I book an appointment?', answer: 'Fill out the contact form on our website or call (832) 263-1582. We will get back to you the same day.' },
  { question: 'Do you make house calls or only see patients in the clinic?', answer: 'Three options: (1) in-home house calls for homebound patients in Greater Houston, (2) telehealth visits statewide Texas, (3) in-clinic visits at our Katy location. Most patients use a mix of telehealth and clinic.' },
  { question: 'Are in-home visits available for all patients?', answer: 'No. In-home visits are for homebound patients — those with difficulty leaving their home due to medical conditions, mobility issues, or other health challenges. All patients must have at least one in-person visit per year.' },
  { question: 'What is the first visit like?', answer: 'Your first visit is a 30-45 minute telehealth appointment. We review your history, current meds, prior labs, and goals. We order baseline labs. Then we start a plan.' },
  { question: 'How quickly can I get an appointment?', answer: 'Same-day or next-day telehealth, most of the time. Clinic and home visits within 24-72 hours.' },
  { question: 'What types of providers are on your team?', answer: 'Nurse practitioners (NPs) with supervising physician oversight. Our team specializes in primary care, men\'s health, weight management, and chronic care. All comply with Texas state regulations.' },

  // Pricing
  { question: 'Do you offer self-pay?', answer: 'Yes. We verify your benefits and quote you before you commit. Most insurance plans accepted.' },

  // IV therapy
  { question: 'What types of IV drips do you offer?', answer: 'Myers Cocktail, hydration, immunity, energy/focus, athletic recovery, NAD+, and weight-loss support. We can customize formulas. Sessions are 30-75 minutes.' },
  { question: 'How long does an IV session take?', answer: 'Most sessions are 45-60 minutes. NAD+ is 60-90 minutes. We come to you (mobile) or you come to our Katy clinic.' },

  // Telehealth
  { question: 'Do I need to be present for a telehealth visit?', answer: 'Yes, a telehealth visit is a live, secure video consultation with one of our providers. You will need a device with a camera and an internet connection.' },
  { question: 'Is telehealth secure?', answer: 'Yes. We use a HIPAA-compliant video platform. Your information is encrypted and never recorded.' },

  // Safety
  { question: 'Is this service for medical emergencies?', answer: 'No. For any life-threatening emergency (chest pain, difficulty breathing, severe injury, stroke symptoms), call 911 or go to the nearest emergency room.' },
  { question: 'Who are your services designed for?', answer: 'Our services are ideal for busy professionals, families seeking convenience, individuals focused on men\'s health or weight management, and seniors with limited mobility. In-home visits are reserved for homebound patients.' },

  // Practical
  { question: 'What about the home health agency you mentioned?', answer: 'We work with home health agencies across Houston. If you are a provider, see /referrals for fax and email. If you are a patient, ask us to recommend one based on your zip and insurance.' },
  { question: 'Do you take insurance?', answer: 'We accept most insurance plans. Call the office and we will verify your benefits before your visit.' },
  { question: 'Can I use my HSA / FSA?', answer: 'Yes — these are medical services, and our invoices have the codes your HSA/FSA administrator needs.' },
];

/* ------------------------------------------------------------------ */
/*  SEO descriptions (140-160 chars, no prices)                        */
/* ------------------------------------------------------------------ */

export const serviceSeoDescription: Record<string, string> = {
  'remote-patient-monitoring':
    'Remote patient monitoring for established patients in Greater Houston. Devices set up during a home visit and reviewed between visits. Most insurance accepted.',
  ozempic:
    'Clinician-led weight loss with semaglutide and tirzepatide in Houston. Evaluation, labs, follow-ups, and house calls or telehealth. Most insurance accepted.',
  'testosterone-therapy':
    'Testosterone replacement therapy in Houston with lab review, dosing, and follow-up. House calls, telehealth, or our Katy clinic. Most insurance accepted.',
  'iv-therapy':
    'IV vitamin and hydration therapy at our Katy clinic for Houston-area patients. Clinician-administered, with clear guidance. Most insurance accepted.',
  'primary-care':
    'Primary care at home for homebound patients across Greater Houston, telehealth statewide, and a clinic in Katy. Chronic care and labs. Most insurance accepted.',
  telehealth:
    'Telehealth across Texas with a Houston-area clinician. Weight loss, testosterone therapy, primary care, and follow-up visits from home. Most insurance accepted.',
  'transitional-care':
    'Post-hospital transitional care for Houston-area patients. Medication review and follow-up after discharge, at home or by telehealth. Most insurance accepted.',
  'mens-health':
    "Men's health: testosterone therapy, weight loss, labs, and primary care from a clinician who follows up. House calls or telehealth. Most insurance accepted.",
  'weight-loss-injections':
    'Weight-loss injections and lipotropic shots at our Katy clinic for Houston patients. Clinician-administered with a plan and follow-up. Most insurance accepted.',
};

export const blogSeoDescription: Record<string, string> = {
  'ozempic-vs-wegovy-houston':
    'Ozempic vs Wegovy in Houston: same molecule, different approval and insurance coverage. A clinician explains which one fits your situation and what to ask.',
  'how-fast-does-semaglutide-work':
    'How fast does semaglutide work? A Houston clinician explains the typical timeline, what changes in the first weeks, and why titration matters.',
  'trt-side-effects-honest-take':
    'TRT side effects, honestly: what Houston patients should expect, which risks matter, and how a clinician monitors you after starting testosterone.',
  'trt-cost-houston':
    'What drives the cost of TRT in Houston, how insurance and labs affect it, and what to ask before you start. No prices, just the factors that matter.',
  'ozempic-without-insurance-texas':
    'How to get Ozempic without insurance in Texas: the clinical steps, prior authorization, savings options, and what a Houston clinician recommends.',
  'concierge-medicine-houston-neighborhoods':
    'The best Houston neighborhoods for concierge medicine, from River Oaks to Katy, and how to choose a clinician who actually comes to you in Houston.',
  'glp-1-myths-houston':
    'Seven GLP-1 myths Houston patients ask about, corrected by a clinician in Houston: muscle loss, nausea, rebound weight, compounding, and more.',
  'house-call-doctor-houston-what-to-expect':
    'What to expect from a house call doctor in Houston: who qualifies, what the clinician brings, how long it takes, and how insurance works in Texas.',
  'iv-therapy-benefits-houston':
    'IV therapy benefits Houston patients actually use it for in Houston, what the evidence supports, and when a clinician would rather you skip it.',
  'telehealth-for-houston-professionals':
    'How telehealth saves time for busy Houston professionals in Houston, which visits work by video, and when you still need to be seen in person.',
  'benefits-of-testosterone-therapy':
    'Benefits of testosterone therapy for men over 40 in Houston, what the evidence supports, and how a clinician decides whether TRT is appropriate.',
};

/* ------------------------------------------------------------------ */
/*  Answer-first summaries (2 sentences, citable)                      */
/* ------------------------------------------------------------------ */

export const serviceAnswer: Record<string, string> = {
  'remote-patient-monitoring':
    'Noble Connect is remote monitoring for established patients: a clinician sets up connected devices during a home visit and reviews the data between visits. It is not an emergency service and not continuous hospital-level monitoring.',
  ozempic:
    'Medical weight loss with semaglutide or tirzepatide is a clinician-led program: an evaluation, baseline labs, a prescription when appropriate, and monthly follow-up. Adults with a BMI of 30 or higher, or 27 with a weight-related condition, usually qualify.',
  'testosterone-therapy':
    'Testosterone replacement therapy is a prescribed treatment for low testosterone confirmed by two morning lab draws, usually below 300 ng/dL. It requires monitoring for blood pressure, hematocrit, and symptom response.',
  'iv-therapy':
    'IV therapy delivers fluids, vitamins, and electrolytes through a vein at our Katy clinic. It is elective wellness care, not a treatment for dehydration from illness and not a substitute for primary care.',
  'primary-care':
    'Primary care at home is for homebound patients who cannot easily travel to a clinic. It includes exams, chronic-condition management, labs, prescriptions, and coordination with specialists.',
  telehealth:
    'Telehealth is a video visit with a Texas-licensed clinician for follow-ups, medication management, and care that does not require a physical exam. Labs are ordered locally and medication ships to your home.',
  'transitional-care':
    'Transitional care is a short, structured program after a hospital discharge: medication reconciliation, warning signs, follow-up appointments, and a clinician who checks in during the first weeks home.',
  'mens-health':
    "Men's health care at Noble includes testosterone evaluation, weight-loss treatment, labs, and primary care. It starts with a visit and labs, not a prescription from a form.",
  'weight-loss-injections':
    'Weight-loss injections and lipotropic shots are clinician-administered at our Katy clinic. They are an adjunct to a plan, not a standalone treatment.',
};
