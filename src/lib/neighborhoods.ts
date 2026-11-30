import { cities, cityBySlug, type City } from '@/lib/cities';

/**
 * Maps every neighborhood / suburb named in `city.nearby` to the city hub
 * that covers it. Neighborhoods do not get their own pages.
 */
const manual: Record<string, string> = {
  // Houston
  Memorial: 'houston',
  'River Oaks': 'houston',
  'The Heights': 'houston',
  Montrose: 'houston',
  Midtown: 'houston',
  Galleria: 'houston',
  'Medical Center': 'houston',
  Bellaire: 'houston',
  'West University': 'houston',
  'Energy Corridor': 'houston',
  Sharpstown: 'houston',
  'Fondren SW': 'houston',
  'Clear Lake': 'houston',
  // Katy / Fulshear
  'Cinco Ranch': 'katy',
  'Seven Meadows': 'katy',
  Firethorne: 'katy',
  Kelliwood: 'katy',
  'Nottingham Country': 'katy',
  'Pine Mill Ranch': 'katy',
  Elyson: 'katy',
  'Cane Island': 'katy',
  'Cross Creek Ranch': 'fulshear',
  'Cinco Ranch (Fulshear)': 'fulshear',
  'Fulshear Lakes': 'fulshear',
  // Sugar Land / Fort Bend
  Telfair: 'sugar-land',
  Riverstone: 'sugar-land',
  Sweetwater: 'sugar-land',
  'First Colony': 'sugar-land',
  'New Territory': 'sugar-land',
  Greatwood: 'sugar-land',
  Sienna: 'missouri-city',
  'Lake Olympia': 'missouri-city',
  'Quail Valley': 'missouri-city',
  Fresno: 'missouri-city',
  'Pecan Grove': 'richmond',
  'Harvest Green': 'richmond',
  Needville: 'richmond',
  // The Woodlands / Montgomery
  "Cochran's Crossing": 'the-woodlands',
  'Panther Creek': 'the-woodlands',
  'Indian Springs': 'the-woodlands',
  'Alden Bridge': 'the-woodlands',
  'Sterling Ridge': 'the-woodlands',
  'Carlton Woods': 'the-woodlands',
  'Creekside Park': 'the-woodlands',
  Shenandoah: 'conroe',
  'Oak Ridge North': 'conroe',
  'Panorama Village': 'conroe',
  Willis: 'conroe',
  'Lake Conroe': 'conroe',
  // Pearland / Bay Area
  'Shadow Creek Ranch': 'pearland',
  Silverlake: 'pearland',
  Southdown: 'pearland',
  'Sunrise Lakes': 'pearland',
  Alvin: 'pearland',
  Manvel: 'pearland',
  Kemah: 'league-city',
  Seabrook: 'league-city',
  Dickinson: 'league-city',
  Webster: 'league-city',
  'Nassau Bay': 'league-city',
  'El Lago': 'league-city',
  // Cypress
  Fairfield: 'cypress',
  'Blackhorse Ranch': 'cypress',
  'Towne Lake': 'cypress',
  Bridgeland: 'cypress',
  Copperfield: 'cypress',
  'Coles Crossing': 'cypress',
  'Jersey Village': 'cypress',
  'Cypress Fairbanks': 'cypress',
  // Spring
  'Spring Hills': 'spring',
  'Gleannloch Farms': 'spring',
  'Champion Forest': 'spring',
  Champions: 'spring',
  Klein: 'spring',
  'Augusta Pines': 'spring',
  // Tomball
  'Wildwood at NorthPointe': 'tomball',
  'Lakes at Creekside': 'tomball',
  'Raburn Reserve': 'tomball',
  'Vintage Park': 'tomball',
  // Pasadena / Baytown
  'Deer Park': 'pasadena',
  'La Porte': 'pasadena',
  Highlands: 'baytown',
  'Mont Belvieu': 'baytown',
  'Beach City': 'baytown',
  // Humble / Kingwood
  Atascocita: 'humble',
  'Fall Creek': 'humble',
  'Eagle Springs': 'humble',
  Summerwood: 'humble',
  Porter: 'humble',
  'New Caney': 'humble',
  'Lake Houston': 'kingwood',
  // Galveston
  'Texas City': 'galveston',
  'La Marque': 'galveston',
  Hitchcock: 'galveston',
  'Jamaica Beach': 'galveston',
  'Bayou Vista': 'galveston',
};

const cityNames: Record<string, string> = Object.fromEntries(
  cities.map((c) => [c.name, c.slug]),
);

export const neighborhoodToCity: Record<string, string> = {
  ...cityNames,
  ...manual,
};

export function siblingCities(citySlug: string, limit = 6): City[] {
  const city = cityBySlug[citySlug];
  if (!city) return [];
  return cities
    .filter((c) => c.slug !== city.slug)
    .sort((a, b) => {
      const aRegion = a.region === city.region ? 0 : 1;
      const bRegion = b.region === city.region ? 0 : 1;
      return aRegion - bRegion || a.name.localeCompare(b.name);
    })
    .slice(0, limit);
}
