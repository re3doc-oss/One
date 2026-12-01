import { parseDomainQuery, TLD_CATALOG } from '../data/domainsData';

export interface LiveWhoisResult {
  domain: string;
  source: 'ICANN RDAP Registry' | 'Live DNS & SOA Registry';
  registered: boolean;
  promoPrice: string;
  registryId: string | null;
  registrar: string | null;
  ianaId: string | null;
  abuseContact: string | null;
  created: string | null;
  updated: string | null;
  expires: string | null;
  dnssec: string;
  nameservers: string[];
  status: string[];
  rawOutput: string;
}

const KNOWN_RDAP_SERVERS: Record<string, string> = {
  com: 'https://rdap.verisign.com/com/v1/',
  net: 'https://rdap.verisign.com/net/v1/',
  org: 'https://rdap.publicinterestregistry.org/rdap/',
  ai: 'https://rdap.identitydigital.services/rdap/',
  dev: 'https://pubapi.registry.google/rdap/',
  app: 'https://pubapi.registry.google/rdap/',
  xyz: 'https://rdap.centralnic.com/xyz/',
  store: 'https://rdap.centralnic.com/store/',
  shop: 'https://rdap.gmoregistry.net/rdap/',
  uk: 'https://rdap.nominet.uk/uk/',
  info: 'https://rdap.identitydigital.services/rdap/',
  agency: 'https://rdap.identitydigital.services/rdap/',
  cloud: 'https://rdap.registry.cloud/rdap/',
  me: 'https://rdap.identitydigital.services/rdap/',
};

let ianaBootstrapCache: Array<[string[], string[]]> | null = null;

async function resolveRdapBaseUrl(domain: string): Promise<string | null> {
  const parts = domain.toLowerCase().split('.');
  const tld = parts[parts.length - 1] || '';

  if (KNOWN_RDAP_SERVERS[tld]) {
    return KNOWN_RDAP_SERVERS[tld];
  }

  try {
    if (!ianaBootstrapCache) {
      const res = await fetch('https://data.iana.org/rdap/dns.json');
      if (res.ok) {
        const json = await res.json();
        if (Array.isArray(json?.services)) {
          ianaBootstrapCache = json.services;
        }
      }
    }
    if (ianaBootstrapCache) {
      const match = ianaBootstrapCache.find(([tlds]) => tlds.includes(tld));
      if (match && Array.isArray(match[1]) && match[1].length > 0) {
        return match[1][0];
      }
    }
  } catch {
    // ignore bootstrap error and fall back to live DNS
  }

  return null;
}

function extractVcardField(vcardArray: unknown, fieldName: string): string | null {
  if (!Array.isArray(vcardArray) || vcardArray.length < 2 || !Array.isArray(vcardArray[1])) {
    return null;
  }
  const props = vcardArray[1] as unknown[];
  for (const prop of props) {
    if (Array.isArray(prop) && prop[0] === fieldName && typeof prop[3] === 'string' && prop[3].trim()) {
      return prop[3].trim();
    }
  }
  return null;
}

function getCatalogPrice(domain: string): string {
  const entry = TLD_CATALOG.find((t) => domain.endsWith(t.tld));
  return entry ? `${entry.firstYear}/yr` : '$9.99/yr';
}

async function queryGoogleDns(domain: string, type: 'NS' | 'SOA'): Promise<{
  statusCode: number;
  ad: boolean;
  answers: string[];
}> {
  const res = await fetch(
    `https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=${type}`
  );
  if (!res.ok) {
    throw new Error('DNS query failed');
  }
  const data = await res.json();
  const answers: string[] = Array.isArray(data?.Answer)
    ? data.Answer.map((a: { data?: string }) =>
        typeof a?.data === 'string' ? a.data.replace(/\.$/, '') : ''
      ).filter(Boolean)
    : [];

  return {
    statusCode: typeof data?.Status === 'number' ? data.Status : 2,
    ad: Boolean(data?.AD),
    answers,
  };
}

