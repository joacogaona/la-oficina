# La Oficina de los Últimos Cuentos

## Sistema de diseño digital · versión 1.10

13 de septiembre de 2026, actualizado el 20 de diciembre de 2026. Base para desarrollar la web a partir de la identidad física que compartió Joaquín: tres sobres, tres moodboards, firma, grabados y maqueta del objeto. La versión 1.1 responde a su pedido de una web mucho más simple, profesional y con identidad fuerte: la web usa un subconjunto del sistema (tres colores, dos familias) y algunos tokens cambian; ver el registro al final. La definición operativa está en [decisiones](../negocio/decisiones.md).

**La pantalla abre la puerta. La experiencia sucede afuera.**

El sistema tiene cuatro partes: este manual, los [tokens](src/design-system/tokens.css), los [componentes React](src/design-system/index.tsx) y el [muestrario](design-system/main.tsx). Los tokens y componentes son la fuente ejecutable; el manual explica cómo elegirlos. Cambiar uno exige actualizar los ejemplos afectados, no crear una segunda versión.

Para ver el muestrario: ejecutar `pnpm dev` en `web/` y abrir `/design-system/` en la URL que indique Vite. Es una entrada de desarrollo, excluida del build público. Sus formularios no envían ni persisten información. Incluye vista de papel, noche, validación y diálogo operable por teclado.

La revisión y las vistas guardadas están en [VALIDATION.md](design-system/VALIDATION.md).

## 1. Identidad y función de la web

La Oficina es una red de resistencia al ruido digital. Escribe cuentos, los hace circular físicamente y protege la identidad de sus integrantes. Se manifiesta mediante cartas, mensajeros y focos en la ciudad. Su misterio nace de encontrar algo que alguien preparó con cuidado.

La web es presencia (27-sep-2026): la única puerta digital de una red física. Quien tiene un sobre en la mano o le hablaron de la Oficina tiene que entender qué es, dónde conseguir un cuento y adónde escribir. Desde el 27-oct-2026 (pedido de Joaquín) hace dos cosas más: dice en qué locales se venden los cuentos y recibe pedidos de suscripción mensual a domicilio, un cuento por mes. Desde el 30-oct-2026 (pedido de Joaquín) tiene una segunda página, la Agenda (`/agenda/`): ciclos de lectura y poesía, micrófonos abiertos, presentaciones y clubes de lectura presenciales de la Ciudad (los talleres salieron la noche del 30-oct-2026), para que la gente salga al mundo físico y, de paso, encuentre a la Oficina. Desde el 13-dic-2026 (pedido de Joaquín, que empezó a publicar en Instagram) la página se concentra en las dos maneras de conseguir un cuento, los cafés y la suscripción, y lo dice desde la portada; la Agenda queda en pausa. Sin mail público; el único enlace a redes es el Instagram de la Oficina, en la sección de cartas, para propuestas y preguntas (13-dic-2026); desde el 20-dic el visitante puede abrir la postal, consultar el archivo de sobres, recibir, regalar o buscar un cuento. Los precios son el del sobre suelto y el de la suscripción mensual. Regla para lo que venga: lo digital sirve para encontrar a la Oficina, para pedir la suscripción y para encontrar dónde se escribe y se lee en persona en la ciudad; todo lo demás pasa en papel. Un encuentro futuro se anuncia con una línea, como un afiche, sin inscripción.

Principios:

1. **Presencia discreta.** Pocas acciones, ritmo editorial, espacios amplios y contenidos que justifican su lugar.
2. **Misterio hospitalario.** La invitación despierta curiosidad. El formulario orienta y confirma. No se simulan rechazos, permisos secretos ni demoras arbitrarias.
3. **Huella material.** Papel, tinta, grabado, sello, sobre y numeración. Los integrantes no son el contenido de la marca.
4. **Una colección coherente.** Los expedientes pueden cambiar de color y frase; conservan firma, proporciones y jerarquía.
5. **Poco ruido.** Sin animaciones continuas, sonidos, cursor personalizado, notificaciones insistentes, cuenta regresiva ni carrusel automático.

## 2. Qué se toma de las referencias

| Referencia | Rasgo que se traslada | Qué queda como referencia |
|---|---|---|
| Sobres celeste, negro y oliva | Color por expediente, cita central, pequeña imagen, numeración | Troqueles, márgenes de imprenta y líneas de plegado |
| Firma sobre rojo | Letra estrecha de archivo, dos niveles desplazados, “de los” pequeño | El dibujo exacto del logotipo |
| Búho, pluma y velas | Grabado de una tinta, símbolo discreto, contraste material | Las ilustraciones hasta disponer de originales aptos para web |
| Sobre físico con lacre | Papel cálido, acento rojo, detalle y proporción horizontal | Efectos fotográficos o texturas a tamaño de pantalla |
| Moodboards | Cormorant Garamond, EB Garamond, archivo, correspondencia | Marcas de terceros, retratos de inspiración y fuentes comerciales sin archivo/licencia web |

