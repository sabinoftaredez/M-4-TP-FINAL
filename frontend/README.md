TRABAJO FINAL - NODO - CURSO FULLSTACK - FRONTEND
El frontend esta pensado de manera retro, con un perspectiva de imagen y colores característicos de una generacion, no se termino de optimizar, tiene errores, los endpoint no tiene todos vista y tuve bastante problema con la integracion entre front y back, no es del todo funcional para mis gusto pero logra estabilidad, escalabilidad y funcionalidad relativa en funcion del desarrollo necesario a futuro.
TECNOLOGÍAS UTILIZADAS
REACT + VITE, TAILWINDCSS, AXIOS (Comunicaion con el Back), REACT-TOASTIFY(Notificaiones Simples), CONTEXT API (Gestion Global de Estado), REACT-ROUTER-DOM (Routeo de URL) y REACT-HOOK-FORM.( Paginacion de seguridad en el front), SE INTENTARON USAR OTRAS PERO NO FUE POSIBLE SU IMPLEMENTATION POR DIFICULTADES DE INTEGRACION.
FUNCIONALIDADES
* Authenticacion JWT.
* Seleccion y Administracion de Perfiles.
* Catalogos de Pelicuals externa y local.
* Watchlist no se termino de aplicar.
* Formulario de busqueda Doble (catalogo local y TMDb).
* Filtros y Niveles de Seguridad - INCOMPLETO.
* CRUD - COMPLETO.
* Endpoint Proteginos/Privados.
* Tema Reto claro/oscuro.
* Notificaciones - Algunas no estan del todo Implementadas y probadas.
* Landing Page con Video Personalizado + Boton de sonido y HamburgerMenu.
* Diseno Responsivo - INCOMPLETO.
ACLARACIONES
El front depende del back y el back del front que se corran en paralelo para lograr las autenticaciones y la persistencia, se utilizo JWT para el manejo de token y proteccion de rutas. LocalStorage guarda la persistencia y el video da un toque interesante.