export async function fetchRealWhois(rawInput: string): Promise<LiveWhoisResult> {
  const parsed = parseDomainQuery(rawInput);
  const domain = parsed.exactDomain;
  const promoPrice = getCatalogPrice(domain);

  const rdapBase = await resolveRdapBaseUrl(domain);

  if (rdapBase) {
    const base = rdapBase.endsWith('/') ? rdapBase : `${rdapBase}/`;
    try {
      const res = await fetch(`${base}domain/${encodeURIComponent(domain)}`, {
        headers: { Accept: 'application/rdap+json, application/json' },
      });

      if (res.status === 404) {
        return {
          domain,
          source: 'ICANN RDAP Registry',
          registered: false,
          promoPrice,
          registryId: null,
          registrar: null,
          ianaId: null,
          abuseContact: null,
          created: null,
          updated: null,
          expires: null,
          dnssec: 'Unsigned (Available)',
          nameservers: [],
          status: ['availableForRegistration'],
          rawOutput: `Domain Name: ${domain.toUpperCase()}\nRegistry Status: NOT FOUND (404)\nAvailability: Unregistered — Available for registration`,
        };
      }

      if (res.ok) {
        const rdap = await res.json();
        const entities: Array<{
          roles?: string[];
          handle?: string;
          publicIds?: Array<{ type?: string; identifier?: string }>;
          vcardArray?: unknown;
          entities?: Array<{ roles?: string[]; vcardArray?: unknown }>;
        }> = Array.isArray(rdap?.entities) ? rdap.entities : [];

        const registrarEntity = entities.find((e) => e.roles?.includes('registrar'));
        const registrarName = registrarEntity
          ? extractVcardField(registrarEntity.vcardArray, 'fn')
          : null;
        const ianaId =
          registrarEntity?.publicIds?.find((p) =>
            p.type?.toLowerCase().includes('iana')
          )?.identifier ??
          registrarEntity?.handle ??
          null;

        const abuseEntity =
          registrarEntity?.entities?.find((e) => e.roles?.includes('abuse')) ??
          entities.find((e) => e.roles?.includes('abuse'));
        const abuseEmail = abuseEntity
          ? extractVcardField(abuseEntity.vcardArray, 'email')
          : null;

        const events: Array<{ eventAction?: string; eventDate?: string }> = Array.isArray(
          rdap?.events
        )
          ? rdap.events
          : [];
        const findEvent = (action: string) =>
          events.find((ev) => ev.eventAction?.toLowerCase() === action)?.eventDate ?? null;

        const created = findEvent('registration');
        const updated = findEvent('last changed');
        const expires = findEvent('expiration');

        const nameservers: string[] = Array.isArray(rdap?.nameservers)
          ? rdap.nameservers
              .map((ns: { ldhName?: string }) => ns?.ldhName?.toLowerCase() ?? '')
              .filter(Boolean)
          : [];

        const statusList: string[] = Array.isArray(rdap?.status) ? rdap.status : [];
        const dnssec = rdap?.secureDNS?.delegationSigned
          ? 'signedDelegation (Active)'
          : 'unsigned';

        const rawLines = [
          `Domain Name: ${(rdap?.ldhName || domain).toUpperCase()}`,
          rdap?.handle ? `Registry Domain ID: ${rdap.handle}` : '',
          registrarName ? `Registrar: ${registrarName}` : '',
          ianaId ? `Registrar IANA ID: ${ianaId}` : '',
          abuseEmail ? `Registrar Abuse Contact Email: ${abuseEmail}` : '',
          created ? `Creation Date: ${created}` : '',
          updated ? `Updated Date: ${updated}` : '',
          expires ? `Registry Expiry Date: ${expires}` : '',
          `DNSSEC: ${dnssec}`,
          ...nameservers.map((ns) => `Name Server: ${ns}`),
          ...statusList.map((st) => `Domain Status: ${st}`),
        ].filter(Boolean);

        return {
          domain: (rdap?.ldhName || domain).toLowerCase(),
          source: 'ICANN RDAP Registry',
          registered: true,
          promoPrice,
          registryId: rdap?.handle ?? null,
          registrar: registrarName,
          ianaId,
          abuseContact: abuseEmail,
          created,
          updated,
          expires,
          dnssec,
          nameservers,
          status: statusList,
          rawOutput: rawLines.join('\n'),
        };
      }
    } catch {
      // Fall through to live DNS fallback if registry RDAP CORS/rate-limit fails
    }
  }

  // Live DNS & SOA Fallback for TLDs without CORS-enabled RDAP (e.g. .io, .co)
  const [nsRes, soaRes] = await Promise.all([
    queryGoogleDns(domain, 'NS'),
    queryGoogleDns(domain, 'SOA'),
  ]);

  const isNxDomain = nsRes.statusCode === 3 && soaRes.statusCode === 3;
  if (isNxDomain) {
    return {
      domain,
      source: 'Live DNS & SOA Registry',
      registered: false,
      promoPrice,
      registryId: null,
      registrar: null,
      ianaId: null,
      abuseContact: null,
      created: null,
      updated: null,
      expires: null,
      dnssec: 'Unsigned (Available)',
      nameservers: [],
      status: ['availableForRegistration'],
      rawOutput: `Domain Name: ${domain.toUpperCase()}\nDNS Query Status: NXDOMAIN (No active delegation)\nAvailability: Appears available for registration`,
    };
  }

  const nameservers = nsRes.answers.map((n) => n.toLowerCase());
  const soaRaw = soaRes.answers[0] || '';
  const soaPrimary = soaRaw ? soaRaw.split(' ')[0].replace(/\.$/, '') : null;

  const rawLines = [
    `Domain Name: ${domain.toUpperCase()}`,
    `Lookup Method: Live DNS & SOA Delegation`,
    soaPrimary ? `Primary SOA Authority: ${soaPrimary}` : '',
    `DNSSEC Validated: ${nsRes.ad ? 'Yes (AD flag set)' : 'Unsigned / Not Enabled'}`,
    ...nameservers.map((ns) => `Name Server: ${ns}`),
  ].filter(Boolean);

  return {
    domain,
    source: 'Live DNS & SOA Registry',
    registered: true,
    promoPrice,
    registryId: null,
    registrar: soaPrimary
      ? `Delegated via ${soaPrimary} (RDAP redacted/unavailable for this TLD)`
      : 'Active Registered Domain (DNS Delegated)',
    ianaId: null,
    abuseContact: null,
    created: null,
    updated: null,
    expires: null,
    dnssec: nsRes.ad ? 'signedDelegation (Validated)' : 'unsigned',
    nameservers,
    status: ['active (DNS Delegated)'],
    rawOutput: rawLines.join('\n'),
  };
}