Las nueve imágenes se conservan sin modificación en [references](design-system/references/manifest.json). Son material interno; no se publican como assets del producto. Los valores de color son una interpretación digital de capturas, no especificaciones CMYK/Pantone ni coincidencias certificadas.

## 3. Firma y símbolos

Nombre público: **La Oficina de los Últimos Cuentos**. Forma breve en el cuerpo del texto: **La Oficina**. Mantener los acentos aunque el dominio no los tenga. El dominio no cambia automáticamente el nombre público.

`BrandSignature` implementa una firma tipográfica web con Inconsolata, dos líneas desplazadas y “de los” pequeño. Es una aproximación de interfaz identificada como tal, no una reconstrucción del logotipo original. Al recibir el vector oficial, sustituir el interior del componente y conservar su nombre accesible.

- Usar una sola tinta, con espacio libre de al menos la altura de “LA”.
- Firma de portada: `className="office-signature--display"` mantiene las dos líneas, con sangría reducida debajo de 681 px. En la portada de la web comparte el ancho con la postal hasta ese corte. En la web es el `h1` de la portada roja; su nombre accesible sigue siendo el nombre completo.
- No comprimir, estirar ni aplicar sombras al logotipo. No usarlo como fondo detrás de texto.
- Firma compacta: aproximadamente 190–280 px de ancho, según el contenedor. En móvil puede reducirse si las palabras conservan legibilidad.
- Búho, pluma, vela, colectivo o milanesa pertenecen a ilustraciones de identidad o de expediente. No crear una mascota ni una colección de iconos genéricos a partir de ellos.
- La lechuza de la Oficina (dibujo a pluma de Joaquín, 27-oct-2026; original en `design-system/references/10-lechuza.jpg`, recorte sin fondo en `src/assets/lechuza.webp`) es la única ilustración de la web: acompaña el plano de Villa Urquiza y marca los locales en la vista de la ciudad. Siempre en tinta sobre papel o rojo; no colorearla, invertirla, usarla de fondo ni repetirla como ornamento.
- Para cerrar un diálogo alcanza un signo × con etiqueta accesible. Las acciones importantes llevan palabras.
- No usar fotografías que revelen caras, nombres, credenciales, domicilios particulares ni otros rasgos identificables de los integrantes. Las imágenes del moodboard no autorizan a presentar a sus personas como miembros.

## 4. Color: papel, noche y colección

Los tokens primitivos empiezan con `--office-color-`. Las interfaces consumen roles semánticos como `--office-text` o `--office-surface`, que cambian con el ambiente.

| Color | Valor | Uso |
|---|---|---|
| Papel | `#F3F0E7` | Fondo principal, lectura y formularios |
| Papel elevado | `#FBF9F2` | Campo, diálogo y mensaje |
| Tinta | `#1C1C18` | Texto sobre papel y colores de colección |
| Noche | `#11120F` | Portadas y secciones oscuras |
| Lacre | `#71312F` | Reservado para piezas impresas; desde v1.1 no es la acción web |
| Rojo | `#D2645B` | Ambiente de portada y tarjeta para compartir; texto solo tinta |
| Oliva | `#818B59` | Fondo de expediente |
| Celeste | `#B0C8CC` | Fondo de expediente |
| Arcilla | `#B57B64` | Acento secundario de objeto, no nuevo ambiente |

**Papel** es el ambiente predeterminado de lectura, formularios y páginas de información; su mensaje de éxito va en tinta y el de error conserva el rojo oscuro, la única señal de color fuera de la paleta pública. **Rojo** es el ambiente de la portada de la web: el papel de la firma, con texto solo en tinta (4,7:1) y sin gris. **Noche** queda como alternativa para piezas e invitaciones; la web no lo usa desde v1.1. No hace falta ofrecer un selector de tema al público; el selector del muestrario sirve para evaluar componentes.

La web usa solo papel, tinta, rojo y el gris cálido para texto secundario. Oliva, celeste, arcilla, lacre y noche siguen definidos para el muestrario y para futuras fichas por expediente; no volver a traerlos a la web sin decisión.

Los tonos rojo, oliva y celeste se usan como soportes editoriales con texto tinta. No usar texto blanco pequeño sobre rojo u oliva: esa combinación de las piezas impresas no se traslada a controles web. Las tarjetas de colección muestran contenido; ubicar formularios y acciones en una superficie papel/noche adyacente.

| Rol | Papel | Rojo | Noche |
|---|---|---|---|
| `--office-surface` | Papel | Rojo | Noche |
| `--office-text` | Tinta | Tinta | Papel |
| `--office-text-muted` | Gris cálido oscuro | Tinta | Gris cálido claro |
| `--office-action` | Tinta | Tinta | Arcilla clara `#EDB4A2` |
| `--office-on-action` | Papel | Rojo | Tinta |
| `--office-focus` | Tinta | Tinta | Celeste |
| `--office-success` | Tinta | Tinta | Oliva claro |
| `--office-error` | Rojo oscuro | Tinta | Rojo claro |

