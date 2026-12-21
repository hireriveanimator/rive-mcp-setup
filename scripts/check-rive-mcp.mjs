// check-rive-mcp.mjs
// Checks that the Rive desktop Editor's MCP server is running and lists its tools.
// Usage: node scripts/check-rive-mcp.mjs   (Node 18+, no dependencies)

const MCP_URL = process.env.RIVE_MCP_URL ?? 'http://127.0.0.1:9791/mcp';

let sessionId;
let protocolVersion;
let nextId = 1;

// Sends one JSON-RPC message over MCP's Streamable HTTP transport.
async function send(method, params, isNotification = false) {
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json, text/event-stream',
  };
  if (sessionId) headers['Mcp-Session-Id'] = sessionId;
  if (protocolVersion) headers['MCP-Protocol-Version'] = protocolVersion;

  const id = isNotification ? undefined : nextId++;
  const res = await fetch(MCP_URL, {
    method: 'POST',
    headers,
    body: JSON.stringify({ jsonrpc: '2.0', id, method, params }),
    signal: AbortSignal.timeout(15000),
  });

  sessionId = res.headers.get('mcp-session-id') ?? sessionId;
  if (isNotification) return null;
  if (!res.ok) throw new Error(`${method}: HTTP ${res.status}`);

  const text = await res.text();
  const type = res.headers.get('content-type') ?? '';
  const messages = type.includes('text/event-stream')
    ? text
        .split(/\r?\n\r?\n/)
        .map((event) =>
          event
            .split(/\r?\n/)
            .filter((line) => line.startsWith('data:'))
            .map((line) => line.slice(5).trimStart())
            .join('\n'),
        )
        .filter(Boolean)
        .map((data) => JSON.parse(data))
    : [JSON.parse(text)];

  const reply = messages.find((m) => m.id === id);
  if (!reply) throw new Error(`${method}: no reply from the server`);
  if (reply.error) throw new Error(`${method}: ${reply.error.message}`);
  return reply.result;
}

try {
  const init = await send('initialize', {
    protocolVersion: '2025-06-18',
    capabilities: {},
    clientInfo: { name: 'check-rive-mcp', version: '1.0.0' },
  });
  protocolVersion = init.protocolVersion;
  const server = init.serverInfo ?? {};
  console.log(`Connected: ${server.name ?? 'MCP server'} ${server.version ?? ''} (protocol ${protocolVersion})`);

  await send('notifications/initialized', undefined, true);

  // tools/list can be paginated, so follow nextCursor until it runs out.
  const tools = [];
  let cursor;
  do {
    const page = await send('tools/list', cursor ? { cursor } : {});
    tools.push(...page.tools);
    cursor = page.nextCursor;
  } while (cursor);

  console.log(`\n${tools.length} tools:\n`);
  for (const tool of tools.sort((a, b) => a.name.localeCompare(b.name))) {
    const firstLine = (tool.description ?? '').split('\n')[0];
    console.log(`- ${tool.name}${firstLine ? `: ${firstLine}` : ''}`);
  }
} catch (err) {
  if (err.cause?.code === 'ECONNREFUSED') {
    console.error(`Nothing is listening on ${MCP_URL}.`);
    console.error('Open the Rive desktop app (macOS or Windows), open a file, then run this again.');
  } else {
    console.error(err.message);
  }
  process.exit(1);
}
