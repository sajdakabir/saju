'use client';

import Link from 'next/link';
import { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import ThemeToggle from '@/components/ThemeToggle';
import ThemeWave from '@/components/ThemeWave';
import { useTheme } from '@/hooks/useTheme';

type Contribution = {
  name: string;
  description: string;
  prs: { title: string; url: string; merged?: boolean }[];
  date: string;
};

const contributions: Contribution[] = [
  {
    name: 'PlanetScale CLI',
    description: 'The CLI for PlanetScale Database',
    prs: [
      { title: 'Show a network hint when connect or shell loses the proxy connection', url: 'https://github.com/planetscale/cli/pull/1619', merged: true }
    ],
    date: '2026'
  },
  {
    name: 'LanceDB',
    description: 'An open-source database for AI applications',
    prs: [
      { title: 'Fix: handle tuple and image inputs in async search', url: 'https://github.com/lancedb/lancedb/pull/5466', merged: true },
      { title: 'Fix(node): respect the OpenAI embedding request token limit', url: 'https://github.com/lancedb/lancedb/pull/5790', merged: true }
    ],
    date: '2026'
  },
  {
    name: 'Pangolin',
    description: 'Networking and security platform providing secure access to apps, infrastructure, and AI workloads',
    prs: [
      { title: 'Show a fallback cursor for browser VNC sessions', url: 'https://github.com/fosrl/pangolin/pull/4234', merged: true }
    ],
    date: '2026'
  },
  {
    name: 'Meilisearch Swift',
    description: 'Swift SDK for the Meilisearch search engine',
    prs: [
      { title: 'Add custom metadata support for document tasks', url: 'https://github.com/meilisearch/meilisearch-swift/pull/542', merged: true }
    ],
    date: '2026'
  },
  {
    name: 'Orca',
    description: 'Run a fleet of coding agents with your own subscription, on desktop, mobile and remote runtime',
    prs: [
      { title: 'Fix(orchestration): hold an ask’s unanswered notice until the coordinator turn that read it', url: 'https://github.com/stablyai/orca/pull/74977', merged: true }
    ],
    date: '2026'
  },
  {
    name: 'OpenAI CS Agents Demo',
    description: 'Customer service demo built with the OpenAI Agents SDK',
    prs: [
      { title: 'Credited: tell customers when their seat changed or was already assigned', url: 'https://github.com/openai/openai-cs-agents-demo/pull/62' }
    ],
    date: '2026'
  },
  {
    name: 'Lago',
    description: 'Open-source metering and usage-based billing platform',
    prs: [
      { title: 'Fix(mcp): prevent automatic retries and flag unknown write outcomes', url: 'https://github.com/getlago/lago-agent-toolkit/pull/80', merged: true }
    ],
    date: '2026'
  },
  {
    name: 'fast-axolotl',
    description: 'Rust extensions for Axolotl data pipelines',
    prs: [
      { title: 'Add Hypothesis tests for packing and padding and fix dropped tokens in long sequences', url: 'https://github.com/neul-labs/fast-axolotl/pull/27', merged: true }
    ],
    date: '2026'
  },
  {
    name: 'gql-go',
    description: 'GraphQL for Go, the community-maintained continuation of graphql-go/graphql',
    prs: [
      { title: 'Fix: require exactly one collected subscription root field', url: 'https://github.com/gql-go/graphql/pull/371', merged: true }
    ],
    date: '2026'
  },
  {
    name: 'AnythingLLM',
    description: 'All-in-one AI app for chatting with your documents',
    prs: [
      { title: 'Fix(i18n): restore agent skill links in 12 locales', url: 'https://github.com/Mintplex-Labs/anything-llm/pull/7666', merged: true }
    ],
    date: '2026'
  },
  {
    name: 'Valdi (Snapchat)',
    description: 'Snapchat’s cross-platform framework for building native applications with TypeScript',
    prs: [
      { title: 'Fix nested optional string generation in Rust', url: 'https://github.com/Snapchat/Valdi/commit/dfe377131c2308d34b5db1d4c295ccc7fe99db2d', merged: true },
      { title: 'Fix reserved keyword escaping in Rust identifiers', url: 'https://github.com/Snapchat/Valdi/commit/9568fa3f7e76da6b06fca11aa61e012068d7dd8c', merged: true }
    ],
    date: '2026'
  },
  {
    name: 'OpenReplay',
    description: 'Open-source session replay and product analytics',
    prs: [
      { title: 'Fix(ui): keep long URLs from widening the replay player', url: 'https://github.com/openreplay/openreplay/pull/5373', merged: true }
    ],
    date: '2026'
  },
  {
    name: 'Apache Superset',
    description: 'Data visualization and exploration platform',
    prs: [
      { title: 'Fix: preserve section headers across control panel renders', url: 'https://github.com/apache/superset/pull/46990', merged: true }
    ],
    date: '2026'
  },
  {
    name: 'Pipecat',
    description: 'Framework for building voice and multimodal conversational AI',
    prs: [
      { title: 'Keep Kokoro and Moonshine settings tests offline', url: 'https://github.com/pipecat-ai/pipecat/pull/7269', merged: true }
    ],
    date: '2026'
  },
  {
    name: 'Fleet',
    description: 'Open device management platform',
    prs: [
      { title: 'Show an empty state for unmatched VPP fleet searches', url: 'https://github.com/fleetdm/fleet/pull/60467', merged: true }
    ],
    date: '2026'
  },
  {
    name: 'ARTEX',
    description: 'Self-hosted, model-agnostic AI system for autonomous penetration testing with evidence-backed findings',
    prs: [
      { title: 'Record task target gate changes in activity history', url: 'https://github.com/BaaRai/ARTEX/pull/816', merged: true },
      { title: 'Docs: clarify v0.7.0 startup behavior during restore rehearsals', url: 'https://github.com/BaaRai/ARTEX/pull/818', merged: true },
      { title: 'Fix: keep tasks when sandbox cleanup fails', url: 'https://github.com/BaaRai/ARTEX/pull/1175', merged: true }
    ],
    date: '2026'
  },
  {
    name: 'Qdrant',
    description: 'High-performance, massive-scale vector database and vector search engine',
    prs: [
      { title: 'Issue: set_payload stores null values on a point whose payload was cleared', url: 'https://github.com/qdrant/qdrant/issues/12029' }
    ],
    date: '2026'
  },
  {
    name: 'Mistle',
    description: 'Open-source background agents',
    prs: [
      { title: 'Issue: UTC is missing from schedule timezone pickers', url: 'https://github.com/mistlehq/mistle/issues/3265' }
    ],
    date: '2026'
  },
  {
    name: 'FastMCP',
    description: 'The fast, Pythonic way to build MCP servers and clients',
    prs: [
      { title: 'Enhancement: configure token introspection audiences', url: 'https://github.com/PrefectHQ/fastmcp/pull/5461', merged: true }
    ],
    date: '2026'
  },
  {
    name: 'n8n',
    description: 'Workflow automation platform for connecting apps and building automations with a node-based editor',
    prs: [
      { title: 'Fix(OpenAI Node): Convert binary stream to buffer before FormData append', url: 'https://github.com/n8n-io/n8n/pull/26530', merged: true }
    ],
    date: '2026'
  },
  {
    name: 'Hatchet',
    description: 'An orchestration engine for background tasks, AI agents, and durable workflows',
    prs: [
      { title: 'Reported CVE-2026-42572: cross-tenant information disclosure in listTasksByDAGIds', url: 'https://github.com/hatchet-dev/hatchet/security/advisories/GHSA-55gc-6fmc-fpx9' },
      { title: 'Fix: persist dashboard column visibility across reloads', url: 'https://github.com/hatchet-dev/hatchet/pull/3844', merged: true }
    ],
    date: '2026'
  },
  {
    name: 'Dokploy',
    description: 'Open Source Alternative to Vercel, Netlify and Heroku.',
    prs: [
      { title: 'Fix: stop leaking Drizzle SQL queries in webhook error responses', url: 'https://github.com/Dokploy/dokploy/pull/4281', merged: true },
      { title: 'Fix(webhooks): match Docker image references with numeric tags', url: 'https://github.com/Dokploy/dokploy/pull/6261', merged: true }
    ],
    date: '2026'
  },
  {
    name: 'FerroReport',
    description: 'Report engine in Rust for generating PDF, Excel, Word, ODS, and HTML documents',
    prs: [
      { title: 'Austrian month names for German in Italy', url: 'https://github.com/cristianEncarnacion/ferroreport/pull/251', merged: true }
    ],
    date: '2026'
  },
  {
    name: 'BerriAI (YC)',
    description: 'Python SDK to call 100+ LLM providers with unified APIs, cost tracking, and guardrails',
    prs: [
      { title: 'Fix: Gemini Flash 2.0 implementation is not returning the logprobs', url: 'https://github.com/BerriAI/litellm/pull/9713', merged: true }
    ],
    date: '2025'
  },
  {
    name: 'Stylelint',
    description: 'A mighty CSS linter that helps you avoid errors and enforce conventions',
    prs: [
      { title: 'Fix: custom-property-no-missing-var-function false positives for style query in if() function', url: 'https://github.com/stylelint/stylelint/pull/8813', merged: true }
    ],
    date: '2025'
  },
  {
    name: 'Ecma TC39',
    description: 'Ecma TC39 is the standards committee that designs and maintains the official JavaScript language specification',
    prs: [
      { title: 'Editorial: use typical phrasing for Agent Record field access', url: 'https://github.com/tc39/ecma262/pull/3704', merged: true }
    ],
    date: '2025'
  },
  {
    name: 'Andromeda',
    description: 'JavaScript and TypeScript runtime, written in Rust and powered by the Nova engine',
    prs: [
      { title: 'Issue: Proper clipping in Canvas renderer', url: 'https://github.com/tryandromeda/andromeda/issues/154' },
      { title: 'Feat: implement missing store verbose/strict in compiled binary', url: 'https://github.com/tryandromeda/andromeda/pull/172', merged: true },
      { title: 'Feat: implement profile, profileEnd and timeStamp console methods', url: 'https://github.com/tryandromeda/andromeda/pull/184', merged: true }
    ],
    date: '2025'
  },
  {
    name: 'Meilisearch',
    description: 'Powerful, fast, and an easy to use search engine',
    prs: [
      { title: 'Added updateDocumentsCsv(string docs, string primaryKey)', url: 'https://github.com/meilisearch/meilisearch-python/pull/654', merged: true }
    ],
    date: '2023'
  },
  {
    name: 'ToolJet',
    description: 'Open-source low-code application development platform for building and deploying business applications',
    prs: [
      { title: 'Documentation bug fix', url: 'https://github.com/ToolJet/ToolJet/pull/5376', merged: true }
    ],
    date: '2023'
  },
  {
    name: 'Amplication',
    description: 'Open-source backend development platform. Build production-ready services without wasting time on repetitive coding',
    prs: [
      { title: 'Docs: grammatical errors in the readme', url: 'https://github.com/amplication/amplication/pull/7154', merged: true }
    ],
    date: '2023'
  },
  {
    name: 'Litefy',
    description: 'A lightweight Spotify client',
    prs: [
      { title: 'Added Bengali language support', url: 'https://github.com/mathkruger/litefy/pull/100', merged: true }
    ],
    date: '2023'
  },
];

const mergedPRCount = contributions.reduce(
  (count, project) => count + project.prs.filter((pr) => pr.merged).length,
  0
);

// Owners for pending rows that have no advisory link yet.
const pendingOwners: Record<string, string> = {
  odysseus: 'odysseus-dev',
  khoj: 'khoj-ai',
  spicedb: 'authzed',
  nanoclaw: 'nanocoai',
  hyperswitch: 'juspay',
  litellm: 'BerriAI',
  metabase: 'metabase',
  cline: 'cline',
  mindsdb: 'mindsdb',
  'tolgee-platform': 'tolgee',
  dbeaver: 'dbeaver',
  'latitude-llm': 'latitude-dev',
  kavita: 'Kareadita',
  hatchet: 'hatchet-dev',
  pipecat: 'pipecat-ai',
};

function ownerFromUrl(url: string): string | null {
  const m = url.match(/^https:\/\/github\.com\/([^/]+)\//);
  return m ? m[1] : null;
}

function OrgIcon({ owner, name }: { owner: string | null; name: string }) {
  const [failed, setFailed] = useState(false);
  const box = 'h-5 w-5 shrink-0 rounded-[5px]';
  if (!owner || failed) {
    return (
      <span
        aria-hidden="true"
        className={`${box} inline-flex items-center justify-center bg-gray-100 text-[10px] font-semibold uppercase text-gray-500 dark:bg-gray-800 dark:text-gray-400`}
      >
        {name.charAt(0)}
      </span>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://github.com/${owner}.png?size=40`}
      alt=""
      width={20}
      height={20}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`${box} bg-gray-100 object-cover dark:bg-gray-800`}
    />
  );
}

type Severity = 'Critical' | 'High' | 'Medium' | 'Low';

type SecurityFinding = {
  id: string;
  date: string;
  project: string;
  title: string;
  severity: Severity | null;
  cvss: string;
  href: string;
  published: boolean;
};

// Coordinated disclosures reported via zerotrail — public security advisories.
const securityFindings: SecurityFinding[] = [
  { id: 'GHSA-g3wj-8cg8-xf44', date: 'Dec 23, 2026', project: 'dbeaver', title: 'Missing command confirmation in shell-based authentication', severity: 'High', cvss: '7.8', href: 'https://github.com/dbeaver/dbeaver/security/advisories/GHSA-g3wj-8cg8-xf44', published: true },
  { id: 'GHSA-5whm-2r8h-5gj4', date: 'Dec 21, 2026', project: 'phoenix', title: 'Missing authorization on secret/provider read paths exposes credential metadata and unredacted provider headers to low-privileged users', severity: 'Medium', cvss: '5.3', href: 'https://github.com/Arize-ai/phoenix/security/advisories/GHSA-5whm-2r8h-5gj4', published: true },
  { id: 'CVE-2026-155144', date: 'Dec 17, 2026', project: 'signoz', title: 'Authenticated server-side request forgery via SigNoz notification channels', severity: 'Critical', cvss: '9.1', href: 'https://github.com/SigNoz/signoz/security/advisories/GHSA-6h9w-5w6x-28w4', published: true },
  { id: 'GHSA-pj42-fq5j-7r6f', date: 'Dec 16, 2026', project: 'odysseus', title: 'Model-serving observability tools missing from non-admin gates, exposing the admin-only serve/shell surface', severity: 'Medium', cvss: '', href: 'https://github.com/odysseus-dev/odysseus/security/advisories/GHSA-pj42-fq5j-7r6f', published: true },
  { id: 'GHSA-xffh-vgvr-5fpf', date: 'Dec 14, 2026', project: 'phoenix', title: 'Low-privileged user exfiltrates deployment-global provider API keys via the playground custom base_url', severity: 'Medium', cvss: '4.9', href: 'https://github.com/Arize-ai/phoenix/security/advisories/GHSA-xffh-vgvr-5fpf', published: true },
  { id: 'GHSA-6qhq-x5q6-h5cm', date: 'Dec 14, 2026', project: 'spicedb', title: 'LookupSubjects enumerates an excluded (banned) subject as authorized', severity: 'Medium', cvss: '6.5', href: 'https://github.com/authzed/spicedb/security/advisories/GHSA-6qhq-x5q6-h5cm', published: true },
  { id: 'GHSA-wqg7-2x53-gjxf', date: 'Dec 11, 2026', project: 'changedetection.io', title: 'SSRF via notification URLs bypasses all private IP validation applied to watch URLs', severity: 'High', cvss: '8.6', href: 'https://github.com/dgtlmoon/changedetection.io/security/advisories/GHSA-wqg7-2x53-gjxf', published: true },
  { id: 'GHSA-5x6m-5jx3-q68p', date: 'Dec 8, 2026', project: 'jsonata', title: 'Crafted calls to $pad, $length, and $substring can exhaust memory and stop the process', severity: 'Medium', cvss: '5.9', href: 'https://github.com/jsonata-js/jsonata/security/advisories/GHSA-5x6m-5jx3-q68p', published: true },
  { id: 'GHSA-m2p9-gxm9-48qv', date: 'Dec 4, 2026', project: 'paseo', title: 'Compromised relay can replay recorded sessions over legacy unprotected relay mode', severity: 'High', cvss: '7.4', href: 'https://github.com/getpaseo/paseo/security/advisories/GHSA-m2p9-gxm9-48qv', published: true },
  { id: 'GHSA-cm7r-f7h3-q33p', date: 'Nov 19, 2026', project: 'appsmith', title: 'SQL injection in datasource filters allows server-side file reads and writes', severity: 'High', cvss: '8.3', href: 'https://github.com/appsmithorg/appsmith/security/advisories/GHSA-cm7r-f7h3-q33p', published: true },
  { id: 'GHSA-3pr6-pcvv-9jrp', date: 'Nov 19, 2026', project: 'pangolin', title: 'Unauthenticated internal API route exposes decrypted OIDC client credentials', severity: 'High', cvss: '7.4', href: 'https://github.com/fosrl/pangolin/security/advisories/GHSA-3pr6-pcvv-9jrp', published: true },
  { id: 'GHSA-99hv-gfpx-m2jj', date: 'Nov 18, 2026', project: 'trigger.dev', title: 'Restricted API keys can read stored packets outside their scope through payload-pointer injection', severity: 'Medium', cvss: '5.3', href: 'https://github.com/triggerdotdev/trigger.dev/security/advisories/GHSA-99hv-gfpx-m2jj', published: true },
  { id: 'GHSA-hf2m-86fv-rjw5', date: 'Nov 12, 2026', project: 'hatchet', title: 'Some endpoints bypass per-member payload viewing restrictions', severity: 'Low', cvss: '3.1', href: 'https://github.com/hatchet-dev/hatchet/security/advisories/GHSA-hf2m-86fv-rjw5', published: true },
  { id: 'GHSA-2m5w-442c-7fg3', date: 'Nov 12, 2026', project: 'hatchet', title: 'Hatchet profiles can fall back to plaintext gRPC and store tokens unencrypted', severity: 'Low', cvss: '2.0', href: 'https://github.com/hatchet-dev/hatchet/security/advisories/GHSA-2m5w-442c-7fg3', published: true },
  { id: 'GHSA-7f32-g5xc-mqr7', date: 'Nov 12, 2026', project: 'dokploy', title: 'Vault provider settings can expose stored credentials', severity: 'Medium', cvss: '6.8', href: 'https://github.com/Dokploy/dokploy/security/advisories/GHSA-7f32-g5xc-mqr7', published: true },
  { id: 'GHSA-286g-v4cw-2x8v', date: 'Nov 12, 2026', project: 'dokploy', title: 'Deployment streaming can expose host SSH private keys to authenticated members', severity: 'High', cvss: '7.7', href: 'https://github.com/Dokploy/dokploy/security/advisories/GHSA-286g-v4cw-2x8v', published: true },
  { id: 'GHSA-9wh8-6gp5-gx53', date: 'Nov 9, 2026', project: 'payload', title: 'Stored XSS in @payloadcms/richtext-lexical', severity: 'High', cvss: '8.7', href: 'https://github.com/payloadcms/payload/security/advisories/GHSA-9wh8-6gp5-gx53', published: true },
  { id: 'CVE-2026-119168', date: 'Oct 29, 2026', project: 'nomad', title: 'Symlink following during allocation data migration may change host directory permissions and ownership', severity: null, cvss: '', href: 'https://discuss.hashicorp.com/t/hcsec-2026-53-nomad-allocation-data-migration-may-allow-host-directory-permission-modification-via-symlink-following/77931', published: true },
  { id: 'GHSA-jw4x-p897-vx6q', date: 'Oct 22, 2026', project: 'lancedb', title: 'Unvalidated table name and namespace_path in LanceDB Cloud REST URLs: "../" rewrites the request route and escapes the namespace prefix', severity: 'Medium', cvss: '4.7', href: 'https://github.com/lancedb/lancedb/security/advisories/GHSA-jw4x-p897-vx6q', published: true },
  { id: 'GHSA-r7fr-2v6h-rhqf', date: 'Oct 13, 2026', project: 'nanoclaw', title: 'Group-scoped agents could read other agent groups through ncl argument spellings', severity: 'Medium', cvss: '5.5', href: 'https://github.com/nanocoai/nanoclaw/security/advisories/GHSA-r7fr-2v6h-rhqf', published: true },
  { id: 'GHSA-g3gp-6777-8p9g', date: 'Oct 13, 2026', project: 'nanoclaw', title: 'Non-admin group members could run /clear and /upload-trace by adding a suffix', severity: 'Medium', cvss: '6.3', href: 'https://github.com/nanocoai/nanoclaw/security/advisories/GHSA-g3gp-6777-8p9g', published: true },
  { id: 'GHSA-9j3v-9hwg-v896', date: 'Oct 13, 2026', project: 'nanoclaw', title: 'Task run-log read built a host file path from a series id without checking it', severity: 'Medium', cvss: '5.5', href: 'https://github.com/nanocoai/nanoclaw/security/advisories/GHSA-9j3v-9hwg-v896', published: true },
  { id: 'GHSA-3jwr-fh8p-v85j', date: 'Oct 8, 2026', project: 'latitude-llm', title: 'removeMember has no admin gate on any path, so any organization member can remove every admin', severity: 'High', cvss: '7.1', href: 'https://github.com/latitude-dev/latitude-llm/security/advisories/GHSA-3jwr-fh8p-v85j', published: true },
  { id: 'GHSA-97w9-jq7h-73pq', date: 'Oct 8, 2026', project: 'payload', title: 'CSV formula injection in the import and export plugin', severity: 'Medium', cvss: '', href: 'https://github.com/payloadcms/payload/security/advisories/GHSA-97w9-jq7h-73pq', published: true },
  { id: 'GHSA-cr6m-qrr6-q3j8', date: 'Oct 1, 2026', project: 'ghost', title: 'Memory corruption via crafted image uploads', severity: 'High', cvss: '8.8', href: 'https://github.com/TryGhost/Ghost/security/advisories/GHSA-cr6m-qrr6-q3j8', published: true },
  { id: 'GHSA-rf2c-2p5r-7g29', date: 'Sep 29, 2026', project: 'ziti-console', title: 'Network Visualizer XSS', severity: 'Medium', cvss: '5.4', href: 'https://github.com/openziti/ziti-console/security/advisories/GHSA-rf2c-2p5r-7g29', published: true },
  { id: 'GHSA-p7rg-vcfw-3gx7', date: 'Sep 29, 2026', project: 'ziti-console', title: 'Unauthenticated /sso endpoint in ziti-console Node server can expose session info', severity: 'Critical', cvss: '9.0', href: 'https://github.com/openziti/ziti-console/security/advisories/GHSA-p7rg-vcfw-3gx7', published: true },
  { id: 'GHSA-37wj-4gv3-98rj', date: 'Sep 29, 2026', project: 'ziti-console', title: 'Unauthenticated /api/schema endpoint in ziti-console Node server can read filesystem and make requests', severity: 'High', cvss: '8.6', href: 'https://github.com/openziti/ziti-console/security/advisories/GHSA-37wj-4gv3-98rj', published: true },
  { id: 'GHSA-pc95-gc74-wg87', date: 'Sep 16, 2026', project: 'trigger.dev', title: 'Public session tokens can overwrite own server-authored chat snapshots', severity: 'Medium', cvss: '6.5', href: 'https://github.com/triggerdotdev/trigger.dev/security/advisories/GHSA-pc95-gc74-wg87', published: true },
  { id: 'GHSA-xrp6-5fpv-4fxf', date: 'Sep 14, 2026', project: 'trigger.dev', title: 'Missing run authorization allows cross-tenant suspension and resume-data injection', severity: 'High', cvss: '8.3', href: 'https://github.com/triggerdotdev/trigger.dev/security/advisories/GHSA-xrp6-5fpv-4fxf', published: true },
  { id: 'GHSA-3556-624q-c5w3', date: 'Sep 1, 2026', project: 'logto', title: 'SSRF via webhooks and custom OAuth2 connector userinfo endpoint', severity: 'High', cvss: '', href: 'https://github.com/logto-io/logto/security/advisories/GHSA-3556-624q-c5w3', published: true },
  { id: 'GHSA-hx55-h48h-7rw9', date: 'Aug 31, 2026', project: 'flowise', title: 'SSRF + LLM API key exfiltration via user-controlled basepath/baseUrl in 8 chat-model nodes', severity: 'Critical', cvss: '9.4', href: 'https://github.com/FlowiseAI/Flowise/security/advisories/GHSA-hx55-h48h-7rw9', published: true },
  { id: 'GHSA-2j37-g5f6-h55p', date: 'Aug 26, 2026', project: 'nango', title: 'Nango proxy SSRF via base-url-override header (empty default denylist)', severity: 'High', cvss: '', href: 'https://github.com/NangoHQ/nango/security/advisories/GHSA-2j37-g5f6-h55p', published: true },
  { id: 'GHSA-hqjp-v5g5-vxvf', date: 'Aug 20, 2026', project: 'entire.io', title: 'Repository-controlled settings can lead to arbitrary code execution', severity: 'High', cvss: '8.8', href: 'https://github.com/entireio/cli/security/advisories/GHSA-hqjp-v5g5-vxvf', published: true },
  { id: 'GHSA-6774-6cqw-f586', date: 'Aug 17, 2026', project: 'martin', title: 'Out-of-gamut CIE color in the static-overlay body panics the renderer and permanently kills the render worker pool', severity: 'High', cvss: '7.5', href: 'https://github.com/maplibre/martin/security/advisories/GHSA-6774-6cqw-f586', published: true },
  { id: 'GHSA-5x5g-6p4c-jqfh', date: 'Aug 17, 2026', project: 'martin', title: 'Unbounded id repetition in sprite, font, tiles amplifies server work for a byte-identical response', severity: 'Medium', cvss: '5.3', href: 'https://github.com/maplibre/martin/security/advisories/GHSA-5x5g-6p4c-jqfh', published: true },
  { id: 'GHSA-4wr8-5c3p-rjcr', date: 'Aug 14, 2026', project: 'budibase', title: 'Missing authorization on license management endpoints allows any authenticated user to delete license', severity: 'High', cvss: '8.1', href: 'https://github.com/Budibase/budibase/security/advisories/GHSA-4wr8-5c3p-rjcr', published: true },
  { id: 'GHSA-r263-56q3-8v3v', date: 'Aug 13, 2026', project: 'lightdash', title: 'SSRF via unvalidated Google Chat and Microsoft Teams webhook URLs in scheduled deliveries', severity: 'Medium', cvss: '6.4', href: 'https://github.com/lightdash/lightdash/security/advisories/GHSA-r263-56q3-8v3v', published: true },
  { id: 'PR-8274', date: 'Jul 30, 2026', project: 'bruno', title: 'Remote code execution via malicious collection documentation (Markdown XSS → IPC → shell)', severity: 'Critical', cvss: '', href: 'https://github.com/usebruno/bruno/pull/8274', published: true },
  { id: 'GHSA-9q4r-4842-93vw', date: 'Jul 21, 2026', project: 'trigger.dev', title: 'Cross-tenant SQL injection in the TSQL query compiler (POST /api/v1/query) via unsanitized window-function name', severity: 'High', cvss: '7.7', href: 'https://github.com/triggerdotdev/trigger.dev/security/advisories/GHSA-9q4r-4842-93vw', published: true },
  { id: 'GHSA-cpx8-cffg-mp4w', date: 'Jul 21, 2026', project: 'trigger.dev', title: 'Overly broad realtime session credentials allow cross-session stream modification and deletion', severity: 'High', cvss: '8.1', href: 'https://github.com/triggerdotdev/trigger.dev/security/advisories/GHSA-cpx8-cffg-mp4w', published: true },
  { id: 'GHSA-378x-q589-34mv', date: 'Jul 21, 2026', project: 'heym', title: 'Command execution via POST /api/mcp/fetch-tools stdio transport: supplied command is spawned before MCP validation', severity: 'High', cvss: '8.8', href: 'https://github.com/heymrun/heym/security/advisories/GHSA-378x-q589-34mv', published: true },
  { id: 'GHSA-j57j-w9ph-xxmc', date: 'Jul 17, 2026', project: 'readest', title: 'Unauthenticated SSRF in the /api/kosync proxy via an incomplete isLanAddress host filter', severity: 'High', cvss: '7.2', href: 'https://github.com/readest/readest/security/advisories/GHSA-j57j-w9ph-xxmc', published: true },
  { id: 'GHSA-hcv7-mg77-pg73', date: 'Jul 11, 2026', project: 'heym', title: 'Unsandboxed skill code execution: skills run via a local backend subprocess without the Docker isolation that Python tools mandate', severity: 'High', cvss: '8.8', href: 'https://github.com/heymrun/heym/security/advisories/GHSA-hcv7-mg77-pg73', published: true },
  { id: 'GHSA-pp95-gc86-jq6q', date: 'Jul 9, 2026', project: 'trigger.dev', title: 'Missing authentication in run-replay action allows cross-organization task execution (IDOR)', severity: 'High', cvss: '7.1', href: 'https://github.com/triggerdotdev/trigger.dev/security/advisories/GHSA-pp95-gc86-jq6q', published: true },
  { id: 'GHSA-jjvx-3wfc-p8hq', date: 'Jul 5, 2026', project: 'heym', title: 'SSRF via /api/mcp/fetch-tools reaches local and private URLs (SSE and streamable-HTTP transports)', severity: 'High', cvss: '7.1', href: 'https://github.com/heymrun/heym/security/advisories/GHSA-jjvx-3wfc-p8hq', published: true },
  { id: 'GHSA-wmpc-m6g9-fwj8', date: 'Jul 5, 2026', project: 'weechat', title: 'Pre-auth memory leak in the relay-api handshake enables unauthenticated DoS', severity: 'High', cvss: '7.5', href: 'https://github.com/weechat/weechat/security/advisories/GHSA-wmpc-m6g9-fwj8', published: true },
  { id: 'GHSA-vxpw-x7j7-8723', date: 'Jul 4, 2026', project: 'heym', title: 'Missing role gate in team-member management lets any member alter the roster and reach shared credentials', severity: 'High', cvss: '8.1', href: 'https://github.com/heymrun/heym/security/advisories/GHSA-vxpw-x7j7-8723', published: true },
  { id: 'GHSA-5748-x76g-v68m', date: 'Jul 4, 2026', project: 'heym', title: 'Horizontal IDOR: template get-by-id skips the visibility check the list path enforces', severity: 'Medium', cvss: '6.5', href: 'https://github.com/heymrun/heym/security/advisories/GHSA-5748-x76g-v68m', published: true },
  { id: 'CVE-2026-54714', date: 'Jul 1, 2026', project: 'logto', title: 'XSS via unescaped RelayState in the SAML auto-submit form', severity: 'Medium', cvss: '6.1', href: 'https://github.com/logto-io/logto/security/advisories/GHSA-cpm5-w86q-w85f', published: true },
  { id: 'CVE-2026-54746', date: 'Jun 30, 2026', project: 'hatchet', title: 'Cross-tenant write and DoS via Dispatcher gRPC', severity: 'Medium', cvss: '6.4', href: 'https://github.com/hatchet-dev/hatchet/security/advisories/GHSA-8x7x-83cf-c3pg', published: true },
  { id: 'GHSA-rqx4-3f6q-3x2v', date: 'Jun 22, 2026', project: 'mockoon', title: 'Unauthenticated admin API + wildcard CORS enables secret theft', severity: 'High', cvss: '8.8', href: 'https://github.com/mockoon/mockoon/security/advisories/GHSA-rqx4-3f6q-3x2v', published: true },
  { id: 'PR-24739', date: 'Jun 22, 2026', project: 'n8n', title: 'Anonymous MCP OAuth DCR: rogue-client redirect URI + unenforced scope contract fixed with a redirect-URI allowlist and consent-screen trust check', severity: 'Medium', cvss: '', href: 'https://github.com/n8n-io/n8n/pull/24739', published: true },
  { id: 'GHSA-cgxm-vr2f-6fj8', date: 'Jun 19, 2026', project: 'parse-server', title: 'Denial of service via deeply nested query operators', severity: 'High', cvss: '8.7', href: 'https://github.com/parse-community/parse-server/security/advisories/GHSA-cgxm-vr2f-6fj8', published: true },
  { id: 'GHSA-5g3f-mq2c-j65v', date: 'Jun 18, 2026', project: 'readest', title: 'Unauthenticated SSRF with CORS bypass in the OPDS proxy', severity: 'Critical', cvss: '9.3', href: 'https://github.com/readest/readest/security/advisories/GHSA-5g3f-mq2c-j65v', published: true },
  { id: 'CVE-2026-48768', date: 'May 24, 2026', project: 'typebot.io', title: 'Unauthenticated arbitrary S3 object write via unsanitized filename', severity: 'Critical', cvss: '9.3', href: 'https://github.com/baptisteArno/typebot.io/security/advisories/GHSA-fp7x-6pqh-vhvf', published: true },
  { id: 'CVE-2026-47127', date: 'May 21, 2026', project: 'ghostfolio', title: 'Stripe subscription bypass', severity: 'Medium', cvss: '6.5', href: 'https://github.com/ghostfolio/ghostfolio/security/advisories/GHSA-j465-x2w3-wjj8', published: true },
  { id: 'GHSA-h669-rqwq-f598', date: 'May 20, 2026', project: 'tambo', title: 'SSRF in the URL validator (LLM, agent, and MCP URLs)', severity: 'Medium', cvss: '5.4', href: 'https://github.com/tambo-ai/tambo/security/advisories/GHSA-h669-rqwq-f598', published: true },
  { id: 'CVE-2026-45715', date: 'May 15, 2026', project: 'budibase', title: 'SSRF bypass via HTTP redirect in the REST datasource', severity: 'High', cvss: '7.7', href: 'https://github.com/Budibase/budibase/security/advisories/GHSA-fgqv-jh4g-pvg2', published: true },
  { id: 'GHSA-jw2w-wr3r-jp8w', date: 'May 11, 2026', project: 'argos', title: 'Anonymous cross-tenant build injection and status spoofing', severity: 'Critical', cvss: '9.3', href: 'https://github.com/argos-ci/argos/security/advisories/GHSA-jw2w-wr3r-jp8w', published: true },
  { id: 'CVE-2026-45297', date: 'May 8, 2026', project: 'openreplay', title: 'Cross-tenant IDOR on feature-flag and assist-stats routes', severity: 'Medium', cvss: '', href: 'https://github.com/openreplay/openreplay/security/advisories/GHSA-5m23-rcj4-cgjx', published: true },
  { id: 'CVE-2026-42572', date: 'May 6, 2026', project: 'hatchet', title: 'Cross-tenant information disclosure in listTasksByDAGIds', severity: 'Medium', cvss: '5.3', href: 'https://github.com/hatchet-dev/hatchet/security/advisories/GHSA-55gc-6fmc-fpx9', published: true },
  { id: 'CVE-2026-41318', date: 'Apr 15, 2026', project: 'anything-llm', title: 'Stored DOM XSS via prompt-injected chart caption', severity: 'Medium', cvss: '5.4', href: 'https://github.com/Mintplex-Labs/anything-llm/security/advisories/GHSA-4q6m-qh3w-9gf5', published: true },
  { id: 'CVE-2026-34449', date: 'Mar 31, 2026', project: 'siyuan', title: 'Cross-origin RCE via permissive CORS and snippet injection', severity: 'Critical', cvss: '9.6', href: 'https://github.com/siyuan-note/siyuan/security/advisories/GHSA-68p4-j234-43mv', published: true },
  { id: 'CVE-2026-33981', date: 'Mar 27, 2026', project: 'changedetection.io', title: 'Environment variable disclosure via the jq env builtin', severity: 'High', cvss: '', href: 'https://github.com/dgtlmoon/changedetection.io/security/advisories/GHSA-58r7-4wr5-hfx8', published: true },
  { id: 'PR-7772', date: 'Apr 27, 2026', project: 'tiptap', title: 'Stored XSS in @tiptap/static-renderer — missing HTML escaping in serializeAttrsToHTMLString() and text-node rendering', severity: 'Medium', cvss: '', href: 'https://github.com/ueberdosis/tiptap/pull/7772', published: true },

  // Reported findings awaiting public disclosure.
  { id: 'Reserved', date: '', project: 'nanoclaw', title: 'Pending disclosure', severity: 'Medium', cvss: '', href: '', published: false },
  { id: 'Reserved', date: '', project: 'nanoclaw', title: 'Pending disclosure', severity: 'High', cvss: '', href: '', published: false },
  { id: 'Reserved', date: '', project: 'hyperswitch', title: 'Pending disclosure', severity: 'Medium', cvss: '', href: '', published: false },
  { id: 'Reserved', date: '', project: 'litellm', title: 'Pending disclosure', severity: 'High', cvss: '', href: '', published: false },
  { id: 'Reserved', date: '', project: 'metabase', title: 'Pending disclosure', severity: 'High', cvss: '', href: '', published: false },
  { id: 'Reserved', date: '', project: 'cline', title: 'Pending disclosure', severity: 'High', cvss: '', href: '', published: false },
  { id: 'Reserved', date: '', project: 'mindsdb', title: 'Pending disclosure', severity: 'High', cvss: '', href: '', published: false },
  { id: 'Reserved', date: '', project: 'misoTTS', title: 'Pending disclosure', severity: 'Critical', cvss: '', href: '', published: false },
  { id: 'Reserved', date: '', project: 'tolgee-platform', title: 'Pending disclosure', severity: 'Medium', cvss: '', href: '', published: false },
  { id: 'Reserved', date: '', project: 'kavita', title: 'Pending disclosure', severity: 'High', cvss: '', href: '', published: false },
  { id: 'Reserved', date: '', project: 'hatchet', title: 'Pending disclosure', severity: 'High', cvss: '', href: '', published: false },
  { id: 'Reserved', date: '', project: 'pipecat', title: 'Pending disclosure', severity: 'Medium', cvss: '', href: '', published: false },
  { id: 'Reserved', date: '', project: 'khoj', title: 'Pending disclosure', severity: 'Critical', cvss: '', href: '', published: false },
];

const sevStyle: Record<Severity, string> = {
  Critical: 'border-red-500/40 bg-red-500/10 text-red-500 dark:text-red-400',
  High: 'border-orange-500/40 bg-orange-500/10 text-orange-600 dark:text-orange-400',
  Medium: 'border-yellow-500/40 bg-yellow-500/10 text-yellow-600 dark:text-yellow-500',
  Low: 'border-blue-500/40 bg-blue-500/10 text-blue-600 dark:text-blue-400',
};

// Full literal class names so Tailwind compiles them (constructed strings aren't detected).
const sevDot: Record<Severity, string> = {
  Critical: 'bg-red-500',
  High: 'bg-orange-500',
  Medium: 'bg-yellow-500',
  Low: 'bg-blue-500',
};

const sevOrder: Severity[] = ['Critical', 'High', 'Medium', 'Low'];

export default function ContributionsPage() {
  const { theme, mounted, toggleTheme, isAnimating, incomingTheme } = useTheme();
  const [showNavigation, setShowNavigation] = useState(true);
  const [tab, setTab] = useState<'security' | 'pr'>('security');

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse">Loading...</div>
      </div>
    );
  }

  const publishedFindings = securityFindings.filter((f) => f.published);
  const sevCounts = sevOrder.map((sev) => ({
    sev,
    count: publishedFindings.filter((f) => f.severity === sev).length,
  }));
  const pendingCount = securityFindings.length - publishedFindings.length;

  return (
    <div className="min-h-screen transition-colors duration-200">
      <ThemeWave isAnimating={isAnimating} incomingTheme={incomingTheme} />
      <Navigation
        isVisible={showNavigation}
        theme={theme}
        onClose={() => setShowNavigation(false)}
      />

      <main className="pl-0 md:pl-24">
        <div className="min-h-screen flex justify-center p-4 sm:p-6 pt-20 sm:pt-16">
          <div className="max-w-3xl w-full mx-auto px-4">
            <ThemeToggle onClick={toggleTheme} theme={theme} />

            <div className="mb-12">
              <div className="text-[11px] font-mono text-gray-400 dark:text-gray-600 mb-1">
                sajdakabir.me / oss-acc
              </div>
              <h1 className="text-sm font-medium text-gray-900 dark:text-gray-100">
                open source contributions
              </h1>
            </div>

            {/* Tabs: Security | Pull Requests */}
            <div className="mb-8 flex items-center gap-6 border-b border-gray-200 dark:border-gray-800">
              {([
                { key: 'security', label: 'Security', count: securityFindings.length },
                { key: 'pr', label: 'Pull Requests', count: mergedPRCount },
              ] as const).map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setTab(t.key)}
                  aria-selected={tab === t.key}
                  className={`-mb-px flex items-center gap-2 border-b-2 pb-2.5 pt-1 text-[11px] font-mono uppercase tracking-wide transition-colors ${
                    tab === t.key
                      ? 'border-gray-900 text-gray-900 dark:border-gray-100 dark:text-gray-100'
                      : 'border-transparent text-gray-400 hover:text-gray-600 dark:text-gray-600 dark:hover:text-gray-400'
                  }`}
                >
                  {t.label}
                  <span className="rounded bg-gray-100 px-1.5 py-0.5 text-[10px] text-gray-500 dark:bg-gray-800 dark:text-gray-400">
                    {t.count}
                  </span>
                </button>
              ))}
            </div>

            {/* Pull Requests — card list */}
            {tab === 'pr' && (
            <section className="mb-16">
              <div className="space-y-6">
                {contributions.map((project, index) => (
                  <div
                    key={index}
                    className="border-b border-gray-200 dark:border-gray-700 pb-5 last:border-b-0"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="flex items-center gap-2.5 text-lg font-semibold text-gray-900 dark:text-gray-100">
                        <OrgIcon owner={ownerFromUrl(project.prs[0].url)} name={project.name} />
                        {project.name}
                      </h3>
                      <span className="ml-4 text-xs text-gray-500 dark:text-gray-500 whitespace-nowrap">
                        {project.date}
                      </span>
                    </div>

                    <p className="text-[13px] leading-relaxed text-gray-600 dark:text-gray-400 mb-3">
                      {project.description}
                    </p>

                    <div className="flex flex-col gap-1.5">
                      {project.prs.map((pr, prIndex) => (
                        <Link
                          key={prIndex}
                          href={pr.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-[13px] text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 transition-colors group/link"
                        >
                          {/* git merge / PR icon */}
                          <svg className="w-3.5 h-3.5 shrink-0 text-purple-400 opacity-80 group-hover/link:opacity-100 transition-opacity" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M5.45 5.154A4.25 4.25 0 0 0 9.25 7.5h1.378a2.251 2.251 0 1 1 0 1.5H9.25A5.734 5.734 0 0 1 5 7.123v3.505a2.25 2.25 0 1 1-1.5 0V5.372a2.25 2.25 0 1 1 1.95-.218ZM4.25 13.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm8.5-4.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM5 3.25a.75.75 0 1 0 0 .005V3.25Z"/>
                          </svg>
                          <span className="group-hover/link:underline">{pr.title}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
            )}

            {/* Security — table */}
            {tab === 'security' && (
            <section className="mb-16">
              {/* Severity summary */}
              <div className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] text-gray-500 dark:text-gray-500">
                {sevCounts.map(({ sev, count }) => (
                  <span key={sev} className="inline-flex items-center gap-1.5">
                    <span className={`h-2 w-2 rounded-full ${sevDot[sev]}`} />
                    <span className="text-gray-700 dark:text-gray-300">{count}</span>
                    <span className="uppercase tracking-wide">{sev}</span>
                  </span>
                ))}
                <span className="ml-auto text-gray-400 dark:text-gray-600">
                  {publishedFindings.length} disclosed · {pendingCount} pending
                </span>
              </div>
              <div className="space-y-5">
                {securityFindings.map((f, i) => {
                  const pending = !f.published;
                  const clickable = !pending && !!f.href;

                  const card = (
                    <>
                      <div className="mb-2 flex items-start justify-between gap-4">
                        <h3 className="flex items-center gap-2 text-[15px] font-semibold text-gray-900 dark:text-gray-100">
                          <OrgIcon
                            owner={(f.href && ownerFromUrl(f.href)) || pendingOwners[f.project] || null}
                            name={f.project}
                          />
                          {f.project}
                        </h3>
                        <div className="flex shrink-0 items-center gap-2 whitespace-nowrap pt-0.5">
                          {f.severity && <span
                            className={`inline-block rounded border px-1.5 py-0.5 font-mono text-[10.5px] uppercase tracking-wide ${sevStyle[f.severity]}`}
                          >
                            {f.severity}
                          </span>}
                          {!pending && f.cvss && (
                            <span className="font-mono text-[11px] text-gray-400 dark:text-gray-600">
                              CVSS {f.cvss}
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="mb-2.5 text-[13px] leading-relaxed text-gray-600 dark:text-gray-400">
                        {pending ? (
                          <span className="italic text-gray-400 dark:text-gray-600">Pending disclosure</span>
                        ) : (
                          f.title
                        )}
                      </p>

                      <div className="flex items-center gap-2 font-mono text-[11px] text-gray-400 dark:text-gray-600">
                        <span className={pending ? 'italic' : ''}>{f.id}</span>
                        <span aria-hidden="true">·</span>
                        <span>{pending ? 'TBD' : f.date}</span>
                        {clickable && (
                          <svg
                            className="h-3 w-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M7 17 17 7M9 7h8v8" />
                          </svg>
                        )}
                      </div>
                    </>
                  );

                  const base =
                    'border-b border-gray-200 dark:border-gray-700 pb-5 last:border-b-0';

                  return clickable ? (
                    <div
                      key={`${f.id}-${f.project}-${i}`}
                      onClick={() => window.open(f.href, '_blank', 'noopener,noreferrer')}
                      className={`group cursor-pointer ${base}`}
                    >
                      {card}
                    </div>
                  ) : (
                    <div
                      key={`${f.id}-${f.project}-${i}`}
                      className={`${base} ${pending ? 'opacity-60' : ''}`}
                    >
                      {card}
                    </div>
                  );
                })}
              </div>
            </section>
            )}

            <Footer />
          </div>
        </div>
      </main>
    </div>
  );
}
