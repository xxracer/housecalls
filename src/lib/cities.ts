/**
 * City data for the programmatic /service-areas/{city}/{service} pages.
 *
 * Each city has unique Houston-area copy: where it sits, what school
 * district / major roads / landmarks define it, and a paragraph that a
 * real patient might write if you asked them "what's it like getting
 * care in your city?". This is what makes the 168 generated pages
 * genuinely unique content for AI ingestion and local SEO, not just
 * a city name swap.
 *
 * To add a city: add an entry below. To remove one: delete the entry.
 * The dynamic route generates pages for every (city, service) pair
 * automatically.
 */

export type City = {
  slug: string;
  name: string;
  region?: 'Harris' | 'Fort Bend' | 'Montgomery' | 'Brazoria' | 'Galveston' | 'Chambers';
  countyLine: string; // "Fort Bend County, west of Houston"
  shortHook: string; // 1-line fact for the H1 subheading
  paragraphs: string[]; // 2-3 paragraphs of city-specific copy
  nearby: string[]; // nearby neighborhoods / cities the patients come from
  serviceModes: {
    inHome: 'homebound' | 'no' | 'yes';
    clinic: 'yes' | 'no';
    telehealth: 'yes' | 'no';
  };
  metaDescription: (serviceName: string) => string;
  /** Local landmarks / roads / districts to weave into the body copy. */
  localColor: string[];
};


/** 140-160 char meta description shared by every city and city x service page. */
const cityDescription = (s: string, city: string) =>
  `${s} in ${city}, TX — house calls, telehealth, and our Katy clinic. Weight loss, testosterone, and primary care. Most insurance accepted.`;

