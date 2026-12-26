# jrduarte.dev — Portfolio

Portfolio personal de una sola página, publicado en **https://jrduarte.dev**.

| | |
|---|---|
| **Alojamiento** | GitHub Pages (gratis, HTTPS con Let's Encrypt) |
| **DNS** | Amazon Route 53 (cuenta AWS del Proyecto, pagado con créditos) |
| **Despliegue** | Automático con GitHub Actions al hacer `git push` a `main` |
| **Costo** | ~$0.50/mes (zona de Route 53) + renovación anual del dominio |

## Estructura

```
.
├── site/                      # Lo que se publica (la web)
│   ├── index.html             # Contenido (una sola página)
│   ├── css/styles.css         # Estilos, tema oscuro + claro
│   ├── js/main.js             # Interactividad (sin dependencias)
│   ├── img/                   # Foto, favicon, imagen para redes
│   ├── cv/jose-duarte-cv.pdf  # Currículum descargable
│   ├── CNAME                  # Dominio personalizado para GitHub Pages
│   └── .nojekyll              # Sirve los archivos tal cual, sin Jekyll
├── .github/workflows/pages.yml  # Despliega site/ a GitHub Pages
├── infra/
│   └── dns.sh                 # Registros DNS en Route 53 (idempotente)
└── docs/
    ├── ARQUITECTURA.md        # Cómo está montado y por qué
    └── OPERACIONES.md         # Cómo actualizar, verificar y resolver problemas
```

## Tecnología

HTML5, CSS3 y JavaScript puro (sin frameworks, sin `npm`, sin compilación).
Los logos de tecnologías se cargan de [Simple Icons](https://simpleicons.org) (CDN).

## Ver la web en local

```bash
cd site && python3 -m http.server 8000   # abrir http://localhost:8000
```

## Actualizar la web

```bash
# editar archivos en site/
git add site && git commit -m "Actualiza portfolio" && git push
```

En 1–2 minutos los cambios están en https://jrduarte.dev.

Más detalles en [docs/ARQUITECTURA.md](docs/ARQUITECTURA.md) y [docs/OPERACIONES.md](docs/OPERACIONES.md).
