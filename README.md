# Fullstack Institut

Projecte docent de full-stack amb un backend Express + PostgreSQL i un frontend que l'alumnat ha d'implementar. El backend inclou alumnes, professors, mòduls, matrícules, notes, autenticació amb JWT i redireccions segons el rol.

## Requisits

- Node.js 20 o superior i npm.
- Docker i Docker Compose per a PostgreSQL 17. També es pot fer servir una instància PostgreSQL pròpia.
- VS Code amb l'extensió Live Server per al frontend.

## Posada en marxa

Des de la carpeta on has descomprimit el projecte, copia el fitxer de configuració i ajusta'l si cal:

```bash
cp backend-express/.env.example backend-express/.env
```

Instal·la dependències, arrenca la base de dades i el servidor:

```bash
cd backend-express
npm install
docker compose up -d db
npm start
```

El servidor queda a `http://localhost:3000`. En una base de dades nova, Docker executa automàticament `db/init/01-init.sql`, que crea les taules i les dades de prova. Si ja tens un volum amb dades, aplica l'script manualment:

```bash
docker compose exec -T db psql -v ON_ERROR_STOP=1 -U postgres -d escola < db/init/01-init.sql
```

Per reiniciar la base de dades des de zero:

```bash
docker compose down -v
docker compose up -d db
```

El fitxer `.env` no es puja a Git. La variable `FRONTEND_URL` ha de coincidir amb l'URL on serveixis el frontend; per defecte és `http://localhost:5500/frontend`.

## Frontend

A la rama `backend`, l'alumnat ha de crear els fitxers `frontend/login.html`, `frontend/notes.html` i `frontend/avaluacio.html`, o els que decideixi, i fer-hi peticions a l'API.

A la rama `frontend-solucio` hi ha una solució completa:

```bash
git checkout frontend-solucio
```

Obre `frontend/login.html` amb Live Server de manera que l'URL sigui `http://localhost:5500/frontend/login.html`. Si el teu Live Server serveix la carpeta `frontend/` com a arrel, canvia `FRONTEND_URL` a `http://localhost:5500`.

## Usuaris de prova

Contrasenya per a tots: `1234`.

- Alumnes: `alumne@escola.test`, `pau@escola.test`, `joan@escola.test`.
- Professors: `laura@escola.test`, `jordi@escola.test`.

En fer login amb l'API, la resposta inclou el token JWT, el perfil i la pàgina de destinació segons el rol. També hi ha redireccions des del backend: `POST /auth/login`, `GET /panel`, `GET /login` i `GET /logout`.

## API

Públiques:

- `GET /`
- `GET /alumnes`, `GET /alumnes/:id`, `POST /alumnes`
- `GET /cursos`

Autenticació:

- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/auth/logout`

Protegides amb `Authorization: Bearer <token>` o amb la cookie `token`:

- `GET /api/moduls`: mòduls de l'usuari autenticat.
- `GET /api/notes/me`: notes de l'alumne o notes assignades pel professor.
- `GET /api/notes/me/alumnes`: alumnes del professor.
- `GET /api/notes/alumnes/:id`: notes d'un alumne; un alumne només pot veure les seues.
- `PUT /api/notes/alumnes/:alumneId/moduls/:modulId`: puntuar amb `{ "valor": 8.5, "comentari": "..." }`.

## Estructura

- `backend-express/db/init/01-init.sql`: esquema i dades de prova.
- `backend-express/src/routes`: rutes HTTP.
- `backend-express/src/controllers`, `services`, `models`, `views`: separació per capes.
- `backend-express/src/middlewares/auth.middleware.js`: autenticació, autorització i redireccions.
- `backend-express/src/utils/jwt.js`: signatura i verificació de JWT.
- `backend-express/peticions.http`: exemples de peticions.

## Publicar a GitHub

Si ja tens el repositori clonat i vols pujar les dues rames:

```bash
git remote add origin https://github.com/ferrancunyatEljust/fullstack_intitut.git
git push -u origin backend
git push -u origin frontend-solucio
```

Si el repositori encara no existeix, crea'l buit a GitHub i executa els mateixos comandos després de fer els commits locals.
