qaqq11q21 1QAZ# Ibisobanuro bya Portfolio Backend

Iyi porogaramu ni REST API yo kubika no kuyobora blog n’abakoresha. Ikora kuri Express.js, PostgreSQL na Prisma, kandi ikoresha JWT kugira ngo isuzume abakoresha.

## 1. Gutangiza porogaramu

### `package.json`

- `npm start` itangira server isanzwe.
- `npm run dev` itangira server ifite Nodemon, rero ihindura code ikagaragazwa byihuse.
- Iyi porogaramu ikoresha Express, Prisma, PostgreSQL, Passport, JWT, bcrypt na dotenv.

### `src/server.js`

- Ihuza porogaramu na database ya PostgreSQL.
- Iyo database ihuye, itangira API kuri port `3000` cyangwa port iri muri `.env`.
- Iyo database itabonetse, porogaramu ihagarara kandi igasohora ubutumwa bw’ikosa.

### `src/app.js`

- Iteguye Express application.
- `express.json()` yemera JSON mu mubiri w’icyifuzo.
- `express.urlencoded()` yemera amaform.
- `passport.initialize()` itangira authentication.
- Ihuza routes za health, blog na authentication.
- Route itabonetse itanga 404.
- Error handler yihariye itanga amakosa mu buryo bw’umutekano.

Ku mukozi wa Postman, URL y’ingenzi ni:

```text
http://localhost:3000
```

## 2. API routes

### Health routes

- `GET /` — yemeza ko porogaramu iri gukora.
- `GET /api/health` — igenzura status ya API.
- `GET /api/health/db-health` — igenzura niba database ihujwe.

### Authentication routes

Ziri muri `src/routers/authRouter.js`:

- `POST /api/auth/register` — ikora account nshya.
- `POST /api/auth/login` — injiya user ihita igatanga JWT.
- `GET /api/auth/me` — isubiza current user, bisaba JWT.

### Blog routes

Ziri muri `src/routers/blogRouter.js`:

- `GET /api/blogs` — ibona blog zose.
- `GET /api/blogs?search=keyword` — ishakisha blog zifite keyword mu title.
- `GET /api/blogs/:id` — ibona blog imwe.
- `POST /api/blogs` — ikora blog nshya, bisaba JWT.
- `PUT /api/blogs/:id` — ihindura blog, bisaba JWT.
- `DELETE /api/blogs/:id` — ikuraho blog, bisaba JWT.

## 3. Controllers

### `src/controllers/authController.js`

- `register`:
  - Ifata name na email.
  - Ihindura email kugira ibe ay’inyuguti nto.
  - Igenzura niba account ibaho.
  - Ikomereza password na bcrypt.
  - Ikora user mu database, hanyuma igatanga JWT.
- `login`:
  - Ikoresha Passport Local Strategy.
  - Igenzura email na password.
  - Iyo byemejwe, igatanga JWT.
- `me`:
  - Isubiza user wasuzumwa n’JWT.

### `src/controllers/blogController.js`

- `getAllBlogs` ibona blog zose zishobora gushakishwa.
- `getBlogById` ibona blog imwe byerekana 404 niba itabonetse.
- `createBlog` ikora blog nshya ifite author ukoresheje user wa JWT.
- `updateBlog` ihindura amakuru ya blog.
- `deleteBlog` ikuraho blog.

Controller zose zishyira amakosa kuri `next(error)` kugira ngo error handler ayafate.

### `src/controllers/healthController.js`

- `getHealth` isubiza ko API ikora.
- `getDbHealth` ihamagaza Prisma na PostgreSQL kugira igenzure connection.

## 4. Validation middleware

### `src/middleware/validateRegister.js`

- Name ntikuba ubusa kandi ntirenga 50 inyuguti.
- Email ntikuba ubusa kandi igomba kugira format y’email.
- Password igomba kugira nibura 8 inyuguti.
- Inyandiko ziva ku validator zigera muri `req.body`.

### `src/middleware/validateLogin.js`

- Email na password byombi birakenewe.
- Email ihindurwa kuri format imwe kugira ngo ihura n’izo databse yakiriye.

### `src/middleware/validateBlog.js`

- Title na description birakenewe.
- Title ntirenga 150 inyuguti.

Iyo validation itashize, API isubiza status `400 Bad Request`.

## 5. Authentication na JWT

### `src/config/passport.js`

Ifite strategies ebyiri:

1. **Local Strategy**
   - Ikoreshwa kuri login.
   - Ishakisha user ukoresheje email.
   - Gereranya password yanditswe na password yihishijwe muri database.

2. **JWT Strategy**
   - Isoma JWT iri muri Bearer header.
   - Igenzura niba payload ifite id y’umukoresha.
   - Ishakisha user muri database.

### `src/helpers/generateToken.js`

Ikora JWT ifite id ya user, secret ya JWT n’igihe cyo kurangira. Iyo `JWT_SECRET` itashyizwe muri `.env`, itanga ikosa.