export const cities: City[] = [
  {
    slug: 'houston',
    name: 'Houston',
    region: 'Harris',
    countyLine: 'Harris County, the heart of the metro',
    shortHook: "From the Heights to the Medical Center, we cover all of Houston.",
    paragraphs: [
      "Houston is the biggest city in Texas and one of the most spread-out in the country — which is exactly why we started a house-call clinic here. If you live in the Heights, work in the Energy Corridor, and your kid's pediatrician is in the Medical Center, finding time to drive across town for a doctor's visit is half the battle.",
      "Our Houston patients typically start with a 30-minute telehealth visit. We order baseline labs at a Quest or LabCorp near your home or office, review them within a week, and start your program. For housebound patients, we send a clinician to your home in any Harris County neighborhood — River Oaks, Memorial, Montrose, Bellaire, West University, the Galleria area, Midtown, the Medical Center, Energy Corridor, Clear Lake, and everywhere in between.",
      "Houston is also where the worst of summer heat and the busiest of work schedules collide. We see a lot of patients who spent the spring putting off their health and decide in May they're ready to do something. That's a great time to start semaglutide or tirzepatide with a clinician who can adjust the dose as you go.",
    ],
    nearby: ['Memorial', 'River Oaks', 'The Heights', 'Montrose', 'Midtown', 'Galleria', 'Medical Center', 'Bellaire', 'West University', 'Energy Corridor', 'Clear Lake', 'Katy', 'Sugar Land'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityDescription(s, 'Houston'),
    localColor: ['I-10', 'I-45', 'I-69 / US-59', '290', 'the Grand Parkway (99)', 'Westheimer', 'Energy Corridor', 'Texas Medical Center', 'Memorial Park', 'Galleria'],
  },
  {
    slug: 'katy',
    name: 'Katy',
    region: 'Harris',
    countyLine: 'West Harris County, where the prairie meets the burbs',
    shortHook: "Our home base — clinic on S Mason Rd, in-home visits across Cinco Ranch and beyond.",
    paragraphs: [
      "Katy is home for us. Our clinic sits at 1618 S Mason Rd, right in the Mason Creek shopping center, two minutes off I-10 at the FM 1463 exit. Patients from Cinco Ranch, Seven Meadows, Firethorne, Cross Creek Ranch, Grayson Lakes, Kelliwood, Nottingham Country, and the older parts of Katy (right off I-10 and Pin Oak) all come through that clinic.",
      "We see a lot of Katy families. The school district pulls in a lot of professional parents who want concierge care but don't want to drive 30 minutes into Houston for it. The clinic works perfectly for that — in and out in 30 minutes, free parking, no waiting room.",
      "Katy patients also have the most in-home visits scheduled, simply because a lot of the neighborhoods are planned communities with retired parents nearby. If you have a parent in Cinco Ranch, Seven Meadows, or one of the 55+ communities, ask us about our homebound house-call program.",
    ],
    nearby: ['Cinco Ranch', 'Seven Meadows', 'Firethorne', 'Cross Creek Ranch', 'Kelliwood', 'Nottingham Country', 'Pine Mill Ranch', 'Elyson', 'Cane Island'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityDescription(s, 'Katy'),
    localColor: ['I-10', 'FM 1463', 'S Mason Rd', 'Cinco Ranch Blvd', 'Bayou Creek', 'Katy Mills', 'LaCenterra', 'Mason Creek', 'H-E-B on Pin Oak'],
  },
  {
    slug: 'sugar-land',
    name: 'Sugar Land',
    region: 'Fort Bend',
    countyLine: 'Fort Bend County, southwest of Houston',
    shortHook: "Concierge care for Sugar Land's professionals, families, and retirees.",
    paragraphs: [
      "Sugar Land is one of the fastest-growing, highest-earning suburbs in the country, and our patient mix there reflects that — lots of 30- and 40-something professionals from the energy sector, healthcare, and tech, plus a big retiree population in Telfair, Riverstone, and Sweetwater.",
      "Most Sugar Land patients start with telehealth, then we order labs at a Quest or LabCorp near the Sugar Land Town Square or the Highway 6 corridor. For TRT and weight-loss patients, we can do everything via telehealth and ship medications directly to your home.",
      "For house calls, we serve all of Sugar Land including Telfair, Riverstone, Sweetwater, First Colony, New Territory, Greatwood, and Sienna. The Fort Bend County roads are a little easier than Harris County for our clinicians to navigate during peak hours, which means shorter wait times for homebound patients.",
    ],
    nearby: ['Telfair', 'Riverstone', 'Sweetwater', 'First Colony', 'New Territory', 'Greatwood', 'Sienna', 'Missouri City', 'Stafford'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityDescription(s, 'Sugar Land'),
    localColor: ['US-90A', 'Highway 6', '59 South', 'Sugar Land Town Square', 'Smart Financial Centre', 'First Colony Mall', 'Telfair Blvd', 'University Boulevard'],
  },
  {
    slug: 'the-woodlands',
    name: 'The Woodlands',
    region: 'Montgomery',
    countyLine: 'Montgomery County, north of Houston on I-45',
    shortHook: "Concierge medicine for The Woodlands — from Cochran's Crossing to Creekside.",
    paragraphs: [
      "The Woodlands is a master-planned community, and the patients we see there tend to be exactly the kind of people the Woodlands attracts — busy professionals, executives at the Woodlands waterway companies and ExxonMobil, retired couples in Panther Creek and Carlton Woods, and a lot of young families in Alden Bridge and Creekside.",
      "The drive from The Woodlands to our Katy clinic is 45 minutes to an hour, depending on I-45 traffic, so most Woodlands patients stay on telehealth. We order labs at a local Quest in the Woodlands or Conroe, and ship medications to your home.",
      "For house-bound patients, we serve all of The Woodlands, including Cochran's Crossing, Panther Creek, Indian Springs, Alden Bridge, Sterling Ridge, Carlton Woods, and Creekside Park. We also cover Conroe, Shenandoah, Oak Ridge North, and the rest of Montgomery County.",
    ],
    nearby: ['Cochran\'s Crossing', 'Panther Creek', 'Indian Springs', 'Alden Bridge', 'Sterling Ridge', 'Creekside Park', 'Carlton Woods', 'Conroe', 'Shenandoah'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityDescription(s, 'The Woodlands'),
    localColor: ['I-45', 'Woodlands Parkway', 'Research Forest', 'Cochran\'s Crossing', 'Lake Woodlands', 'Market Street', 'The Waterway', 'Tamina'],
  },
  {
    slug: 'pearland',
    name: 'Pearland',
    region: 'Brazoria',
    countyLine: 'Brazoria County, south of Houston',
    shortHook: "Pearland's telehealth-friendly clinic alternative.",
    paragraphs: [
      "Pearland is one of the fastest-growing cities in Texas. A lot of our Pearland patients are Houston commuters who work in the Medical Center or downtown and don't want to take a half day off for a doctor visit — telehealth works perfectly for that.",
      "We serve Pearland via telehealth, and for homebound patients we can do in-home visits in the Pearland area including Shadow Creek Ranch, Silverlake, Southdown, Sunrise Lakes, and the older parts of town off Broadway.",
      "Our clinic in Katy is about 30-40 minutes from Pearland depending on 288 traffic, so a lot of our Pearland patients do telehealth for the first visit and only come to the clinic if an in-person procedure is needed.",
    ],
    nearby: ['Shadow Creek Ranch', 'Silverlake', 'Southdown', 'Sunrise Lakes', 'Friendswood', 'Alvin', 'Manvel'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityDescription(s, 'Pearland'),
    localColor: ['Hwy 288', 'Broadway', 'Shadow Creek Parkway', 'Pearland Town Center', 'Hwy 35'],
  },
  {
    slug: 'cypress',
    name: 'Cypress',
    region: 'Harris',
    countyLine: 'Northwest Harris County, off US-290',
    shortHook: "Cypress to Houston in 25 minutes, but who wants to drive? Stay on telehealth.",
    paragraphs: [
      "Cypress has exploded in the last 15 years. The 290 corridor from Jersey Village out to Fairfield, Blackhorse Ranch, Towne Lake, Bridgeland, and Copperfield is full of young families and dual-income households. Most of our Cypress patients do telehealth for the convenience.",
      "We order labs at the Quest on 290 or the LabCorp in Cypress, and most patients get their results back in 2-3 days. We ship your medication (semaglutide, tirzepatide, testosterone) directly to your Cypress home.",
      "House calls in Cypress are available for homebound patients in Fairfield, Blackhorse Ranch, Towne Lake, Bridgeland, Copperfield, and Coles Crossing.",
    ],
    nearby: ['Fairfield', 'Blackhorse Ranch', 'Towne Lake', 'Bridgeland', 'Copperfield', 'Coles Crossing', 'Jersey Village', 'Cypress Fairbanks'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityDescription(s, 'Cypress'),
    localColor: ['US-290', 'Hwy 6', 'Fairfield Place', 'Towne Lake Blvd', 'Bridgeland Creek', 'Cypress Creek', 'Blackhorse Golf Club'],
  },
  {
    slug: 'spring',
    name: 'Spring',
    region: 'Harris',
    countyLine: 'North Harris County, between I-45 and I-69',
    shortHook: "Spring patients do everything via telehealth. It's the easiest way.",
    paragraphs: [
      "Spring is a long, narrow community that runs from I-45 east to I-69 / US-59, with the Grand Parkway cutting right through it. Whether you're in Spring Hills, Gleannloch Farms, Champion Forest, or Augusta Pines, our telehealth program works the same way — video visit, lab order, prescription, monthly follow-up.",
      "For house-bound patients, we cover all of Spring plus the surrounding Champions / Klein area. We also serve the 77373, 77379, 77388, 77389, 77386, and 77380 zip codes via telehealth.",
    ],
    nearby: ['Spring Hills', 'Gleannloch Farms', 'Champion Forest', 'Augusta Pines', 'Klein', 'Champions', 'The Woodlands'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityDescription(s, 'Spring'),
    localColor: ['I-45', 'I-69 / US-59', 'Grand Parkway (99)', 'Spring Stuebner', 'Kuykendahl', 'Gleannloch', 'Champion Forest Dr'],
  },
  {
    slug: 'tomball',
    name: 'Tomball',
    region: 'Harris',
    countyLine: 'Northwest Harris County, the Old Town side of 249',
    shortHook: "Tomball's house-call option — old-town hospitality meets modern medicine.",
    paragraphs: [
      "Tomball has held onto its small-town identity even as the suburbs have spread up 249. We see a mix of long-time Tomball families and new arrivals to the master-planned communities off 99 — Wildwood at NorthPointe, Lakes at Creekside, and Raburn Reserve.",
      "Telehealth works great for most Tomball patients. House calls are available for homebound patients in the 249, 2920, 2978, and 99 corridors, including the Vintage Park area (technically still Tomball ISD).",
    
      "Tomball has kept its small-town identity even as the suburbs spread up 249. We see long-time Tomball families and new arrivals in Wildwood at NorthPointe, Lakes at Creekside, Raburn Reserve, and the Vintage Park area. Telehealth covers most first visits, with labs along TX-249 or FM 2920. For homebound patients, we cover the 249, 2920, 2978, and 99 corridors, and our Katy clinic is about 30 to 40 minutes south depending on traffic.",],
    nearby: ['Wildwood at NorthPointe', 'Lakes at Creekside', 'Raburn Reserve', 'Vintage Park', 'The Woodlands'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityDescription(s, 'Tomball'),
    localColor: ['TX-249', 'FM 2920', 'Hufsmith-Kohrville', 'Main St Tomball', 'Tomball Depot'],
  },
  {
    slug: 'league-city',
    name: 'League City',
    region: 'Galveston',
    countyLine: 'Galveston County, between Houston and Galveston',
    shortHook: "League City to Houston, no thanks — do it on telehealth.",
    paragraphs: [
      "League City is the biggest city in Galveston County and a popular spot for Houston commuters working in the Medical Center or downtown via I-45 south. The commute is already long enough — adding a doctor's visit on top is brutal.",
      "Our telehealth program was built for people exactly like League City residents. We do everything over video, labs at the local Quest in League City or on 646, and we ship your medication to your door.",
      "House calls are available for homebound patients in League City, Friendswood, Clear Lake, Kemah, Seabrook, Dickinson, and the rest of the Bay Area.",
    ],
    nearby: ['Clear Lake', 'Friendswood', 'Kemah', 'Seabrook', 'Dickinson', 'Webster', 'Nassau Bay', 'El Lago'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityDescription(s, 'League City'),
    localColor: ['I-45 South', 'FM 646', 'FM 518', 'League City Parkway', 'Hwy 96', 'Clear Lake', 'NASA Parkway'],
  },
  {
    slug: 'missouri-city',
    name: 'Missouri City',
    region: 'Fort Bend',
    countyLine: 'Fort Bend County, just southwest of Houston',
    shortHook: "Missouri City — Fort Bend's most diverse community, and we serve all of it.",
    paragraphs: [
      "Missouri City is one of the most ethnically diverse cities in the country, and our patient mix there reflects that. We see patients in Sienna, Riverstone, Lake Olympia, Quail Valley, and the older parts of town off Highway 6.",
      "For most Missouri City patients, telehealth is the easiest option. We order labs at the Quest on Highway 6 or the LabCorp on Murphy Road, and ship your medications directly to your home.",
      "For homebound patients, we cover all of Missouri City, plus Stafford, Sugar Land, and the rest of Fort Bend County.",
    ],
    nearby: ['Sienna', 'Riverstone', 'Lake Olympia', 'Quail Valley', 'Stafford', 'Sugar Land', 'Fresno'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityDescription(s, 'Missouri City'),
    localColor: ['Highway 6', 'Murphy Road', 'FM 1092', 'Lake Olympia Pkwy', 'Sienna Parkway', 'Trammel Fresno Rd'],
  },
  {
    slug: 'friendswood',
    name: 'Friendswood',
    region: 'Galveston',
    countyLine: 'Galveston / Harris County line, south of Houston',
    shortHook: "Friendswood — small town, big concierge.",
    paragraphs: [
      "Friendswood sits right on the Harris / Galveston county line, and our patients there love the small-town feel. We see families who have been here for generations and newcomers who moved down for the schools.",
      "Telehealth works great for most Friendswood patients. House calls are available for homebound patients in Friendswood, Pearland, Clear Lake, and League City.",
    
      "Friendswood sits on the Harris and Galveston county line, and the patients we see there are a mix of families who have been in town for generations and newcomers who moved for the schools. Telehealth works well for most visits, with labs at a Quest or LabCorp along FM 518. For homebound patients, we cover Friendswood, Pearland, Clear Lake, and League City. Our Katy clinic is about 40 minutes away, so most Friendswood patients use video visits unless an in-person exam is needed.",],
    nearby: ['Pearland', 'Clear Lake', 'League City', 'Webster', 'Alvin'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityDescription(s, 'Friendswood'),
    localColor: ['FM 518', 'FM 2351', 'Blackhawk Blvd', 'Friendswood Drive'],
  },
  {
    slug: 'pasadena',
    name: 'Pasadena',
    region: 'Harris',
    countyLine: 'Southeast Harris County',
    shortHook: "Pasadena's industrial backbone deserves real primary care.",
    paragraphs: [
      "Pasadena is the home of the petrochemical industry along the Ship Channel, and our patients there are a mix of refinery workers, teachers, nurses, and families who've been in Pasadena for generations.",
      "For most Pasadena patients, telehealth is the right starting point. We order labs at a local Quest or LabCorp (there are several on Spencer Hwy and Fairmont Pkwy), and ship your medications directly to your home.",
      "House calls are available for homebound patients in Pasadena, Deer Park, La Porte, Seabrook, and the rest of southeast Harris County.",
    ],
    nearby: ['Deer Park', 'La Porte', 'Seabrook', 'Clear Lake', 'Webster', 'Baytown'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityDescription(s, 'Pasadena'),
    localColor: ['Spencer Hwy', 'Fairmont Pkwy', 'Pasadena Blvd', 'Ship Channel', 'Red Bluff', 'Vista Rd'],
  },
  {
    slug: 'humble',
    name: 'Humble',
    region: 'Harris',
    countyLine: 'Northeast Harris County, near IAH airport',
    shortHook: "Humble, Atascocita, Kingwood — we come to you.",
    paragraphs: [
      "Humble sits just south of George Bush Intercontinental Airport, and the surrounding master-planned communities — Atascocita, Kingwood, Fall Creek, Eagle Springs, Summerwood — are some of the fastest-growing in Texas.",
      "For most Humble-area patients, telehealth is the easiest fit. House calls are available for homebound patients in Humble, Atascocita, Kingwood, Fall Creek, Eagle Springs, and Summerwood.",
    
      "Humble sits just south of IAH, and the surrounding communities, Atascocita, Kingwood, Fall Creek, Eagle Springs, and Summerwood, are some of the fastest-growing in Texas. The airport traffic on FM 1960 and Will Clayton is a real reason to skip the drive. Most Humble-area patients start with telehealth, order labs at a nearby Quest or LabCorp, and have medication shipped home. For homebound patients, we cover Humble, Atascocita, Kingwood, Fall Creek, Eagle Springs, and Summerwood.",],
    nearby: ['Atascocita', 'Kingwood', 'Fall Creek', 'Eagle Springs', 'Summerwood', 'Porter', 'New Caney'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityDescription(s, 'Humble'),
    localColor: ['US-59 / I-69', 'Will Clayton Pkwy', 'Atascocita Rd', 'FM 1960', 'Townsen Blvd', 'Kingwood Drive'],
  },
  {
    slug: 'stafford',
    name: 'Stafford',
    region: 'Fort Bend',
    countyLine: 'Fort Bend County, inside the Beltway',
    shortHook: "Stafford — small city, big concierge coverage.",
    paragraphs: [
      "Stafford is one of the smallest cities in Texas by area but has a big industrial and office base. Patients in Stafford, Missouri City, and Sugar Land all converge on our telehealth and in-home programs.",
    
      "Stafford is small enough that most patients can reach a lab on US-90A or Murphy Road in under ten minutes, which makes the telehealth-first model work well here. We see a lot of office workers from the Stafford tech and industrial corridor who want a visit during a lunch break, plus adult children coordinating care for a parent in Missouri City or Sugar Land. For homebound patients, a clinician can come to the house; for everyone else, the Katy clinic is about 20 minutes up the Grand Parkway.",],
    nearby: ['Missouri City', 'Sugar Land', 'Sharpstown', 'Fondren SW'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityDescription(s, 'Stafford'),
    localColor: ['US-90A', 'Kirkwood Dr', 'Murphy Rd', 'Stafford Rd'],
  },
  {
    slug: 'conroe',
    name: 'Conroe',
    region: 'Montgomery',
    countyLine: 'Montgomery County, north of The Woodlands',
    shortHook: "Conroe and Lake Conroe — telehealth-first concierge.",
    paragraphs: [
      "Conroe has grown into one of the most popular exurbs in Texas, with the lake, the upcoming I-45 expansion, and a strong school district driving population growth. Most of our Conroe patients do telehealth for convenience.",
      "We order labs at the Quest in Conroe (off 105) or the LabCorp at I-45, and ship your medication to your door. For housebound patients, we cover all of Conroe, The Woodlands, Shenandoah, and the rest of Montgomery County.",
    ],
    nearby: ['The Woodlands', 'Shenandoah', 'Oak Ridge North', 'Panorama Village', 'Willis', 'Lake Conroe'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityDescription(s, 'Conroe'),
    localColor: ['I-45', 'TX-105', 'Loop 336', 'Lake Conroe', 'Downtown Conroe'],
  },
  {
    slug: 'galveston',
    name: 'Galveston',
    region: 'Galveston',
    countyLine: 'Galveston County, on the island',
    shortHook: "Galveston and the coast — telehealth is the easy answer.",
    paragraphs: [
      "Galveston Island has its own health ecosystem, and we serve the island plus the mainland Galveston County communities via telehealth. Most of our Galveston patients are UTMB staff, port workers, retirees, and tourism-industry employees.",
      "House calls are available for homebound patients on the island and in the mainland Galveston County cities (Texas City, La Marque, Dickinson, Hitchcock, Santa Fe).",
    ],
    nearby: ['Texas City', 'La Marque', 'Dickinson', 'Hitchcock', 'Jamaica Beach', 'Bayou Vista'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityDescription(s, 'Galveston'),
    localColor: ['I-45 South', 'Seawall Blvd', 'The Strand', '61st St', 'Offatts Bayou', 'Pelican Island'],
  },
  {
    slug: 'fulshear',
    name: 'Fulshear',
    region: 'Fort Bend',
    countyLine: 'Fort Bend County, west of Katy',
    shortHook: "Fulshear — one of the fastest-growing ZIPs in Texas.",
    paragraphs: [
      "Fulshear is technically its own city, but it sits inside what most people think of as 'west Katy'. Cross Creek Ranch, Cinco Ranch, Firethorne — half of those developments straddle the Fulshear / Katy line. Our clinic on S Mason Rd is 10-15 minutes from anywhere in Fulshear.",
      "Most Fulshear patients come to the clinic for their first visit (it's close) and then do telehealth for follow-ups. House calls are available for homebound patients in Cross Creek Ranch, Cinco Ranch (Fulshear side), Firethorne, Cinco Lakes, and the new Fulshear Lakes development.",
    ],
    nearby: ['Cross Creek Ranch', 'Firethorne', 'Cinco Ranch (Fulshear)', 'Fulshear Lakes', 'Katy', 'Richmond'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityDescription(s, 'Fulshear'),
    localColor: ['FM 1093', 'Cross Creek Ranch', 'Fulshear Lakes', 'Cinco Ranch Blvd', 'Fulshear Trace'],
  },
  {
    slug: 'richmond',
    name: 'Richmond',
    region: 'Fort Bend',
    countyLine: 'Fort Bend County, west of Sugar Land',
    shortHook: "Richmond's telehealth and house-call option.",
    paragraphs: [
      "Richmond is the Fort Bend County seat, with a historic downtown and a fast-growing suburban side. Our patients in Richmond, Rosenberg, Pecan Grove, and the Harvest Green area use both telehealth and the Katy clinic.",
      "House calls are available for homebound patients in Richmond, Rosenberg, Pecan Grove, Harvest Green, and the rest of west Fort Bend County.",
    ],
    nearby: ['Rosenberg', 'Pecan Grove', 'Harvest Green', 'Sugar Land', 'Fulshear'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityDescription(s, 'Richmond'),
    localColor: ['US-90A', 'FM 359', 'B.F. Terry Blvd', 'TX-99 (Grand Parkway)'],
  },
  {
    slug: 'rosenberg',
    name: 'Rosenberg',
    region: 'Fort Bend',
    countyLine: 'Fort Bend County, west of Houston',
    shortHook: "Rosenberg — concierge care on the I-69 corridor.",
    paragraphs: [
      "Rosenberg sits on the I-69 / US-59 corridor west of Houston, and like Richmond, our patients there use a mix of telehealth and our Katy clinic. We also see patients from the new developments along 99 (Grand Parkway) — Sendero, Lilac Farms, and the Veranda area.",
    
      "Rosenberg stretches along the I-69 corridor, and the patients we see there are a mix of long-time Fort Bend families and new arrivals in Sendero, Lilac Farms, and the Veranda area. Telehealth handles most first visits, with labs at a Quest or LabCorp along the corridor. For homebound patients, we cover Rosenberg, Pecan Grove, and the surrounding west Fort Bend neighborhoods, and our Katy clinic is a straight shot west on I-10 for anyone who prefers to be seen in person.",],
    nearby: ['Richmond', 'Pecan Grove', 'Sugar Land', 'Needville', 'Fulshear'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityDescription(s, 'Rosenberg'),
    localColor: ['I-69 / US-59', 'FM 723', 'Avenue H', 'B.F. Terry'],
  },
  {
    slug: 'baytown',
    name: 'Baytown',
    region: 'Harris',
    countyLine: 'East Harris County, on the Ship Channel',
    shortHook: "Baytown and Mont Belvieu — telehealth and house calls.",
    paragraphs: [
      "Baytown sits at the east end of the Ship Channel, with a long industrial and oil-patch history. Our patients there include refinery workers, teachers, and families who want real concierge care but don't want to drive across town for it.",
      "Telehealth covers most Baytown patients. House calls are available for homebound patients in Baytown, Mont Belvieu, Highlands, and the east Harris County channel communities.",
    ],
    nearby: ['Mont Belvieu', 'Highlands', 'La Porte', 'Deer Park', 'Beach City'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityDescription(s, 'Baytown'),
    localColor: ['I-10 East', 'TX-146', 'Garth Rd', 'Bayway Dr', 'Ship Channel'],
  },
  {
    slug: 'kingwood',
    name: 'Kingwood',
    region: 'Harris',
    countyLine: 'Northeast Harris County, "The Livable Forest"',
    shortHook: "Kingwood's concierge care — telehealth or in-home.",
    paragraphs: [
      "Kingwood is a master-planned community inside the City of Houston, often called 'The Livable Forest' for the tree canopy and greenbelts. Our Kingwood patients skew toward families and retirees who want a long-term relationship with a clinician who knows them.",
      "Telehealth covers most Kingwood patients. House calls are available for homebound patients in Kingwood, Atascocita, Fall Creek, and the surrounding Lake Houston area.",
    
      "Kingwood is a master-planned community inside the City of Houston, often called the Livable Forest for its tree canopy and greenbelts. Our Kingwood patients tend to be families and retirees who want a long-term relationship with a clinician who knows them. Telehealth covers most visits, with labs on Kingwood Drive or West Lake Houston Parkway. For homebound patients, we cover Kingwood, Atascocita, Fall Creek, and the surrounding Lake Houston area, and we coordinate with family members who are managing care from out of state.",],
    nearby: ['Atascocita', 'Humble', 'Fall Creek', 'Lake Houston', 'Porter'],
    serviceModes: { inHome: 'homebound', clinic: 'yes', telehealth: 'yes' },
    metaDescription: (s) => cityDescription(s, 'Kingwood'),
    localColor: ['Kingwood Drive', 'Northpark Dr', 'West Lake Houston Pkwy', 'Lake Houston', 'Greenbelt Dr'],
  },
];

export const cityBySlug = Object.fromEntries(cities.map(c => [c.slug, c])) as Record<string, City>;
export const cityList = cities.map(c => c.name);
