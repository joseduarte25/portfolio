# Operaciones

## Requisitos

- `git` y GitHub CLI (`gh`) autenticado como `joseduarte25`.
- AWS CLI configurada con credenciales de la cuenta del Proyecto (solo para cambios de DNS).

## Publicar cambios en la web

```bash
git add site
git commit -m "Describe el cambio"
git push
```

El workflow `.github/workflows/pages.yml` publica `site/` automáticamente (solo se ejecuta
cuando cambia `site/` o el propio workflow). Seguir el despliegue:

```bash
gh run list --limit 3
gh run watch            # espera al despliegue en curso
```

Desplegar manualmente sin cambios: `gh workflow run pages.yml`.

## Editar el contenido

| Qué cambiar | Dónde |
|---|---|
| Textos, experiencia, proyectos | `site/index.html` |
| Colores de los temas | `site/css/styles.css` → bloques `[data-theme="dark"]` y `[data-theme="light"]` |
| Número de WhatsApp y mensaje por defecto | `site/js/main.js` → `WHATSAPP` y `WA_DEFAULT_MSG` (y los `href` de `wa.me` en el HTML) |
| Frases del efecto de escritura | `site/js/main.js` → `roles` |
| Foto | `site/img/jose-duarte-{400,720}.{jpg,webp}` (proporción 8:9) |
| CV | Reemplazar `site/cv/jose-duarte-cv.pdf` (mismo nombre) |

Probar en local antes de publicar: `cd site && python3 -m http.server 8000`.

## Activar el envío por correo (Web3Forms)

1. Entrar en https://web3forms.com, escribir el correo donde quieres recibir los mensajes y copiar el *Access Key*.
2. En `site/index.html`, pegarla en `<input type="hidden" name="access_key" value="">`.
3. `git push`. Desde ese momento el formulario envía al correo; si falla, sugiere WhatsApp.

## Verificar que todo funciona

```bash
dig +short A jrduarte.dev              # IPs 185.199.10x.153
dig +short CNAME www.jrduarte.dev      # joseduarte25.github.io.
curl -sI https://jrduarte.dev | head -1          # HTTP/2 200
curl -sI https://www.jrduarte.dev | grep -i location   # → https://jrduarte.dev/
gh api repos/joseduarte25/portfolio/pages \
  --jq '{cname, https_enforced, cert: .https_certificate.state}'
```

## Rehacer los registros DNS

```bash
./infra/dns.sh
```

Es idempotente (UPSERT): se puede ejecutar las veces que haga falta.

## Revisar el consumo de créditos de AWS

```bash
aws freetier get-account-plan-state \
  --query '{plan:accountPlanType, creditos:accountPlanRemainingCredits.amount, vence:accountPlanExpirationDate}'
```

## Problemas frecuentes

| Síntoma | Causa probable | Solución |
|---|---|---|
| La web muestra 404 de GitHub | Falta `site/CNAME` o el dominio se borró en *Settings → Pages* | Restaurar `site/CNAME` con `jrduarte.dev` y hacer push |
| Error de certificado | GitHub aún no emitió el certificado tras un cambio de DNS | Esperar hasta 24 h; comprobar con el `gh api` de arriba |
| El dominio no resuelve | Registros borrados o cuenta AWS pausada | `./infra/dns.sh`; revisar el estado del plan de AWS |
| El despliegue falla | Error en el workflow | `gh run view --log-failed` |

## Migrar el DNS (si la cuenta AWS se pausa o se cierra)

1. Crear la zona en el nuevo proveedor (otra cuenta AWS, Cloudflare, etc.).
2. Copiar los registros A, AAAA y CNAME de `docs/ARQUITECTURA.md`.
3. En el **registrador** del dominio, cambiar los nameservers por los del nuevo proveedor.
4. GitHub Pages no necesita cambios.