La diferencia entre `--office-rule` y `--office-control-border` es funcional: la primera separa contenido y puede ser tenue; la segunda identifica un control y debe conservar contraste. No usar opacidad para inventar un nuevo color de ayuda o error.

`pnpm check:design` verifica los pares de texto (al menos 4,5:1), bordes de control y foco (al menos 3:1). El resultado no certifica accesibilidad de una página completa. Referencias: [contraste de texto W3C](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) y [contraste no textual W3C](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).

## 5. Tipografía

Dos voces. El mono es la voz de la Oficina (la máquina de escribir de la firma); la serif es la voz de los cuentos y aparece solo cuando habla un cuento. La postal y el archivo usan la serif solo para las frases impresas en los sobres.

| Rol | Familia | Aplicación |
|---|---|---|
| La Oficina (`--office-font-body`, `--office-font-label`) | Inconsolata | Firma, texto corriente, rótulos, botones, campos, números y pie; 400 y 500 |
| Los cuentos (`--office-font-display`) | Cormorant Garamond | Frases de sobre y citas: recta 400 con un fragmento en cursiva; nunca instrucciones ni controles |
| Lectura larga (`--office-font-reading`) | EB Garamond | Reservada para publicar un cuento en pantalla; declarada en `fonts.css`, la web no la carga |

Las dos Garamond están presentes en los moodboards y en la base anterior. Inconsolata es la sustitución web libre propuesta para la función de archivo. No afirmamos que sea la fuente exacta de la firma. Jimmy Pro Serif, Maui, Secret Relic y Paloma se conservan como referencias, no se incorporan sin sus archivos y licencia correspondiente.

Fuentes locales WOFF2, subconjunto latino con ñ y acentos españoles, `font-display: swap`, licencias OFL archivadas. No se hacen peticiones a Google Fonts en tiempo de visita. Se declaran Georgia y Courier New como respaldo. Añadir otros alfabetos requiere incorporar sus subconjuntos.

| Token de tamaño | Escala | Interlineado |
|---|---|---|
| `caption` | 12 px | 1,5 |
| `label` | 13 px | 1,4 |
| `small` | 15 px | 1,4 |
| `body` | 17 px | 1,6 |
| `lead` | 20–24 px | 1,4 |
| `heading` | 36–64 px | 1,1 |
| `display` | 48–108 px | 1,04 |
| `signature` | 30–108 px | 1,06 |

Las frases de sobre (muestrario y piezas) usan la serif entre 28 y 44 px. El mono rinde más grande que la serif a igual tamaño; por eso `body` bajó de 20 a 17 px en v1.1.

Los valores se expresan en rem y clamp, relativos a una base de navegador de 16 px. No bloquear el zoom. Mayúsculas solo en rótulos y firma; conservar mayúsculas normales en frases y explicaciones. Cursiva para un fragmento significativo, no para instrucciones completas. Evitar pesos de fantasía y tipografías manuscritas pequeñas en botones.

## 6. Composición, espacio y movimiento

- Contenedor general máximo 76 rem (1.216 px), incluida su separación lateral.
- Ancho de lectura hasta 40 rem (640 px) y párrafos hasta 62 caracteres en mono. Formulario hasta 32 rem (512 px).
- La página combina bloques de dos columnas, un índice de tres opciones desplegables y tres fichas de archivo. En celular se lee en una sola columna.
- La portada roja no usa `100vh`: su alto sale del espacio entre la fila superior (ciudad y enlace a contacto), la firma y la frase. En escritorio deja ver el papel debajo.
- Márgenes laterales fluidos de 20–64 px. Secciones de 56–112 px de separación vertical.
- Escala de espacios: 4, 8, 12, 16, 24, 32, 48, 64, 96 y 128 px. Usar las variables `--office-space-*`.
- Interfaz de una columna en móvil; dos columnas para texto y apoyo en escritorio; tres solo para una colección breve.
- Los ejemplos usan cortes en 680 y 960 px. Ajustarlos por necesidad real del contenido, no por modelo de teléfono.
- Esquinas rectas y líneas finas. No usar píldoras, tarjetas flotantes repetidas, brillos ni vidrio translúcido.
- Una portada puede usar una pieza de papel enmarcada. La sombra de registro es una licencia del muestrario, no el estilo de cada control.
- Textura solo como detalle de una fotografía o asset preparado. El fondo plano es la implementación base; nunca poner grano que reduzca legibilidad.
- Transiciones de color y borde de 160 ms. Respetar `prefers-reduced-motion`. Sin desplazamientos de contenido al pasar el mouse.
- Evitar `height: 100vh` y `overflow: hidden` en páginas de contenido. Permitir que textos, zoom y teclado móvil aumenten el alto.

