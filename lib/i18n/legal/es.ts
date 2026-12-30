import type { LegalDict } from "./en";

export const legalEs: LegalDict = {
  updated: "Última actualización: {date}",
  note: "Esto es una traducción. Si difiere de la versión en inglés, prevalece la versión en inglés:",
  privacy: {
    meta: {
      title: "Política de privacidad",
      description: "SurfacePro guarda tus mediciones en tu teléfono. Sin cuenta, sin anuncios y sin análisis de uso. A qué acceden las apps para iPhone y Android, y por qué.",
    },
    title: "Privacidad.",
    tagline: "Tus mediciones se quedan en tu teléfono.",
    points: [
      { name: "Cuenta", value: "Ninguna" },
      { name: "Publicidad", value: "Ninguna" },
      { name: "Análisis y seguimiento en la app", value: "Ninguno" },
      { name: "Servidores propios", value: "Ninguno" },
    ],
    body: `
## Resumen
SurfacePro (“nosotros”, “nuestro”, “la app”) es una herramienta para medir superficies en iPhone y Android. Esta política explica a qué accede la app, cómo se usa esa información y qué derechos tienes.

## Cámara
- **Finalidad:** medir superficies en realidad aumentada, con ARKit en iPhone y con los Servicios de Google Play para RA en Android.
- **Almacenamiento:** la imagen de la cámara se procesa en tiempo real en tu dispositivo. No grabamos, transmitimos ni almacenamos vídeo.
- **Capturas de pantalla opcionales:** si activas las capturas de pantalla en “Settings” (Ajustes), se guarda una captura en tu dispositivo con cada medición.

## Ubicación
- **Finalidad:** situar las esquinas en coordenadas reales en las mediciones con GPS y, si así lo eliges, añadir una ubicación a las mediciones con AR.
- **Almacenamiento:** las coordenadas se almacenan en tu dispositivo como parte de las mediciones guardadas.
- **Control:** puedes desactivar la ubicación de las mediciones con AR en “Settings” (Ajustes). Para recorrer un perímetro se necesita acceso a la ubicación.
- **Nombres de lugares:** cuando guardas una medición que tiene ubicación, sus coordenadas se envían al servicio de geocodificación del sistema de tu teléfono (Apple en iPhone, Google en Android) para obtener la localidad y la región.
- **Mapas:** los mapas se muestran con Apple Maps en iPhone y con Google Maps en Android.

## Movimiento y sensores
El barómetro, si está disponible, se usa para calcular la altitud y la pendiente en las mediciones con GPS. AR usa los sensores de movimiento para seguir las superficies. Los valores de altitud se almacenan en tu dispositivo con la medición y no se nos envían.

## Mediciones
- **Almacenamiento:** las áreas, los perímetros, los puntos y las anotaciones se almacenan en tu dispositivo. No podemos verlos.
- **Exportación:** los archivos PDF, KML, GPX y CSV se crean en tu dispositivo y solo se comparten cuando tú los compartes.
- **Enlaces de mapa:** si eliges “Share Map Link” (Compartir enlace de mapa), las coordenadas de la figura se incluyen en un enlace a geojson.io, un visor de mapas de terceros. Solo se comparten cuando envías o abres ese enlace.
- **“Recently Deleted” (Eliminadas recientemente):** las mediciones eliminadas permanecen en tu dispositivo durante {trashDays} días para que puedas restaurarlas y después se borran.
- **Copias de seguridad:** si haces copias de seguridad de tu teléfono con Apple o Google, los datos de la app pueden formar parte de ellas.

## Compras
Pro es una compra única dentro de la app que procesa Apple a través del App Store o Google a través de Google Play. No recibimos ni almacenamos datos de pago. La app comprueba tu compra con el servicio de la propia tienda. No se usa ningún otro servicio de compras.

## Qué no recopilamos
- Tu nombre, tu dirección de correo electrónico ni otros identificadores
- Datos analíticos o publicitarios
- Tus mediciones, tus fotos o tu ubicación. No tenemos servidores que puedan recibirlas.

## Servicios de Apple y Google
En Android, AR funciona con los Servicios de Google Play para RA (ARCore), que ofrece Google LLC y que se rigen por la [Política de Privacidad de Google](https://policies.google.com/privacy). La misma política se aplica a Google Maps y a Google Play. Los servicios de Apple se rigen por la [Política de Privacidad de Apple](https://www.apple.com/legal/privacy/).

## Este sitio web
No usamos cookies de publicidad en surfacepro.app. Contamos las visitas con Repora (repora.ro). Recibe las páginas que abres y la página de la que vienes, hasta dónde te desplazas, los clics repetidos y los errores de una página, los clics en los botones de las tiendas, qué herramientas gratuitas usas, el ancho de tu pantalla y datos técnicos, como tu dirección IP y el tipo de navegador.

- **Antes de responder:** Repora funciona desde la primera página y no guarda nada en tu dispositivo. Reconoce tu navegador por su dirección IP y su tipo hasta el final del día.
- **Si aceptas:** tu navegador guarda un identificador aleatorio para que podamos reconocer visitas posteriores.
- **Si rechazas:** Repora se bloquea y el identificador se borra.
- **Cambiar la respuesta:** usa “Ajustes de cookies” al final de cada página. Solo tu navegador recuerda la respuesta.

Los nombres y el contenido de los archivos que abres en las herramientas de mapas, y lo que escribes en las calculadoras, no forman parte de las estadísticas.

El sitio está alojado en Cloudflare, que trata datos técnicos, como las direcciones IP, para mostrar las páginas. También indica a la página a qué país pertenece tu dirección IP, para que pueda mostrar pies o metros y ofrecerte tu idioma. No almacenamos ese dato. Si eliges un idioma, solo lo recuerda tu navegador. El sello del pie de página se carga desde webscore.now. Las herramientas de mapas abren tus archivos en el navegador y nunca nos los envían. Cuando abres un archivo o escribes coordenadas en el visor KML o en la exportación a Google Earth, el mapa de fondo se carga desde OpenStreetMap, que recibe entonces tu dirección IP y la parte del mapa que miras. Se aplica su [política de privacidad](https://osmfoundation.org/wiki/Privacy_Policy).

## Menores
SurfacePro no recopila de forma consciente datos de menores de 13 años. La app no necesita información personal para funcionar.

## Tus derechos
- **Acceso:** consulta en la app todas las mediciones guardadas.
- **Eliminación:** elimina mediciones una a una o desinstala la app para borrar todo lo almacenado en el dispositivo.
- **Exportación:** exporta tus mediciones en cualquier momento con Pro.

## Cambios
Podemos actualizar esta política. La fecha que figura al principio corresponde a la última versión.

## Contacto
¿Tienes alguna pregunta? Escribe a [{email}](mailto:{email}).
`,
  },
  terms: {
    meta: {
      title: "Condiciones de servicio",
      description: "Condiciones de servicio de SurfacePro, la app para medir en iPhone y Android: precisión, compra única de Pro, reembolsos y uso aceptable.",
    },
    title: "Condiciones.",
    tagline: "Resultados estimados, sin validez legal.",
    points: [
      { name: "Pro", value: "Un solo pago, sin suscripción" },
      { name: "Reembolsos", value: "A través de Apple o Google" },
      { name: "Ley aplicable", value: "Rumanía" },
    ],
    body: `
## 1. Aceptación
Al descargar, instalar o usar SurfacePro (“la app”), aceptas estas Condiciones de servicio. Si no estás de acuerdo con ellas, no uses la app.

## 2. El servicio
SurfacePro es una herramienta para medir superficies en iPhone y Android. Mide de dos formas:
- **AR:** usa la cámara y la realidad aumentada para colocar puntos de medición.
- **GPS:** coloca puntos en coordenadas reales, al recorrer un perímetro o al marcarlos en un mapa.

## 3. Precisión de las mediciones
SurfacePro es una ayuda práctica para medir, no un instrumento topográfico certificado.
- Las mediciones son **estimaciones**. Varían según el hardware del dispositivo, las condiciones, la iluminación, el tipo de superficie y la señal GPS.
- La precisión de AR depende del dispositivo. El LiDAR y los sensores de profundidad pueden mejorarla.
- La precisión del GPS depende de la señal de los satélites y puede variar en varios metros. Las imágenes del mapa pueden estar desactualizadas o ligeramente desplazadas.
- **No confíes en SurfacePro para levantamientos topográficos legales, límites de propiedades, ingeniería de la construcción ni ningún otro uso en el que un error de medición pueda causar pérdidas económicas, disputas sobre la propiedad o riesgos para la seguridad.**
- Para fines profesionales o legales, consulta a un topógrafo titulado.

## 4. Compra dentro de la app

### Gratis
La versión gratuita incluye hasta {freePoints} puntos por figura y {freeSaves} mediciones guardadas.

### Pro
- Una única compra desbloquea todas las funciones de Pro, entre ellas hasta {proPoints} puntos por figura, mediciones guardadas ilimitadas, varias figuras en una medición, carpetas, exportación en PDF, KML, GPX y CSV, enlaces de mapa, distancias entre figuras y anotaciones en el plano.
- No hay suscripción ni cargos periódicos.
- El precio se muestra en la app antes de comprar.
- El pago se carga en tu cuenta de Apple o de Google cuando lo confirmas.
- El App Store y Google Play son independientes. Una compra en una tienda no desbloquea Pro en la otra.

### Reembolsos
Las compras las procesa la tienda en la que compraste, y las solicitudes de reembolso se dirigen a esa tienda: [reembolsos de Apple](https://support.apple.com/118223) o [reembolsos de Google Play](https://support.google.com/googleplay/answer/2479637).

## 5. Uso aceptable
Usa SurfacePro solo con fines lícitos. No puedes:
- Usar la app para entrar sin autorización en una propiedad ni para medir propiedades a las que no tienes permiso de acceso
- Aplicar ingeniería inversa a la app, descompilarla ni desensamblarla
- Redistribuir, sublicenciar ni revender la app o su contenido
- Usar la app de cualquier forma que infrinja las leyes o normativas aplicables

## 6. Propiedad intelectual
SurfacePro, incluidos su diseño, código, gráficos y contenido, es propiedad del desarrollador y está protegida por las leyes de derechos de autor y de propiedad intelectual. Recibes una licencia limitada, no exclusiva e intransferible para usar la app en mediciones personales o profesionales.

## 7. Privacidad
El uso de SurfacePro también se rige por nuestra [Política de privacidad](privacy). Al usar la app, aceptas las prácticas de datos que se describen en ella.

## 8. Limitación de responsabilidad
En la máxima medida permitida por la ley:
- SurfacePro se ofrece “tal cual”, sin garantías de ningún tipo, expresas ni implícitas.
- No garantizamos que las mediciones sean precisas, completas o libres de errores.
- No somos responsables de los daños derivados del uso de la app o de la imposibilidad de usarla, incluidos los daños directos, indirectos, incidentales o consecuentes.
- Nuestra responsabilidad total no superará el importe que hayas pagado por la app en los 12 meses anteriores a la reclamación.

## 9. Indemnización
Aceptas indemnizar al desarrollador y mantenerlo indemne frente a cualquier reclamación, pérdida o daño derivado de tu uso de SurfacePro, incluido el hecho de confiar en las mediciones que proporciona la app.

## 10. Finalización
Podemos cancelar o suspender tu acceso a la app en cualquier momento, sin previo aviso, por conductas que consideremos que infringen estas Condiciones o que perjudican a otros usuarios o a la app.

## 11. Cambios
Podemos actualizar estas Condiciones de vez en cuando. Si sigues usando la app después de los cambios, aceptas las nuevas condiciones. Los cambios importantes se comunicarán mediante actualizaciones de la app.

## 12. Ley aplicable
Estas Condiciones se rigen por las leyes de Rumanía, sin tener en cuenta las normas sobre conflicto de leyes.

## 13. Condiciones de las tiendas
En iPhone, el uso de la app también está sujeto al [Contrato de licencia de usuario final estándar](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/) de Apple. En Android, también se aplican las [Condiciones de Servicio de Google Play](https://play.google.com/about/play-terms/).

## 14. Contacto
¿Tienes alguna pregunta? Escribe a [{email}](mailto:{email}).
`,
  },
};
