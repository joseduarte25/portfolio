# Arquitectura

## Diagrama

```
Visitante
   │  https://jrduarte.dev   (o www.jrduarte.dev → redirige a jrduarte.dev)
   ▼
Amazon Route 53  ── zona pública jrduarte.dev (cuenta AWS "New Project")
   │  A / AAAA  → IPs de GitHub Pages
   │  CNAME www → joseduarte25.github.io
   ▼
GitHub Pages  ── repositorio joseduarte25/portfolio, carpeta site/
   │  Certificado HTTPS de Let's Encrypt (lo gestiona y renueva GitHub)
   ▼
index.html, CSS, imágenes
```

## Registros DNS (Route 53)

| Nombre | Tipo | Valor |
|---|---|---|
| `jrduarte.dev` | A | 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 |
| `jrduarte.dev` | AAAA | 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153 |
| `www.jrduarte.dev` | CNAME | joseduarte25.github.io |
| `jrduarte.dev` | NS / SOA | Gestionados por Route 53 (no tocar) |

Se crean y actualizan con `infra/dns.sh`.

## Por qué esta arquitectura

1. **Coste mínimo.** GitHub Pages es gratis. Solo se paga la zona de Route 53 ($0.50/mes),
   cubierta por los créditos del plan gratuito de AWS.
2. **Restricción de la cuenta AWS.** La cuenta "New Project" es un *Proyecto* de AWS en plan
   gratuito. AWS le aplica una política de organización (SCP) que **bloquea** S3, Lightsail,
   EC2, Lambda, API Gateway, Amplify, SES, CloudFormation, DynamoDB, entre otros.
   Solo permite servicios de red/borde: Route 53, CloudFront, ACM, IAM, Budgets.
   Como ningún servicio de almacenamiento está permitido, los archivos se alojan en GitHub Pages
   y AWS se usa solo para el DNS.
3. **Sin servidores que mantener.** Sitio estático: sin parches, sin bases de datos.
4. **HTTPS obligatorio.** El dominio `.dev` está en la lista HSTS preload de los navegadores,
   que siempre fuerzan HTTPS. GitHub Pages emite y renueva el certificado automáticamente.

## Funcionalidades previstas (sin backend propio)

| Función | Solución | Coste |
|---|---|---|
| Formulario de contacto | Servicio externo (Web3Forms / Formspree), envía al correo | Gratis |
| WhatsApp | Enlace `https://wa.me/<número>?text=<mensaje>` | Gratis |

Lambda y SES están bloqueados en la cuenta del Proyecto, por eso el formulario usa un servicio externo.

## Plan de AWS y créditos

- La cuenta del Proyecto está en el **plan Free** de AWS: el consumo se descuenta de los créditos
  y **no se cobra a la tarjeta**.
- Al agotarse los créditos o al llegar la fecha de fin del plan, AWS **pausa** la cuenta hasta
  pasar al plan de pago. Si eso ocurre, **el DNS deja de funcionar y la web cae**.
  Antes de esa fecha hay que: pasar a plan de pago, o mover la zona DNS a otro proveedor
  (ver OPERACIONES.md → "Migrar el DNS").