## 7. Componentes disponibles

Importar desde `src/design-system` y cargar `src/design-system/styles.css` una sola vez.

| Componente | Opciones principales | Regla |
|---|---|---|
| `BrandSignature` | `className` y atributos HTML | Firma con un solo nombre accesible |
| `Eyebrow` | Hijos y atributos de párrafo | Contexto de archivo, nunca sustituye un encabezado |
| `Button` | `variant`, `pending`, `pendingLabel`, atributos nativos | Acción local; para navegar usar un enlace real |
| `TextField` | `label`, `hint`, `error`, atributos de input | Etiqueta visible, ayuda y error asociados por ID; los campos no obligatorios muestran “(opcional)” |
| `TextAreaField` | Igual, atributos de textarea | Nota libre opcional, redimensionable |
| `SelectField` | Igual, `option` como hijos | Selector nativo y accesible |
| `CheckboxField` | `label`, `hint`, `error`, atributos nativos | La casilla de novedades empieza desmarcada |
| `Notice` | `tone`: info/success/error, `title` | Mensaje persistente, con texto y región viva |
| `Dialog` | `open`, `onClose`, `title`, `description`, `theme` | Diálogo nativo; fondo inerte, Escape y retorno de foco |
| `EditorialQuote` | Hijos, `source` opcional | Cita serif, cursiva mediante `em` |
| `PaperCard` | `tone`: paper/red/olive/blue/night | Ficha editorial, no toda la tarjeta como botón |
| `Envelope` | hijos: un `address` o `p` con la dirección | Frente de sobre de papel sobre cualquier ambiente: líneas del remitente, estampilla con la “L.” de la firma y la dirección abajo a la derecha. Solo direcciones confirmadas o el estado pendiente |

Los componentes aceptan atributos nativos y no incluyen lógica de precios, pagos, coberturas ni servicios de correo. El contenedor propietario maneja datos y peticiones.

### Acciones y estados

Principal: un botón tinta en papel o claro en noche. Secundario: contorno. Discreto: texto subrayado. Mantener como mínimo 48 px de alto; no reducir el área táctil al texto.

Estados: reposo, hover, foco de teclado, presionado nativo, deshabilitado y envío. `pending` deshabilita el doble envío, cambia el texto y aplica `aria-busy`. No deshabilitar preventivamente un formulario vacío sin explicar qué falta.

Un enlace de navegación puede usar `className="office-button office-button--secondary"`, conservando `href`. No usar botones con `window.location` para navegación habitual.

### Formularios

1. Explicar qué se solicita y qué ocurre después.
2. Pedir únicamente los campos necesarios. Distinguir contacto del solicitante y destinatario de un regalo.
3. Usar `required` para campos obligatorios; se marcan los opcionales, no los obligatorios. Ayudas visibles, sin depender de placeholders.
4. Después de un intento inválido, asociar el error al campo, enfocar el primero y conservar los valores.
5. Durante envío, mostrar “Enviando solicitud…”. Nunca simular éxito si el servicio devuelve error.
6. Ante error de red, conservar datos y permitir reintentar. Mantener un contacto alternativo real cuando exista.
7. Confirmar con texto persistente o dejar la confirmación en una vista alcanzable. No depender exclusivamente de un toast que desaparece.
8. Si alguna vez hay novedades por mail, requieren una opción separada y voluntaria. La web actual no tiene lista de avisos.

### Diálogos

Un diálogo por vez. `Dialog` enfoca su título al abrir, contiene la navegación por teclado y devuelve el foco al disparador al cerrar. Escape y el botón de cerrar deben funcionar. El formulario cabe en la pantalla con scroll propio. Clic fuera no descarta una solicitud escrita. No usar el diálogo para mostrar condiciones largas: esas deben tener una página o sección legible.

## 8. Voz y contenido

Primera persona plural, español rioplatense, voseo. Frases breves y precisas. Firma colectiva. Sin nombres de integrantes, emojis decorativos ni urgencia comercial.

| Momento | Texto de referencia |
|---|---|
| Identidad | “Cuentos por carta.” |
| Qué es | “La Oficina escribe cuentos y los hace llegar en papel: una carta con un cuento, un objeto y un sobre cerrado.” |
| Firma colectiva | “La firma es colectiva: La Oficina.” |
| Contacto | “Si querés mandar un cuento, mandanos una carta a:” y “Para vender nuestros cuentos en tu local, hacernos una propuesta o preguntarnos algo, escribinos por Instagram.” |
| Acción | “Enviar mensaje”, “Escribir otro mensaje” |
| Éxito | “Tu mensaje llegó a la Oficina. Te respondemos al mail que dejaste.” |
| Error | “No pudimos confirmar el envío. Tu mensaje sigue en el formulario: podés reintentar.” |