### `src/middleware/requireAuth.js`

Igenzura JWT kuri routes zigamije gushyira, guhindura cyangwa gusiba amakuru.

Mu Postman ukoresha:

```text
Authorization: Bearer <JWT_TOKEN>
```

## 6. Models na database

### `prisma/schema.prisma`

Sobanura structure ya database:

- `User`
  - `id`
  - `name`
  - `email` yihariye
  - `password`
  - `blogs`
  - `created_at`
  - `updated_at`
- `Blog`
  - `id`
  - `title`
  - `description`
  - `image_url`
  - `author_id`
  - `created_at`
  - `updated_at`

Blog na User bifitanye isano: blog imwe ishobora kugira author umwe, naho user ashobora kugira blog nyinshi.

### `src/config/prisma.js`

- Itangiza Prisma Client.
- Ihuza Prisma na PostgreSQL ukoresheje `DATABASE_URL`.

### `src/models/userModel.js`

- `findByEmail` ishakisha user ku email.
- `findById` ishakisha user ku id kandi ntikagarure password.
- `create` ikora user mushya kandi ntisubiza password mu gisubizo rusange.

### `src/models/blogModel.js`

- `getAll` ibona blog zose cyangwa igashakisha ku title.
- `findById` ibona blog imwe.
- `create` ikora blog nshya.
- `update` ihindura blog iriho.
- `remove` ikuraho blog.
- zose zishobora kuzana author w’blog.

## 7. Configuration na environment

### `src/config/env.js`

Ni file ishyira hamwe n’ibisobanuro bikoreshwa mu igenamiterere ry’porogaramu.
Itangiza `dotenv` kugira ngo isome imyirondoro iva muri file `.env`, hanyuma ishyire
agaciro ku `process.env`.

- `PORT`: umubare wa port Express ikoresha; isubira ku `3000` niba utahanzwe.
- `NODE_ENV`: uko porogaramu ikoresha (urugero, `development` cyangwa `production`);
  isubira kuri `development` niba utahazwe.
- `DATABASE_URL`: URL y’aho PostgreSQL iri n’ibimenyetso byo kwinjira.
- `JWT_SECRET`: ijambo ry’ibanga rikoreshwa mu gushyiraho no kugenzura JWT.
- `JWT_EXPIRES_IN`: igihe JWT igezeho; isubira kuri `1d` niba utahazwe.

Gukoresha iyi export bifasha code yose gukoresha amazina ya config umwe kandi
birinda gusoma `process.env` ahantu hatandukanye.

### `src/config/db.js`

Ikora PostgreSQL connection pool ukoresheje package `pg`.

- Isoma `DATABASE_URL` kugira ngo izi uko igomba guhuza na database.
- Igenzura niba URL iriho isobanura local database ku ijambo `localhost`.
- Iyo ari local, ntikoreshwa SSL.
- Ku database iri kure, ikoreshwa SSL ifite
  `rejectUnauthorized: false`.
- `Pool` ishobora kongeranya cyangwa kongera gukoresha isano na database aho
  gutangiza isano nshya buri buryo bwa SQL busabwa.

Iyi pool yoherezwa ukoresheje `module.exports = pool`, kandi ishobora gukoresha
`pool.query(...)` mu scripts cyangwa code yisanzwe ya SQL.

### `src/config/passport.js`

Iyi file igenzura authentication ikoresheje Passport.

**Local Strategy**

Ikoreshwa igihe umukoresha ashaka kwinjira ukoresheje email na password:

1. Ishakisha umukoresha muri database ukoresheje email.
2. Igabanya email ku nyuguti ntoya kandi ikuraho inyuguti z’imbere cyangwa inyuma
   zidakenewe.
3. Igereranya password yashyizwe n’password yihishijwe muri database ukoresheje
   `bcrypt.compare`.
4. Iyo ibyakoreshejwe bifite akamaro, isubiza umukoresha nta password.
   Iyo atari we, isubiza `Invalid email or password`.

**JWT Strategy**

Ikoreshwa ku routes zigamije kwemeza ko JWT iriho:

1. Ikura JWT muri `Authorization: Bearer <token>`.
2. Igenzura token ukoresheje `JWT_SECRET`.
3. Irekura `id` iri muri payload ya JWT.
4. Ishakisha umukoresha wa id muri database.
5. Iyo user ibonetse, isubiza user nta password; ahandi isubiza ko
   authentication yananiwe.

`session: false` bivuga ko iyi API itabika session muri memory, ahubwo ikoresha
JWT kuri buri request.

### `src/config/prisma.js`

Iyi file itangiza instance imwe ya Prisma ishyigikira PostgreSQL:

- Ihuza generated Prisma Client iri muri `src/generated/prisma`.
- Itangiza `PrismaPg` adapter ifite `DATABASE_URL`.
- Kora `PrismaClient` hamwe na adapter.
- Ikora export ya `prisma` kugira ngo models n’ibindi bicika byashobore kuyikoresha
  ukoresheje instance imwe.

