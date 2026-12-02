const featureSlugs: Record<string, string> = {
  'b24859a7-962f-4cb4-b672-2f6df2dfb9c8': 'boateye360',
  '7748bb5b-c629-440d-add3-fc529208acd6': 'captain-matt',
  'e5fa1470-b4f1-439f-acef-4769393297a6': 'easy-inflatables',
  '1d81e8a0-07db-487d-8c15-4d538e3ec96d': 'ferosticker',
  '27333a09-a950-4eff-a6ed-9b9c3ffa4544': 'flying-fish-sailing',
  'bb2002c8-1695-41ca-8a48-3c34e8dc7aa6': 'honu',
  'c0f62604-3a7f-46db-920d-adebe41e6915': 'mainstay-sailing',
  '3ed4bde9-5da8-4314-a778-09a54ea09563': 'shakesure',
  '5869f49c-4e9d-4d5f-a531-f3214b5abc34': 'sos-marine',
  'c82286b4-e77e-49b7-963b-c0b97ecaf71b': 'survival-kit',
  '0d2854f5-2741-40dd-9c61-1fec3355a923': 'water-makers-australia',
  'boat-names-australia': 'boat-names-australia',
  'ceadb196-8d0b-4829-97ac-2d75c71f1617': 'bushman',
  seaair: 'seaair',
  '5c512d76-395d-4971-b512-4e8c4a4ae028': 'poclink',
  '31419ce8-2c0a-47cb-9bae-fbe96888608c': 'acebeam',
};

const localAdditions = [
  ['boat-names-australia', 'Boat Names Australia', 'https://www.boatnames.com.au/'],
  ['ceadb196-8d0b-4829-97ac-2d75c71f1617', 'Bushman', 'https://bushman.com.au/'],
  ['seaair', 'SeaAir', 'https://seaair.com/'],
  ['5c512d76-395d-4971-b512-4e8c4a4ae028', 'Poclink', 'https://poclink.com/'],
  ['31419ce8-2c0a-47cb-9bae-fbe96888608c', 'Acebeam', 'https://www.acebeam.com/'],
].map(([id, name, targetUrl]) => ({
  id, name, targetUrl, logoUrl: '/images/supporters/' + featureSlugs[id] + '/logo.png',
}));

export type Supporter = {
  id: string;
  name: string;
  href: string;
  logo: string;
  sponsorWebsite: boolean;
};

export const supportersPage = 'https://yousail.com.au/supporters';
const feedOrigin = 'https://yousail.com.au/api/network-sponsors';
const site = 'marinedieselengine';

function webUrl(value: unknown) {
  if (typeof value !== 'string') return null;
  try {
    const url = new URL(value);
    return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password ? url : null;
  } catch {
    return null;
  }
}

async function request(path: string, signal: AbortSignal) {
  const response = await fetch(feedOrigin + '/' + path, { credentials: 'omit', signal });
  if (!response.ok) throw new Error('Supporter feed is unavailable');
  const body = await response.json();
  if (body?.version !== 1) throw new Error('Unsupported supporter feed version');
  return body;
}

export async function loadSupporters(signal: AbortSignal): Promise<Supporter[]> {
  const settings = await request('config', signal);
  if (!Array.isArray(settings.disabledSites)) throw new Error('Unsupported supporter settings');
  if (settings.disabledSites.includes(site)) return [];

  const feed = await request(site, signal);
  if (!Array.isArray(feed.sponsors)) throw new Error('Unsupported supporter roster');
  const supporters: Supporter[] = [];
  const seenHosts = new Set<string>();
  const seenIds = new Set<string>();

  for (const entry of [...feed.sponsors, ...localAdditions]) {
    if (typeof entry?.id !== 'string' || typeof entry.name !== 'string' || !entry.name.trim()) continue;
    const target = webUrl(entry.targetUrl);
    const logo = typeof entry.logoUrl === 'string' && /^\/images\/supporters\/(?:[a-z0-9-]+\/)*[a-z0-9.-]+\.(?:png|webp|jpe?g|svg)$/i.test(entry.logoUrl)
      ? entry.logoUrl : webUrl(entry.logoUrl)?.href;
    if (!target || !logo || seenIds.has(entry.id)) continue;
    const host = target.hostname.replace(/^www\./, '');
    if (localAdditions.includes(entry) && seenHosts.has(host)) continue;
    seenHosts.add(host);
    seenIds.add(entry.id);
    const feature = Object.hasOwn(featureSlugs, entry.id) ? featureSlugs[entry.id] : undefined;
    supporters.push({
      id: entry.id,
      name: feature === 'survival-kit' ? 'SURVIVAL' : entry.name.trim(),
      href: feature ? supportersPage + '/' + feature : target.href,
      logo,
      sponsorWebsite: !feature,
    });
  }

  for (let index = supporters.length - 1; index > 0; index--) {
    const swap = Math.floor(Math.random() * (index + 1));
    [supporters[index], supporters[swap]] = [supporters[swap], supporters[index]];
  }
  return supporters;
}