Evitar confirmaciones como “responderemos cuando lo consideremos oportuno”: no orientan a quien acaba de confiar sus datos. Se puede conservar misterio sin insinuar arbitrariedad. No prometer un plazo de respuesta hasta acordarlo.

### Lo que la web no dice

La actualización del 13-sep establece suscripción mensual, una carta con un cuento por mes, avisos de los encuentros mensuales y focos físicos de compra. Empieza en CABA, con alcance de envíos a Argentina y expansión mediante mensajeros en otras ciudades. Los mensajeros se postulan con un cuento propio enviado por carta; la Oficina selecciona para publicación y coordina su participación.

Desde el 26-sep la web no muestra precio, cobertura, buzón ni encuentros: eso se conversa por carta o por mail hasta existir. Desde el 27-oct muestra los locales confirmados y la suscripción con su precio ($15.000 desde el 15-nov-2026, antes $20.000 por mes, envío incluido, solo Ciudad de Buenos Aires): hasta el 13-dic-2026 el único precio de la web, decidido por Joaquín. Desde el 13-dic-2026 muestra también lo que sale un sobre en los cafés ($10.000, el mismo en todos; `site.precioEnCafes`; decisiones, fila Canales): son los dos únicos precios de la web. El pago va por el link de suscripción de Mercado Pago que aparece después del formulario. No inventar esos valores en componentes ni en ejemplos. Si alguna de esas cosas se vuelve real, se agrega una sección o una página con datos verificados.

Los precios, proyecciones y cronogramas anteriores del plan son antecedentes fechados. La fuente de decisiones es `../negocio/decisiones.md`, no este manual. Las pantallas de ejemplo usan datos ficticios identificados como tales.

## 9. Patrones de la página pública

**Portada roja.** Ciudad, menú de anclas, firma y “Cuentos por carta.” junto a una foto del sobre cerrado junto al buzón. `Postal` abre la frase del sobre fotografiado mediante `details` y lleva al archivo. La foto se apila debajo de la firma en móvil.

**Manifiesto (papel):** los párrafos de `site.manifiesto` en tamaño `lead`, medida de 34 caracteres. Es el único lugar donde la Oficina habla; corto y sin mecánica (precios, focos, suscripción, encuentros). El texto vigente es el de Joaquín del 28-sep-2026, en tres párrafos: evocación, interpelación y cierre. Desde el 13-dic-2026 va después de los locales y la suscripción y antes de las cartas, como un bloque más con el rótulo “La Oficina” (`section#oficina`): la página dice primero dónde y después por qué.

**Cómo conseguir un cuento.** Tres filas nativas con precio, zona y signo de apertura. El índice enlaza con `#suscripcion`, `#regalo` y `#cafes`. La entrega mensual se paga en Mercado Pago si se configuró el enlace, o se coordina por mail. Los campos conservan el contenido ante errores y enfocan el primero inválido. El regalo mensual agrega remitente y dedicatoria. Elegir 3, 6 o 12 meses sustituye el pedido por una consulta de disponibilidad y precio, sin botón de pago. En `/sigue/` se mantienen el formulario abierto y la casilla de regalo.

**Cafés.** Cada dirección tiene un número asociado al plano local. La lista se lee antes que el mapa en celular. Las calles se generan desde Buenos Aires Data (ver README). Los números enlazan a la fila correspondiente. Google Maps solo se abre al pedir indicaciones.

**Archivo.** Una ficha por sobre, con foto, número, color y la frase de la pieza impresa en Cormorant Garamond. El cierre «El resto se lee en papel.» va en Inconsolata, centrado sobre los enlaces a los cafés y la suscripción. Reservar la sorpresa para quien abra el sobre físico. Las fotos, las descripciones y los datos públicos deben mantener el objeto en secreto. Las fotos públicas de la cuenta se guardan en `src/assets`, separadas de las referencias internas.

**Cartas (rojo):** segunda sección con el mismo ambiente de la portada (`section.letters`, `data-office-theme="red"`): “Si querés mandar un cuento, mandanos una carta a:” en tamaño `lead` (hasta el 13-dic-2026 la carta era también el canal para locales y propuestas), seguido del frente de un sobre de papel chico, un detalle de 18 rem como máximo (`Envelope`: líneas del remitente arriba a la izquierda, estampilla con la “L.” de la firma arriba a la derecha) que lleva `address.postal` abajo a la derecha con el nombre y las líneas de `site.postal`, en tamaño de etiqueta; si no hay dirección, el sobre lleva un párrafo `postal-pending` que dice que todavía no hay casilla y que la dirección se publica cuando esté confirmada. Sigue en cuerpo “Leemos todo lo que llega. Si dejás un mail o un teléfono en la carta, te contactamos.” y cierra, otra vez en `lead` (`p.letters-contact`, hasta 46 caracteres), “Para vender nuestros cuentos en tu local, hacernos una propuesta o preguntarnos algo, escribinos por Instagram.”, con la palabra Instagram como enlace subrayado a `site.instagram` en otra pestaña: la carta queda para los cuentos y todo lo demás va por Instagram; sin mail Nunca un domicilio de integrantes, nunca una promesa de publicación.

