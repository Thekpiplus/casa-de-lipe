<?php
/**
 * Minimal read-only MCP server (Streamable HTTP, stateless JSON responses).
 * Data comes from site-data.json, generated at build time from src/data/site.ts.
 */

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version, Authorization');
header('Access-Control-Expose-Headers: Mcp-Session-Id, Mcp-Protocol-Version');
header('X-Robots-Tag: noindex');
header('Cache-Control: no-store');

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}
if ($method !== 'POST') {
    http_response_code(405);
    header('Allow: POST, OPTIONS');
    header('Content-Type: application/json');
    echo json_encode([
        'error' => 'This is an MCP endpoint (Streamable HTTP). Send JSON-RPC requests with POST.',
        'serverCard' => 'https://casadelipe.com/.well-known/mcp/server-card.json',
    ]);
    exit;
}

const SUPPORTED_VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];

$data = json_decode((string) @file_get_contents(__DIR__ . '/site-data.json'), true) ?: [];

function rpc_result($id, $result) {
    return ['jsonrpc' => '2.0', 'id' => $id, 'result' => $result];
}

function rpc_error($id, int $code, string $message) {
    return ['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => $code, 'message' => $message]];
}

function text_result($value, bool $isError = false) {
    $text = is_string($value) ? $value : json_encode($value, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    return ['content' => [['type' => 'text', 'text' => $text]], 'isError' => $isError];
}

function tool_defs(): array {
    $empty = ['type' => 'object', 'properties' => new stdClass()];
    $ro = ['readOnlyHint' => true, 'openWorldHint' => false];
    return [
        ['name' => 'get_resort_info', 'description' => 'Contact details (telephone, email, address), social profiles and booking engine URL for Casa De Lipe Pool Villa, Koh Lipe, Thailand.', 'inputSchema' => $empty, 'annotations' => $ro],
        ['name' => 'list_villas', 'description' => 'List all villa types with size, occupancy, bed type, amenities and page URL.', 'inputSchema' => $empty, 'annotations' => $ro],
        ['name' => 'get_villa', 'description' => 'Get full details of one villa by its slug (from list_villas).', 'inputSchema' => ['type' => 'object', 'properties' => ['slug' => ['type' => 'string', 'description' => 'Villa slug, e.g. honeymoon-oceanfront-villa-with-private-pool']], 'required' => ['slug']], 'annotations' => $ro],
        ['name' => 'list_dining', 'description' => 'Restaurants and bars at the resort with opening hours.', 'inputSchema' => $empty, 'annotations' => $ro],
        ['name' => 'list_experiences', 'description' => 'Guest experiences: kayaking, island tours, sunset catamaran and massage.', 'inputSchema' => $empty, 'annotations' => $ro],
        ['name' => 'list_weddings', 'description' => 'Wedding packages with capacity, highlights and ceremony inclusions.', 'inputSchema' => $empty, 'annotations' => $ro],
        ['name' => 'get_faqs', 'description' => 'Frequently asked questions: location, transfers, meal times, tours, weddings.', 'inputSchema' => $empty, 'annotations' => $ro],
        ['name' => 'build_booking_link', 'description' => 'Build a booking engine URL to check live availability and rates for given dates and guests.', 'inputSchema' => [
            'type' => 'object',
            'properties' => [
                'check_in' => ['type' => 'string', 'format' => 'date', 'description' => 'YYYY-MM-DD'],
                'check_out' => ['type' => 'string', 'format' => 'date', 'description' => 'YYYY-MM-DD'],
                'adults' => ['type' => 'integer', 'minimum' => 1, 'default' => 2],
                'children' => ['type' => 'integer', 'minimum' => 0, 'default' => 0],
                'rooms' => ['type' => 'integer', 'minimum' => 1, 'default' => 1],
                'language' => ['type' => 'string', 'enum' => ['en', 'th', 'zh_CN'], 'default' => 'en'],
            ],
            'required' => ['check_in', 'check_out'],
        ], 'annotations' => $ro],
    ];
}

function call_tool(string $name, array $args, array $data) {
    switch ($name) {
        case 'get_resort_info':
            return text_result($data['site'] ?? []);
        case 'list_villas':
            $keys = array_flip(['slug', 'name', 'size', 'type', 'guests', 'bed', 'summary', 'amenities', 'url']);
            return text_result(array_map(function ($v) use ($keys) {
                return array_intersect_key($v, $keys);
            }, $data['villas'] ?? []));
        case 'get_villa':
            foreach ($data['villas'] ?? [] as $v) {
                if (($v['slug'] ?? '') === ($args['slug'] ?? null)) return text_result($v);
            }
            return text_result('Unknown villa slug. Call list_villas for valid slugs.', true);
        case 'list_dining':
            return text_result($data['dining'] ?? []);
        case 'list_experiences':
            return text_result($data['experiences'] ?? []);
        case 'list_weddings':
            return text_result($data['weddings'] ?? []);
        case 'get_faqs':
            return text_result($data['faqs'] ?? []);
        case 'build_booking_link':
            $date = '/^\d{4}-\d{2}-\d{2}$/';
            $in = (string) ($args['check_in'] ?? '');
            $out = (string) ($args['check_out'] ?? '');
            if (!preg_match($date, $in) || !preg_match($date, $out) || $out <= $in) {
                return text_result('check_in and check_out must be YYYY-MM-DD dates, with check_out after check_in.', true);
            }
            $booking = $data['site']['booking'] ?? [];
            $lang = in_array($args['language'] ?? 'en', ['en', 'th', 'zh_CN'], true) ? ($args['language'] ?? 'en') : 'en';
            $query = http_build_query([
                'hotel_id' => $booking['hotelId'] ?? '5346',
                'language' => $lang,
                'check_in' => $in,
                'check_out' => $out,
                'chknoofroom' => max(1, (int) ($args['rooms'] ?? 1)),
                'total_adult' => max(1, (int) ($args['adults'] ?? 2)),
                'total_child' => max(0, (int) ($args['children'] ?? 0)),
            ]);
            return text_result(['booking_url' => ($booking['baseUrl'] ?? 'https://ibe.hoteliers.guru/ibe/search-room-rate') . '?' . $query]);
    }
    return null;
}

function handle(array $msg, array $data) {
    $id = $msg['id'] ?? null;
    $method = $msg['method'] ?? '';
    $params = is_array($msg['params'] ?? null) ? $msg['params'] : [];
    $isNotification = !array_key_exists('id', $msg);

    if ($isNotification) return null;

    switch ($method) {
        case 'initialize':
            $requested = $params['protocolVersion'] ?? '';
            return rpc_result($id, [
                'protocolVersion' => in_array($requested, SUPPORTED_VERSIONS, true) ? $requested : SUPPORTED_VERSIONS[0],
                'capabilities' => ['tools' => ['listChanged' => false]],
                'serverInfo' => ['name' => 'casadelipe', 'title' => 'Casa De Lipe Pool Villa', 'version' => '1.0.0'],
                'instructions' => 'Read-only information about Casa De Lipe Pool Villa on Koh Lipe, Thailand. Use build_booking_link to send guests to the booking engine.',
            ]);
        case 'ping':
            return rpc_result($id, new stdClass());
        case 'tools/list':
            return rpc_result($id, ['tools' => tool_defs()]);
        case 'tools/call':
            $args = is_array($params['arguments'] ?? null) ? $params['arguments'] : [];
            $result = call_tool((string) ($params['name'] ?? ''), $args, $data);
            return $result === null ? rpc_error($id, -32602, 'Unknown tool') : rpc_result($id, $result);
        case 'resources/list':
            return rpc_result($id, ['resources' => []]);
        case 'prompts/list':
            return rpc_result($id, ['prompts' => []]);
    }
    return rpc_error($id, -32601, 'Method not found');
}

$body = json_decode((string) file_get_contents('php://input'), true);
if (!is_array($body)) {
    http_response_code(400);
    header('Content-Type: application/json');
    echo json_encode(rpc_error(null, -32700, 'Parse error'));
    exit;
}

$isBatch = $body !== [] && array_keys($body) === range(0, count($body) - 1);
$responses = [];
foreach ($isBatch ? $body : [$body] as $msg) {
    $res = is_array($msg) ? handle($msg, $data) : rpc_error(null, -32600, 'Invalid Request');
    if ($res !== null) $responses[] = $res;
}

if (!$responses) {
    http_response_code(202);
    exit;
}

header('Content-Type: application/json');
echo json_encode($isBatch ? $responses : $responses[0], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
