#!/usr/bin/env bash
# Exercise rateLimitCreate against local Next.js (see app/docker/README.md).
set -euo pipefail

DIRECT="${DIRECT_URL:-http://127.0.0.1:3000}"
NAIVE="${NAIVE_PROXY_URL:-http://127.0.0.1:8081}"
SPOOF_IP="${SPOOF_IP:-203.0.113.99}"

post_contact() {
  local base="$1"
  local xff="$2"
  local n="$3"
  local email="rate-test-${n}-$(date +%s)@example.com"
  local body
  body=$(printf '{"firstName":"Rate","lastName":"Test","email":"%s","message":"rate limit probe %s","honeypot":""}' "$email" "$n")
  local -a curl_args=(-sS -w '\n%{http_code}' -X POST "${base}/api/contact-submissions" -H 'Content-Type: application/json' -d "$body")
  if [[ -n "$xff" ]]; then
    curl_args+=(-H "X-Forwarded-For: ${xff}")
  fi
  local out code body_out
  out=$(curl "${curl_args[@]}") || return 1
  code=$(echo "$out" | tail -n1)
  body_out=$(echo "$out" | sed '$d')
  printf '  POST #%s -> HTTP %s %s\n' "$n" "$code" "$(echo "$body_out" | tr '\n' ' ' | head -c 100)"
  echo "$code"
}

echo "=== Rate limit local verification ==="
echo "Direct:      ${DIRECT}"
echo "Naive proxy: ${NAIVE}"
echo "Spoof IP:    ${SPOOF_IP}"
echo

echo "1) Direct to Next.js (expect fail-open: all HTTP 200/201)"
for i in 1 2 3 4; do
  post_contact "$DIRECT" "" "$i" >/dev/null
done
echo

echo "2) Naive proxy + fixed spoofed X-Forwarded-For (expect 4th rejected)"
fourth_code=""
for i in 1 2 3 4; do
  code=$(post_contact "$NAIVE" "$SPOOF_IP" "$i")
  if [[ "$i" -eq 4 ]]; then fourth_code=$code; fi
done
if [[ "$fourth_code" == "200" || "$fourth_code" == "201" ]]; then
  echo "  WARN: 4th request still succeeded — is nginx-naive up? Is dev server bound to 0.0.0.0?"
else
  echo "  OK: 4th request HTTP ${fourth_code} (rate limit engaged)."
fi
echo

echo "3) Naive proxy + rotating spoof IP (expect all succeed — bypass pattern)"
for i in 1 2 3 4; do
  post_contact "$NAIVE" "203.0.113.${i}" "$i" >/dev/null
done
echo "  Done (each IP below limit)."
echo
echo "Check Payload admin → Contact Submissions → ipAddress."