**Pie (papel):** nombre completo y ciudad, y la frase “La Oficina existe.” (la del dominio). Los formularios de pedidos y consultas envían datos al servicio configurado.

**Agenda (página propia, 30-oct-2026; lectura compactada el mismo día a pedido de Joaquín; en pausa desde el 13-dic-2026 por decisión de Joaquín: el menú no la enlaza, no está en el sitemap y `vercel.json` manda `/agenda/` a la principal con una redirección temporal; la página se sigue construyendo. Para volver: sacar las dos redirecciones, sumar el enlace al menú de la portada y la ruta a `pages` en `vite.config.ts`):** los mismos patrones, sin tokens ni componentes nuevos. Portada roja más baja: en la fila de arriba, el nombre de la Oficina como enlace a la principal (rótulo) y el menú Micrófonos, Fechas, Barrios y Cartas; el título “Agenda” en la tipografía, el peso y el tracking de la firma, al tamaño de la firma; la línea “Ciclos, lecturas y micrófonos abiertos de la Ciudad de Buenos Aires. En persona.” En papel, una frase en tamaño `lead` (“Hay una ciudad que todavía escribe en papel y lee en voz alta. Esta es su agenda.”) y una línea de cuerpo con la regla (entra lo que está abierto hoy), el pedido de confirmar antes de ir y la fecha de revisión. Tres niveles de título: el rótulo del bloque (Para leer lo tuyo, Próximas fechas, Por barrio), el día o el barrio en el estilo de la firma (`office-signature`) al tamaño `lead`, y el nombre de la actividad en peso 500. Cada actividad ocupa dos líneas: el nombre, que es el enlace público cuando lo hay (subrayado en gris cálido, tinta al pasar), con el tipo como etiqueta en rótulo gris cuando el nombre no lo dice; debajo, una línea en gris cálido con cuándo, lugar y dirección, cómo se entra y quién la da, separados por un punto medio. Sin filas de “Más información”. Bloques: **Para leer lo tuyo** (los micrófonos abiertos, primeros en la página: una línea de cuerpo y la lista, con la próxima fecha confirmada al final de la línea gris), **Próximas fechas** (las fechas confirmadas de las próximas dos semanas, por día; la hora en una columna de 4 rem), **Por barrio** (el mapa de los locales sin lechuzas, a 20 rem: los barrios con actividades en rojo son enlaces a su grupo, tinta al pasar o con foco, línea más gruesa con teclado; debajo del mapa, el índice de barrios con la cantidad de actividades, que es la entrada desde el celular; desde 961 px mapa e índice quedan fijos mientras baja la lista) y **Sumar una actividad** (la invitación por carta). Sin montos, sin domicilios particulares, sin rankings ni fechas sin confirmar.

Cuando exista algo nuevo (un encuentro con fecha, un foco confirmado), se agrega una línea o un bloque con el mismo patrón, nunca un formulario. Las fechas y direcciones solo se muestran confirmadas.

## 10. Implementación y mantenimiento

```tsx
import { Button, TextField } from "./design-system";
import "./design-system/styles.css";

export function Contacto() {
  return (
    <section className="office-surface office-stack" data-office-theme="paper">
      <h2 className="site-label">Contacto</h2>
      <TextField label="Mail" type="email" name="email" autoComplete="email" required />
      <Button type="submit">Enviar</Button>
    </section>
  );
}
```

Los colores `office-*` están disponibles en Tailwind, aunque la página pública no usa utilidades: sus estilos viven en `src/styles.css` sobre los tokens. Para estilos nuevos preferir tokens semánticos y componentes. No combinar modificadores de opacidad Tailwind con colores semánticos: definir un rol contrastado en tokens.

La página pública reutiliza firma, sobre, citas, campos, selector, botones y avisos. Los datos públicos viven en `src/content/site.ts` y `src/content/archivo.ts`. Estado y límites de la implementación en [README](README.md).

Para cambiar el sistema:

1. Consultar este manual y la decisión operativa relevante.
2. Reutilizar antes de extender; si falta una variante, agregarla al componente compartido.
3. Mostrar el caso en el muestrario, incluidos error y estados de interacción.
4. Ejecutar `pnpm check:design` y `pnpm build`.
5. Revisar móvil, teclado, foco y zoom cuando corresponda. Los ejemplos internos y las referencias nunca se añaden a `public/`.
6. Actualizar esta versión y su motivo cuando cambie una regla, no por cada ajuste de texto.

### Registro

**v1.10, 20-dic-2026.** La portada incorpora una postal fotográfica y tres entradas con precio y zona. Se suman el archivo de tres sobres, el plano por cuadras, la dedicatoria y las consultas por duración. El muestrario usa las mismas piezas y bloquea los envíos.

