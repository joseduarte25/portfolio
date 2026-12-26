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
│   ├── index.html
│   ├── CNAME                  # Dominio personalizado para GitHub Pages
│   └── .nojekyll              # Sirve los archivos tal cual, sin Jekyll
├── .github/workflows/pages.yml  # Despliega site/ a GitHub Pages
├── infra/
│   └── dns.sh                 # Registros DNS en Route 53 (idempotente)
└── docs/
    ├── ARQUITECTURA.md        # Cómo está montado y por qué
    └── OPERACIONES.md         # Cómo actualizar, verificar y resolver problemas
```

## Actualizar la web

```bash
# editar archivos en site/
git add site && git commit -m "Actualiza portfolio" && git push
```

En 1–2 minutos los cambios están en https://jrduarte.dev.

Más detalles en [docs/ARQUITECTURA.md](docs/ARQUITECTURA.md) y [docs/OPERACIONES.md](docs/OPERACIONES.md).