/**
 * Fast live domain availability probe for Domain Search results:
 * Checks authoritative DNS (NS + SOA). For gTLDs with CORS-enabled RDAP (.com, .net, .org, .ai, .dev, .app),
 * falls back to RDAP when DNS returns NXDOMAIN so parked/un-delegated registered domains are still detected.
 */
export async function checkLiveDomainAvailability(
  domain: string
): Promise<'available' | 'taken'> {
  const normalized = domain.trim().toLowerCase();
  try {
    const [nsRes, soaRes] = await Promise.all([
      queryGoogleDns(normalized, 'NS'),
      queryGoogleDns(normalized, 'SOA'),
    ]);

    if (nsRes.answers.length > 0 || soaRes.answers.length > 0) {
      return 'taken';
    }

    if (nsRes.statusCode === 0 || soaRes.statusCode === 0) {
      return 'taken';
    }

    const parts = normalized.split('.');
    const tld = parts[parts.length - 1] || '';
    const rdapBase = KNOWN_RDAP_SERVERS[tld];
    if (rdapBase) {
      const base = rdapBase.endsWith('/') ? rdapBase : `${rdapBase}/`;
      const res = await fetch(`${base}domain/${encodeURIComponent(normalized)}`, {
        headers: { Accept: 'application/rdap+json, application/json' },
      });
      if (res.status === 404) return 'available';
      if (res.ok) return 'taken';
    }

    return nsRes.statusCode === 3 ? 'available' : 'taken';
  } catch {
    return 'available';
  }
}