**v1.9, 19-dic-2026:** Joaquín aprobó tres de las propuestas del 17-dic. Los textos responden lo que preguntan en los cafés (para grandes, qué significan los colores, cómo se deja la suscripción). El formulario suma la casilla “Es un regalo” (`CheckboxField`), que muestra “De parte de” sin JavaScript también. Página nueva `/sigue/` para quien llega por el QR de adentro del sobre, con la portada roja de la agenda (`agenda-title`), el formulario abierto y los cafés en una lista de una línea (`.sigue-locales`); sin componentes ni tokens nuevos.

**v1.8, 13-dic-2026:** con Instagram activo, Joaquín descartó sumar un mail de contacto. La sección de cartas se divide: la carta queda para mandar un cuento y una línea nueva manda a Instagram (@laoficinadelosultimoscuentos) a quien quiere vender los cuentos en su local, hacer una propuesta o preguntar algo. Es el único enlace a redes de la web; los datos estructurados lo nombran como `sameAs`. Sin tokens ni componentes nuevos.

**v1.7, 13-dic-2026:** Joaquín empezó a publicar en Instagram y pidió que la web se concentre en los cuentos en cafés y por suscripción, y que se entienda. La portada suma una frase que dice qué es y enlaza las dos maneras; los locales muestran lo que sale un sobre ($10.000) y suman el cuarto, Britos Café Especial (Av. Triunvirato 5801, Villa Urquiza; dirección confirmada por Joaquín, coordenadas del geocodificador de la Ciudad), que comparte la lechuza con los otros tres; el manifiesto pasa después de la suscripción como bloque “La Oficina”; la Agenda queda en pausa (sin enlace, fuera del sitemap, `/agenda/` redirigida a la principal). Sin tokens ni componentes nuevos.

**v1.6, 30-oct-2026 (noche):** la agenda se recorta a ciclos y lecturas, por decisión de Joaquín: los micrófonos abiertos primero, en el bloque “Para leer lo tuyo”, con su próxima fecha; los talleres salen de la web y quedan curados en los datos. Menú de cuatro palabras (Micrófonos, Fechas, Barrios, Cartas). Sin tokens ni componentes nuevos.

**v1.5, 30-oct-2026:** Joaquín encontró la agenda incómoda de leer y pidió todos los cambios propuestos: dos líneas por actividad con el nombre como enlace, tres niveles de título (rótulo, firma al tamaño `lead`, nombre), índice de barrios bajo el mapa, mapa a 20 rem, textos cortos, y la regla de contenido de que solo entra lo abierto hoy (de 68 actividades a 32). Sin tokens ni componentes nuevos.

**v1.4, 30-oct-2026:** Joaquín aprobó la agenda de escritura de la Ciudad como sección propia de la web (decisiones, fila Identidad digital): página `/agenda/` con fechas confirmadas por día y todo por barrio sobre el mapa de la ciudad, a partir de la investigación curada en `../agenda/data/`. La regla de la web se amplía: lo digital también sirve para encontrar dónde se escribe y se lee en persona. La portada principal suma la palabra Agenda a su menú. Sin tokens ni componentes nuevos; la lechuza no aparece en el mapa de la agenda, porque marca dónde se venden los cuentos.

**v1.3, 27-oct-2026:** por pedido de Joaquín la web suma dos bloques en papel entre el manifiesto y las cartas: los locales donde se venden los cuentos (hoy Towandas Café, Quesada 4982, Villa Urquiza), con un mapa de la ciudad trazado desde datos abiertos y la lechuza de la Oficina sobre cada local, y la suscripción mensual a domicilio con formulario. La lechuza es el dibujo a pluma de Joaquín y entra como única ilustración de la web, a pedido suyo (sustituye la regla “sin ilustraciones” del 27-sep; los búhos del 28-sep siguen descartados). Patrón nuevo de bloque de dos columnas (rótulo a la izquierda, cuerpo a la derecha, línea fina arriba); sin tokens ni componentes nuevos. La regla “todo contacto empieza por carta” se acota: la carta sigue siendo la vía para mandar cuentos, locales y propuestas; la suscripción se pide por la web. Ajustes del mismo día, por pedido de Joaquín: fuera el párrafo de los locales y la atribución al pie del mapa (queda en el `desc` del SVG y en el README); la suscripción queda en dos líneas con precio ($20.000 por mes, envío incluido) y alcance (solo Ciudad de Buenos Aires, validado por código postal), y el pago se resuelve con el link de suscripción de Mercado Pago que aparece después del formulario. Tercera vuelta, también por pedido de Joaquín: el formulario queda plegado detrás del botón “Suscribirme” (`details` nativo) y la portada gana un menú de tres palabras (Cafés, Suscripción, Cartas) en la fila de arriba, anclas a las secciones. Sigue sin mail público ni redes. La descripción de la página pasa a “los hace llegar en papel: en cafés de Buenos Aires o a tu casa, un cuento por mes”.

