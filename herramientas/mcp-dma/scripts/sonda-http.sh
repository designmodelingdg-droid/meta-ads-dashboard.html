#!/usr/bin/env bash
# Sonda sin SDK: habla JSON-RPC crudo con el servidor, como lo haría cualquier
# cliente MCP por Streamable HTTP. Uso: scripts/sonda-http.sh [URL]   (por defecto levanta uno local)
set -euo pipefail
cd "$(dirname "$0")/.."
URL="${1:-}"
if [ -z "$URL" ]; then
  PORT=8799 node server.js >/dev/null 2>&1 & PID=$!
  trap 'kill $PID' EXIT
  URL=http://127.0.0.1:8799/mcp
  for i in $(seq 1 50); do curl -s -o /dev/null "${URL%/mcp}/salud" && break; sleep 0.1; done
fi
pide() { curl -s -X POST "$URL" -H 'Content-Type: application/json' -H 'Accept: application/json, text/event-stream' -H 'MCP-Protocol-Version: 2025-06-18' -d "$1"; }
echo "== initialize";  pide '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"sonda","version":"1"}}}' | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{const r=JSON.parse(s).result;console.log(r.serverInfo.name, r.serverInfo.version, "· protocolo", r.protocolVersion)})'
echo "== tools/list";  pide '{"jsonrpc":"2.0","id":2,"method":"tools/list"}' | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>console.log(JSON.parse(s).result.tools.map(t=>t.name).join(", ")))'
echo "== listar_guias (planos)"; pide '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"listar_guias","arguments":{"bloque":"planos"}}}' | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>console.log(JSON.parse(s).result.content[0].text))'
echo "== buscar_guias";  pide '{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"buscar_guias","arguments":{"consulta":"cajetin escala laminas revit","limite":2}}}' | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>console.log(JSON.parse(s).result.content[0].text))'
echo "== obtener_guia"; pide '{"jsonrpc":"2.0","id":5,"method":"tools/call","params":{"name":"obtener_guia","arguments":{"id":"combinaciones-de-carga"}}}' | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{const t=JSON.parse(s).result.content[0].text;console.log(t.split("\n").slice(0,4).join("\n"),"\n… (",t.length,"caracteres )")})'
echo "== GET /mcp (debe ser 405)"; curl -s -o /dev/null -w '%{http_code}\n' "$URL"
