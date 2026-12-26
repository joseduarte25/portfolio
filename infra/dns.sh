#!/usr/bin/env bash
# Crea/actualiza (UPSERT, idempotente) los registros DNS de jrduarte.dev
# en Route 53 para apuntar a GitHub Pages.
# Uso: ./infra/dns.sh   (requiere AWS CLI con credenciales de la cuenta del Proyecto)
set -euo pipefail

DOMAIN="jrduarte.dev"
GH_USER="joseduarte25"
ZONE_ID="$(aws route53 list-hosted-zones-by-name --dns-name "$DOMAIN" \
  --query "HostedZones[?Name=='${DOMAIN}.'].Id" --output text | sed 's#/hostedzone/##')"
[ -n "$ZONE_ID" ] || { echo "No se encontró la zona de $DOMAIN" >&2; exit 1; }

# IPs oficiales de GitHub Pages:
# https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site
CHANGES=$(cat <<JSON
{
  "Comment": "jrduarte.dev -> GitHub Pages",
  "Changes": [
    {"Action":"UPSERT","ResourceRecordSet":{"Name":"${DOMAIN}.","Type":"A","TTL":3600,
      "ResourceRecords":[{"Value":"185.199.108.153"},{"Value":"185.199.109.153"},
                         {"Value":"185.199.110.153"},{"Value":"185.199.111.153"}]}},
    {"Action":"UPSERT","ResourceRecordSet":{"Name":"${DOMAIN}.","Type":"AAAA","TTL":3600,
      "ResourceRecords":[{"Value":"2606:50c0:8000::153"},{"Value":"2606:50c0:8001::153"},
                         {"Value":"2606:50c0:8002::153"},{"Value":"2606:50c0:8003::153"}]}},
    {"Action":"UPSERT","ResourceRecordSet":{"Name":"www.${DOMAIN}.","Type":"CNAME","TTL":3600,
      "ResourceRecords":[{"Value":"${GH_USER}.github.io"}]}}
  ]
}
JSON
)

CHANGE_ID=$(aws route53 change-resource-record-sets --hosted-zone-id "$ZONE_ID" \
  --change-batch "$CHANGES" --query ChangeInfo.Id --output text)
echo "Cambio enviado: $CHANGE_ID — esperando propagación en Route 53..."
aws route53 wait resource-record-sets-changed --id "$CHANGE_ID"
echo "Listo. Registros de $DOMAIN apuntando a GitHub Pages."