**30-oct-2026 (sigue v1.3):** segundo local en Dónde encontrarlos, Cero Café de Origen (Av. Congreso 5080, Villa Urquiza), a tres cuadras de Towandas. Como dos lechuzas tan cerca se dibujaban una sobre la otra, los locales a menos del ancho de la lechuza comparten una, parada entre sus puntos; cada local conserva su punto en el mapa y su fila en la lista. Sin tokens ni componentes nuevos.

**17-nov-2026 (sigue v1.3):** tercer local en Dónde encontrarlos, Terracota (Pacheco 3176, Villa Urquiza), a pedido de Joaquín; dirección del Instagram del café y coordenadas de su ficha de Google Maps. Queda a dos cuadras de Towandas, así que los tres locales comparten la misma lechuza. Sin tokens ni componentes nuevos.

**v1.2, 27-sep-2026:** la web pasa a ser solo presencia y solo cartas (pedido de Joaquín: menos texto, espíritu de misterio, primer contacto en papel). Se retiran el formulario, Formspree, el mail público y la página de privacidad; la página queda en portada, manifiesto, invitación y dirección postal. Regla nueva: lo digital sirve para encontrar a la Oficina y todo lo demás pasa en papel. Descartados el cursor con vela y la portada noche; el búho quedó como sello futuro (ver 28-sep).

**28-sep-2026:** entra el manifiesto de Joaquín en tres párrafos, sin cambios de tokens ni componentes. El build pre-renderiza la página y agrega datos estructurados Organization; el dominio público es laoficinaexiste.com. Cuarta ronda de Astra: tres objeciones técnicas aceptadas (sin `noscript`, sin `areaServed`, dirección como texto), sin bloqueantes visuales. Ajustes posteriores del mismo día, por pedido de Joaquín: la línea de portada pasa a “Cuentos por carta.”; la invitación y la dirección forman una segunda sección roja con “mandanos una carta a:” y la nota sobre mail o teléfono en la carta; se retiran “Lo que se publica lleva la firma de la Oficina.” y “Los remitentes se usan solo para responder.”; el pie cierra con “La Oficina existe.” La firma colectiva y el uso de los remitentes siguen como reglas internas, no como texto de la web. Como el bloque rojo quedaba en puro texto, la dirección pasa al frente de un sobre de papel: componente `Envelope`, nuevo en el sistema y en el muestrario, con las líneas del remitente y la estampilla. Búho: a pedido de Joaquín se dibujaron dos búhos originales para el sello (una silueta de cuerpo entero y, después, un grabado a pluma generado por script); ninguno lo convenció y el mismo día pidió volver a la “L.” de la firma. Queda así: la “L.” en tinta sobre el rojo de la portada es el favicon y el ícono de iPhone (PNG generados por el script con la tipografía de la página) y también la estampilla del sobre, en la fuente de etiquetas con el peso y el tracking de la firma. No hay ilustraciones en la web. Último ajuste del día: el sobre pasa a ser un detalle (18 rem de ancho como máximo, dirección en tamaño de etiqueta, estampilla y líneas del remitente proporcionales), porque a Joaquín le resultaba demasiado grande: lo pidió más chico dos veces. La sección roja lleva el texto a todo el ancho, a diferencia del manifiesto.

**v1.1, 26-sep-2026:** la web pasa a ser una página de presencia y contacto (pedido de Joaquín: menos colores, tipografías y secciones; identidad fuerte). Nuevo ambiente rojo para la portada; la acción y el foco en papel pasan de lacre a tinta; `--office-font-body` pasa a Inconsolata y EB Garamond queda como `--office-font-reading` reservada; escala de texto 12/13/15/17; token `--office-text-signature` y modificador `office-signature--display`; los campos marcan “(opcional)” en vez de “(obligatorio)”; se eliminan los alias heredados; `vercel.json` redirige `/condiciones/`. Plan y diseño revisados con Astra (adjudicación en `validation/astra-26sep2026.md`). Misma fecha, tercera ronda: se retira el archivo de cuentos (la web no muestra productos), la serif deja de aparecer en la página pública, se agrega el bloque Cartas con `address.postal` sobre rojo y `VITE_POSTAL_ADDRESS`, y el contacto por formulario pasa a ser el bloque Mensajes. Tercera ronda de Astra sobre ese estado: tres ajustes menores aplicados (`text-wrap: balance` en la línea de portada, copy del estado sin dirección, confirmación sin mención a cobros).

**v1.0, 13-sep-2026:** identidad derivada de las nueve referencias; papel y noche; color de colección; fuentes locales libres; componentes React; muestrario interno; control de contraste y guía de futuros desarrollos. La firma exacta y los grabados finales siguen requiriendo archivos de origen aptos para web.
