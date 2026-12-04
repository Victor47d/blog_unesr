Breve guía para crear el apartado «Inicio»
La idea es sustituir la sección «Cartelera» por una presentación inicial. En el código, puedes hacerlo de esta manera:
1. En index.html, cambia el enlace del menú que actualmente dice «Cartelera» por «Inicio» y asígnale data-seccion="inicio".
2. Sustituye el bloque <section id="sec-cartelera"> por uno nuevo con id="sec-inicio". Dentro puedes colocar tres bloques breves: Conoce la UNESR, Conoce el Núcleo Palo Verde y ¿Para qué sirve esta plataforma?
3. En el menú lateral, cambia también la referencia de cartelera a inicio, para que ambos menús abran la misma sección.
4. En navegacion.js, revisa la sección inicial que se muestra al cargar la página. Si el código inicia en cartelera, cámbialo a inicio.
5. Retira las referencias a cartelera.js y cartelera.css cuando hayas eliminado por completo esa funcionalidad, y comprueba que el menú y las demás secciones sigan funcionando.
Puedes usar un texto institucional breve, sin extenderte demasiado. Por ejemplo: una presentación general de la universidad, una descripción del núcleo y un párrafo que explique que la plataforma reúne información útil para orientar a los participantes. Conviene que los datos institucionales sean revisados antes de publicar.