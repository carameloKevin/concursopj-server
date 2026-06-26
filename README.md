# MEV Server

Servidor REST construido con Node.js, Express, Knex, TypeScript y SQLite3. Expone la API de la Mesa de Entradas Virtual (MEV).

---

## Requisitos previos

- Node.js >= 20
- npm >= 10

No es necesario instalar SQLite por separado; el proyecto usa `better-sqlite3`.

---

## Instalacion

Clonar el repositorio e instalar las dependencias:

```bash
git clone <url-del-repositorio>
cd mev-server
npm install
```

---

## Configuracion

El servidor lee su configuracion desde un archivo `.env` en la raiz del proyecto. Este archivo no se incluye en el repositorio (esta en `.gitignore`), asi que hay que crearlo manualmente antes de ejecutar el servidor.

### Crear el archivo `.env`

Desde la raiz del proyecto (`mev-server`), crea el archivo con las variables de entorno para desarrollo local.

**Opcion 1 — desde la terminal (Linux, macOS o Git Bash en Windows):**

```bash
cat > .env << 'EOF'
PORT=9100
NODE_ENV=development
EOF
```

**Opcion 2 — manualmente:** crea un archivo llamado `.env` en la raiz del proyecto y copia el siguiente contenido:

```env
PORT=9100
NODE_ENV=development
```

### Valores para desarrollo local

| Variable | Valor local | Descripcion |
|----------|-------------|-------------|
| `PORT` | `9100` | Puerto en el que escucha el servidor (`http://localhost:9100`) |
| `NODE_ENV` | `development` | Entorno de ejecucion |

Los scripts `dev`, `start` y `start:dev` cargan automaticamente este archivo mediante `--env-file=.env`.

Si tambien vas a levantar el frontend, crea un `.env` equivalente en el repositorio del cliente (`mev-client`) con:

```env
VITE_SERVER_URL=http://localhost:9100
```

Ese valor debe coincidir con el `PORT` del backend.

---

## Inicializar la base de datos

Antes de arrancar el servidor por primera vez, hay que crear la base de datos SQLite con el esquema y los datos de demostracion:

```bash
npm run db:seed
```

Este comando:

1. Elimina el archivo `src/database/database.db` si ya existe.
2. Crea las tablas e inserta los datos mock definidos en `src/database/database.config.ts`.

La base de datos resultante se guarda en:

```
src/database/database.db
```

### Regenerar los datos desde cero

Si necesitas resetear la base de datos en cualquier momento:

```bash
npm run db:seed
```

---

## Ejecutar el servidor

Modo desarrollo (con recarga automatica):

```bash
npm run dev
```

El servidor queda disponible en:

```
http://localhost:9100
```

Documentacion Swagger:

```
http://localhost:9100/documentation
```

### Modo produccion (compilado)

Para ejecutar la version compilada con PM2:

```bash
npm run build:ts
npm run start
```

---

## Ejecutar el proyecto completo (backend + frontend)

1. En este repositorio (`mev-server`):
   - `npm install`
   - Configurar `.env` con `PORT=9100`
   - `npm run db:seed`
   - `npm run dev`
2. En el repositorio del cliente (`mev-client`):
   - `npm install`
   - Configurar `.env` con `VITE_SERVER_URL=http://localhost:9100`
   - `npm run dev`
3. Abrir en el navegador: `http://localhost:9000/mev-client`

---

## Base de datos

### Ubicacion de archivos

| Archivo | Descripcion |
|---------|-------------|
| `src/database/database.db` | Base SQLite en uso |
| `src/database/database.config.ts` | Esquema y datos mock |
| `src/database/db-init.ts` | Script de inicializacion (`npm run db:seed`) |

### Tablas

| Tabla | Contenido demo |
|-------|----------------|
| `personas` | 12 personas con DNI, nombre y apellido |
| `ciudades` | Neuquen, Zapala, Junin de los Andes, San Martin de los Andes, Centenario |
| `fueros` | Ejecutivos, Civil, Laboral, Familia, Penal |
| `organismos` | 7 juzgados vinculados a ciudad y fuero |
| `tipos_expedientes` | EXD, EXP, EXC |
| `expedientes` | Expedientes judiciales de demostracion |
| `tipos_vinculos` | ACTOR, DEMANDADO, CONDENADO, VICTIMA, TESTIGO, TERCERO |
| `personas_expedientes` | Vinculos persona-expediente |

### Comportamiento al arrancar

Al iniciar el servidor, `database.config.ts` intenta crear las tablas e insertar los datos mock. Si la base ya existe con datos, pueden producirse errores por tablas duplicadas. En ese caso, ejecutar `npm run db:seed` para regenerarla desde cero.

---

## Scripts disponibles

| Script | Descripcion |
|--------|-------------|
| `npm run dev` | Servidor en modo desarrollo (carga `.env`) |
| `npm run db:seed` | Inicializa o regenera la base de datos |
| `npm run build` | Compila el proyecto con Babel |
| `npm run build:ts` | Compila con SWC para produccion |
| `npm run start` | Ejecuta la version compilada con PM2 (requiere `build:ts` y `.env`) |
| `npm run start:prod` | Ejecuta la version compilada con variables de `dist/.env.prod` |

---

## Estructura del proyecto

```
mev-server/
├── .env
├── src/
│   ├── config/
│   │   └── knexMev.ts
│   ├── database/
│   │   ├── database.config.ts
│   │   ├── database.db
│   │   └── db-init.ts
│   ├── middlewares/
│   ├── modules/
│   ├── app.ts
│   └── index.ts
├── package.json
├── tsconfig.json
└── README.md
```
