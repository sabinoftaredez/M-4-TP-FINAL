TRABAJO FINAL - NODO - CURSO FULLSTACK - BACKEND
El backend esta pensado en funcion de los conocimientos adquiridos en el curso, Busca tener una estructura limpia, que permite la escalabilidad y la funcionalidad futura, tanto para la expansion como para la modificación, respetando la estructura MVC aprendida y la extension .mjs para lograr modernidad en el código y mejor funcionalidad con las dependencias y sus actualizaciones. Permite la autentificación, la gestion de usuarios y perfiles, catalogos locales y la consulta a la api externa TMDb, roles de seguridad y middlewares para filtros.
TECNOLOGÍAS UTILIZADAS
NODE + EXPRESS, MONGODB (base de datos), MONGO ATLAS(servidor), JSONWEBTOKEN(jwt), AXIOS(para consumir TMDb), DOTENV(variables de entorno), BCRYPT (encriptado del token).
ENDPOINTS PRINCIPALES - puede constatar los de mas dentro da la carpeta "ROUTES"
*   PORT = http://localhost:10000
*   USUARIOS:
            POST    /api/usuarios/registro => CREAR USUARIO.
                    /api/usuarios/login.
            GET     /api/usuarios/ => PROTEGIDO - "dueno" puede consultar con el token autogenerado.
*   PERFILES:
            GET     /api/perfiles/ => LISTA DE PERFILES - SOLO USUARIO CON TOKEN.
            POST    /api/perfiles/ => CREAR PERFIL.
            PUT     /api/perfiles/:id => EDITAR PERFIL - IDENTIFICADO POR ID.
            DELETE  /api/perfiles/:id => ELIMINAR PERFIL - IDENTIFICADO POR ID.
*   CATALOGO LOCAL:
            GET     /api/peliculas/ => LISTA DE PELICULAS - CONTIENE FILTRO.
            POST    /api/peliculas/ => CREAR PELICULA - SOLO USUARIO CON TOKEN.
            PUT     /api/peliculas/:id => EDITAR PELICULA P/ID - SOLO USUARIO CON TOKEN.
            DELETE  /api/peliculas/:id => ELIMINAR PELICULAS P/ID - SOLO USUARIO CON TOKEN.
*   WATCHLIST:
            GET     /api/watchlist/ => OBTENER LA WATCHLIST DEL PERFIL.
            POST    /api/watchlist/ => AGREGA UNA PELICULA A WATCHLIST DEL PERFIL.
            DELETE  /api/watchlist/:id => ELIMINA LA PELICULA DE LA WATCHLIST DEL PERFIL.
*   TMDb - API EXTERNA - SOLO METADATOS:
            GET     /api/tmdb/peliculas-populares?page=1 => LISTA LAS PELICULAS POPULARES DE LA PAGINA 1.
                    /api/tmdb/series-populares?page=1 => LISTA LAS SERIES POPULARES DE LA PAGINA 1.
                    /api/tmdb/peliculas-genero/:genero?page=1 => LISTA LAS PELICULAS DE LA PAGINA 1 POR GENERO.
                    /api/tmdb/peliculas-productora/:productora?page=1 => LISTA LAS PELICULAS DE LA PAGINA 1 POR PRODUCTORA.
                    /api/tmdb/buscar?query=<palabraclave>%page=1 => BUSCA LAS PELICULAS EN FUNCION DE UNA PALABRA CLAVE.
AUTENTICACIÓN:
    Los endpoints de usuarios, perfiles, catalogo local y la watchlist requieren jsonwebtoken.
    Los endpoint de tmdb son públicos, porque le backend lo maneja tmdb.
    Los roles estan en funcion del usuario.
ACLARACIONES:
Los Middleware de filtro solo aplican al catalogo local, por ser el unica base de datos que podemos controlar el 100%.
La variables de entorno, me provocaron mucho problema, se validan al correr el servidor.