### `prisma.config.js`

Ni configuration ya Prisma CLI, si ukoresha PrismaClient mu application.

- `dotenv/config` ishyiraho environment variables iva muri `.env`.
- `schema` yerekana aho schema y’imbere ya database iri:
  `prisma/schema.prisma`.
- `migrations.path` yerekana aho migrations zibitswe:
  `prisma/migrations`.
- `datasource.url` ikoresha `DATABASE_URL` mu buryo bikoreshwa n’amategeko ya
  Prisma CLI, nka migrations na introspection.

### `.env`

Ni file y’ibanga cyangwa y’ibiro, igomba kubikwa ku buryo budakandagira muri Git
kandi igomba kugira ibihingwa bikurikira:

```env
PORT=3000
DATABASE_URL=postgresql://user:password@localhost:5432/database_name
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=1d
NODE_ENV=development
```

## 8. Error handling

### `src/middleware/errorHandler.js`

- Ifata Prisma duplicate errors.
- Igihe email isanzwe iri muri database, igarura `409 Conflict`.
- Igarura status ya error cyangwa `500 Internal Server Error`.
- Mu buryo bwa development, ibika igice cy’error kuri console.
- Ntigarura password cyangwa amakuru asanzwe yihishe.

### `src/middleware/notFound.js`

Igarura `404` iyo route cyangwa URL itabonetse, ikagaragaza method na URL ukozweho.

## 9. Generator na migration

### `prisma/migrations`

Migrations ni amateka y’ibihindurwa bya database. Zifasha gushyira structure nshya ya tables muri PostgreSQL byivuye muri Prisma schema.

### `src/scripts/populatedb.js`

Iki script:

- Igira table ya blogs niba itabaho.
- Ikuraho blog z’icyitegererezo ziriho.
- Inyongera blog eshatu z’icyitegererezo.
- Ifunga PostgreSQL pool igihe irangije.

## 10. Inyandiko yo gukoresha muri Postman

### A. Gukora account

```http
POST http://localhost:3000/api/auth/register
Content-Type: application/json
```

Body:

```json
{
  "name": "Frank",
  "email": "frank@example.com",
  "password": "12345678"
}
```

Igisubizo kirimo:

- Umukoresha waremwe.
- JWT token.

### B. Kwinjira

```http
POST http://localhost:3000/api/auth/login
Content-Type: application/json
```

Body:

```json
{
  "email": "frank@example.com",
  "password": "12345678"
}
```

Uba umaze kubona `token`. Ujye muri **Authorization** ya Postman, uhitemo **Bearer Token**, hanyuma ushyiremo token.

### C. Kureba user winjiye

```http
GET http://localhost:3000/api/auth/me
Authorization: Bearer <token>
```

### D. Kureba blog zose

```http
GET http://localhost:3000/api/blogs
```

Gushakisha:

```http
GET http://localhost:3000/api/blogs?search=Node
```

### E. Kureba blog imwe

```http
GET http://localhost:3000/api/blogs/1
```

### F. Kurema blog

```http
POST http://localhost:3000/api/blogs
Authorization: Bearer <token>
Content-Type: application/json
```

Body:

```json
{
  "title": "Postman API Test",
  "description": "Testing my portfolio backend",
  "image_url": "https://example.com/image.jpg"
}
```

### G. Guhindura blog

```http
PUT http://localhost:3000/api/blogs/1
Authorization: Bearer <token>
Content-Type: application/json
```

Body:

```json
{
  "title": "Updated title",
  "description": "Updated description",
  "image_url": "https://example.com/new-image.jpg"
}
```

### H. Gusiba blog

```http
DELETE http://localhost:3000/api/blogs/1
Authorization: Bearer <token>
```

## 11. Status codes zikunze gukoreshwa

- `200 OK` — icyifuzo cyagenze neza.
- `201 Created` — user cyangwa blog byaremwe.
- `400 Bad Request` — validation itashize.
- `401 Unauthorized` — token ntiriho, yarangije cyangwa yemejwe nabi.
- `404 Not Found` — blog cyangwa route ntibonetse.
- `409 Conflict` — email cyangwa ikindi cyihariye gisanzwe kiriho.
- `500 Internal Server Error` — amakosa ya server cyangwa database.

## 12. Uko ibyifashishwa bikurikirana

Imwe muri routes zifite authentication ikurikira uru rutonde:

1. Postman yohereza request kuri route.
2. Express ihindura JSON no gushyira data muri `req.body`.
3. Validation igenzura amakuru.
4. JWT middleware isuzuma token.
5. Controller ikora ubusabe.
6. Model/Prisma ikorana na PostgreSQL.
7. API isubiza JSON yasabwe n’umwirondoro w’amakosa cyangwa intsinzi.
