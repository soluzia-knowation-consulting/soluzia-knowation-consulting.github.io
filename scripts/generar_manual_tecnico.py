# -*- coding: utf-8 -*-
"""Genera el manual tecnico y de usuario del sitio web de SoluzIA."""
from fpdf import FPDF

PDF_PATH = r"C:\Users\soluz\Downloads\proyectos\pagina soluzia\soluzia-es (1)\Manual-Tecnico-Usuario-SoluzIA.pdf"

BLUE = (11, 26, 224)
DARK = (17, 24, 39)
GRAY = (107, 114, 128)


class Manual(FPDF):
    def header(self):
        if self.page_no() > 1:
            self.set_font("Helvetica", "I", 8)
            self.set_text_color(*GRAY)
            self.cell(0, 6, "Manual tecnico y de usuario - Sitio web SoluzIA", align="L")
            self.cell(0, 6, f"Pagina {self.page_no()}", align="R")
            self.ln(10)

    def footer(self):
        self.set_y(-15)
        self.set_font("Helvetica", "I", 8)
        self.set_text_color(*GRAY)
        self.cell(0, 10, "soluzia.com.co - Documento interno - Diciembre 2026", align="C")


def title_page(pdf):
    pdf.set_fill_color(*BLUE)
    pdf.rect(0, 0, 210, 62, "F")
    pdf.set_y(16)
    pdf.set_font("Helvetica", "B", 24)
    pdf.set_text_color(255, 255, 255)
    pdf.cell(0, 12, "Manual Tecnico y de Usuario", align="C", new_x="LMARGIN", new_y="NEXT")
    pdf.set_font("Helvetica", "", 13)
    pdf.cell(0, 8, "Sitio web soluzia.com.co y formulario de contacto", align="C", new_x="LMARGIN", new_y="NEXT")
    pdf.set_font("Helvetica", "I", 11)
    pdf.cell(0, 8, "Arquitectura, stack, dominios, operacion y limites", align="C")
    pdf.set_y(75)
    pdf.set_text_color(*DARK)
    pdf.set_font("Helvetica", "", 11)
    pdf.multi_cell(0, 7,
        "Este manual explica, en lenguaje sencillo, como funciona toda la infraestructura de la "
        "pagina web de SoluzIA: donde vive cada pieza, quien la gestiona, que pasa cuando un cliente "
        "envia el formulario, como publicar cambios y hasta donde llegan los planes gratuitos que "
        "se estan usando.\n\n"
        "No necesitas ser programador para leerlo. Cada termino tecnico se explica la primera vez "
        "que aparece, y al final hay un glosario completo.")
    pdf.ln(3)
    pdf.set_font("Helvetica", "B", 11)
    pdf.set_text_color(*BLUE)
    pdf.cell(0, 7, "Contenido del manual:", new_x="LMARGIN", new_y="NEXT")
    pdf.set_font("Helvetica", "", 10.5)
    pdf.set_text_color(*DARK)
    items = [
        "1. La foto completa: que piezas forman el sitio",
        "2. Los cuatro dominios de SoluzIA y para que sirve cada uno",
        "3. El stack explicado pieza por pieza",
        "4. Como funciona una visita al sitio web",
        "5. Como funciona el formulario de contacto (paso a paso)",
        "6. Mapa de la carpeta del proyecto: que es cada archivo",
        "7. Operacion cotidiana: publicar cambios y tareas frecuentes",
        "8. Limites de las capas gratuitas (y que pasa si se pasan)",
        "9. Cuentas, accesos y contrasenas",
        "10. Que hacer si algo falla (solucion de problemas)",
        "11. El portal interno /admin",
        "12. Prototipar y salir de Lovable con este stack",
        "13. Glosario para no tecnicos",
    ]
    for it in items:
        pdf.cell(5, 6, "")
        pdf.cell(0, 6, it, new_x="LMARGIN", new_y="NEXT")


def h1(pdf, text):
    if pdf.get_y() > 240:
        pdf.add_page()
    pdf.ln(3)
    pdf.set_font("Helvetica", "B", 14.5)
    pdf.set_text_color(*BLUE)
    pdf.cell(0, 10, text, new_x="LMARGIN", new_y="NEXT")
    pdf.set_draw_color(*BLUE)
    pdf.set_line_width(0.6)
    pdf.line(15, pdf.get_y() + 1, 195, pdf.get_y() + 1)
    pdf.ln(4)
    pdf.set_text_color(*DARK)


def h2(pdf, text):
    pdf.ln(2)
    pdf.set_font("Helvetica", "B", 12)
    pdf.set_text_color(*DARK)
    pdf.cell(0, 7, text, new_x="LMARGIN", new_y="NEXT")
    pdf.ln(1)


def p(pdf, text):
    pdf.set_font("Helvetica", "", 11)
    pdf.set_text_color(*DARK)
    pdf.multi_cell(0, 6.3, text)
    pdf.ln(1)


def kv_list(pdf, rows, key_w=52):
    """Tabla clave-valor con la clave en Courier."""
    for k, v in rows:
        pdf.set_font("Courier", "", 9.5)
        pdf.set_text_color(*BLUE)
        pdf.write(6, k + ": ")
        pdf.set_font("Helvetica", "", 10.5)
        pdf.set_text_color(*DARK)
        pdf.write(6, v + "\n")
        pdf.ln(1)


def code(pdf, text, caption=None):
    if caption:
        pdf.set_font("Helvetica", "B", 10.5)
        pdf.set_text_color(*GRAY)
        pdf.multi_cell(0, 6, caption, new_x="LMARGIN", new_y="NEXT")
    pdf.set_x(15)
    pdf.set_font("Courier", "", 9.5)
    pdf.set_fill_color(238, 240, 245)
    pdf.set_text_color(30, 30, 40)
    pdf.multi_cell(0, 5.8, text, fill=True, new_x="LMARGIN", new_y="NEXT")
    pdf.ln(2.5)
    pdf.set_text_color(*DARK)


def step(pdf, n, text):
    pdf.set_font("Helvetica", "B", 11)
    pdf.set_text_color(*BLUE)
    pdf.cell(9, 6.5, f"{n}.")
    pdf.set_font("Helvetica", "", 11)
    pdf.set_text_color(*DARK)
    pdf.multi_cell(0, 6.3, text)
    pdf.ln(0.5)


def warn(pdf, text):
    pdf.set_fill_color(255, 243, 205)
    pdf.set_font("Helvetica", "B", 10.5)
    pdf.set_text_color(120, 70, 0)
    pdf.multi_cell(0, 6, "IMPORTANTE:  " + text, fill=True, new_x="LMARGIN", new_y="NEXT")
    pdf.ln(2.5)
    pdf.set_text_color(*DARK)


def build():
    pdf = Manual(format="A4")
    pdf.set_margins(15, 12, 15)
    pdf.set_auto_page_break(auto=True, margin=18)
    pdf.add_page()
    title_page(pdf)

    # ---------------------------------------------------------------- 1
    pdf.add_page()
    h1(pdf, "1. La foto completa: que piezas forman el sitio")
    p(pdf,
      "El sitio web de SoluzIA esta construido con piezas de distintos proveedores que trabajan "
      "juntas. Ninguna cuesta dinero hoy: todo funciona con planes gratuitos. Esta es la lista de "
      "las seis piezas y quien las proporciona:")
    kv_list(pdf, [
        ("La pagina web", "GitHub Pages (Microsoft). Contiene el sitio completo: textos, diseno, blog."),
        ("El codigo fuente", "Un repositorio en GitHub: soluzia-knowation-consulting/soluzia-knowation-consulting.github.io"),
        ("Los DNS", "Cloudflare. Traducen soluzia.com.co a los servidores correctos."),
        ("El formulario", "Un programa en Cloudflare Workers que recibe y valida los datos (api.soluzia.com.co)."),
        ("La base de datos", "Cloudflare D1. Guarda cada mensaje recibido, para siempre."),
        ("Los correos", "Resend los envia y llegan a los buzones de Zoho de la empresa."),
    ])
    p(pdf, "El flujo completo, en una sola linea:")
    code(pdf,
         "Visitante -> GitHub Pages (sitio web)\n"
         "         -> formulario -> Worker de Cloudflare (valida)\n"
         "                      -> D1 (guarda)  +  Resend -> Zoho (correos de Federico y Jose)")

    # ---------------------------------------------------------------- 2
    pdf.add_page()
    h1(pdf, "2. Los cuatro dominios de SoluzIA y para que sirve cada uno")
    p(pdf, "SoluzIA tiene cuatro dominios de internet. Cada uno hace una cosa distinta. Conocerlos "
           "bien evita romper algo por accidente:")
    kv_list(pdf, [
        ("soluzia.com.co", "EL SITIO WEB. La pagina publica que ve todo el mundo. Vive en GitHub Pages "
                           "y sus DNS estan en Cloudflare (modo 'solo DNS', sin proxy). No tocar sus "
                           "registros DNS."),
        ("api.soluzia.com.co", "LA PUERTA TRASERA DEL FORMULARIO. Subdominio creado para el Worker de "
                               "Cloudflare. Solo recibe los envios del formulario. Lo gestiona wrangler "
                               "automaticamente."),
        ("soluzia.co", "EL CORREO DE LA EMPRESA. Alojado en Zoho (federico.urzola@, jose.rosales@). "
                       "NO TOCAR: no se agrego ni se modifico nada en su zona DNS."),
        ("soluzia.click", "EL DOMINIO DE ENVIO. Verificado en Resend para que el formulario pueda "
                          "enviar correos como notificaciones@soluzia.click. Solo contiene los "
                          "registros SPF y DKIM que pidio Resend."),
    ])
    warn(pdf,
         "La regla de oro: soluzia.com.co y api. son del sitio web; soluzia.co y soluzia.click son "
         "del correo. Nunca mezcles los registros DNS de unos y otros.")

    # ---------------------------------------------------------------- 3
    pdf.add_page()
    h1(pdf, "3. El stack explicado pieza por pieza")

    h2(pdf, "3.1  La pagina web (frontend)")
    p(pdf,
      "El sitio esta hecho con tecnologias modernas de React. No hay que saber programarlas para "
      "operar el sitio, pero conviene saber sus nombres por si algun dia contratas ayuda:")
    kv_list(pdf, [
        ("React 19", "La biblioteca de interfaz mas usada del mundo. Es el esqueleto de la pagina."),
        ("TanStack Start / Router", "Decide que contenido mostrar segun la direccion ( /trace, /en/trace...)."),
        ("Tailwind CSS 4", "La hoja de estilos: colores, margenes, tipografia, diseno responsive."),
        ("Radix UI", "Componentes accesibles: menus, acordeones, ventanas."),
        ("Vite", "La herramienta que compila todo y genera los archivos finales."),
        ("Vitest", "Las pruebas automaticas: 67 pruebas que se ejecutan antes de publicar."),
    ])
    p(pdf,
      "Un detalle util: los CONTENIDOS de las paginas no estan escritos dentro del codigo React, "
      "sino en archivos HTML sencillos en la carpeta src/content/pages (y src/content/pages/en para "
      "ingles). Ese diseno permite editar textos sin tocar programacion, y cada pagina tiene su "
      "propio archivo (Main.html, Trace.html, Contacto.html, Blog-QR.html, etc.).")

    h2(pdf, "3.2  GitHub y GitHub Pages (la publicacion)")
    p(pdf,
      "El codigo vive en GitHub. Cada vez que se suben cambios a la rama principal (main), una "
      "accion automatica (GitHub Actions, archivo .github/workflows/deploy.yml) hace tres cosas: "
      "ejecuta las 67 pruebas, compila el sitio y lo publica en GitHub Pages. Todo automatico, "
      "unos 2 o 3 minutos.")
    p(pdf,
      "El dominio soluzia.com.co apunta a GitHub Pages mediante un registro CNAME en Cloudflare. "
      "Como los DNS estan en modo 'solo DNS' (nube gris, sin proxy), el trafico de visitantes va "
      "directo a GitHub sin pasar por Cloudflare.")

    h2(pdf, "3.3  Cloudflare Workers (el cerebro del formulario)")
    p(pdf,
      "Un Worker es un pequeno programa que vive en los servidores de Cloudflare y atiende "
      "peticiones. El nuestro se llama soluzia-contacto, esta escrito en worker/src/worker.js, "
      "y responde en la direccion https://api.soluzia.com.co/contacto. Se despliega con el "
      "programa wrangler desde la carpeta worker/ del proyecto.")

    h2(pdf, "3.4  Cloudflare D1 (la base de datos)")
    p(pdf,
      "D1 es la base de datos de Cloudflare. La nuestra se llama soluzia-contacto y contiene una "
      "sola tabla, submissions, donde cae cada envio del formulario. Consultarla se explica en el "
      "otro manual: Manual-Consultas-Formulario-SoluzIA.pdf.")

    h2(pdf, "3.5  Resend (el cartero)")
    p(pdf,
      "Resend es el servicio que envia los correos de notificacion, usando el dominio verificado "
      "soluzia.click. Cada envio del formulario genera un correo con el resumen completo a "
      "federico.urzola@soluzia.co y jose.rosales@soluzia.co (buzones de Zoho).")

    h2(pdf, "3.6  Zoho (los buzones de la empresa)")
    p(pdf,
      "El correo de SoluzIA vive en Zoho sobre el dominio soluzia.co. Resend entrega alli las "
      "notificaciones del formulario. Recomendacion: marcar los correos de notificaciones@soluzia.click "
      "como 'no es spam' en Zoho para que siempre lleguen a la bandeja principal.")

    # ---------------------------------------------------------------- 4
    pdf.add_page()
    h1(pdf, "4. Como funciona una visita al sitio web")
    step(pdf, 1, "Alguien escribe soluzia.com.co en su navegador (desde Colombia, EE.UU. o donde sea).")
    step(pdf, 2, "Los DNS de Cloudflare traducen el nombre a los servidores de GitHub Pages.")
    step(pdf, 3, "GitHub Pages entrega el sitio: es estatico, rapido y gratis; sin servidores propios que mantener.")
    step(pdf, 4, "El navegador del visitante dibuja la pagina (React + Tailwind) en su idioma (es o en).")
    step(pdf, 5, "Si navega con el movil, el diseno se adapta solo (responsive).")
    p(pdf,
      "El sitio tiene dos versiones completas: espanol (soluzia.com.co) e ingles "
      "(soluzia.com.co/en/). Incluye blog de eventos, secciones por producto y SEO optimizado "
      "para palabras clave del sector (trazabilidad, FSMA 204, etc.).")

    # ---------------------------------------------------------------- 5
    pdf.add_page()
    h1(pdf, "5. Como funciona el formulario de contacto (paso a paso)")
    p(pdf, "Esto es lo que ocurre, en orden, cada vez que un cliente envia el formulario:")
    step(pdf, 1, "El visitante llena sus datos en soluzia.com.co/contacto (o /en/contact) y pulsa Enviar.")
    step(pdf, 2, "Su navegador envia los datos a https://api.soluzia.com.co/contacto (el Worker de Cloudflare).")
    step(pdf, 3, "El Worker VERIFICA que la peticion venga de soluzia.com.co (no de otro sitio).")
    step(pdf, 4, "El Worker revisa la trampa anti-spam (un campo oculto llamado 'website' que los bots rellenan).")
    step(pdf, 5, "El Worker limita a 5 envios por hora desde la misma direccion IP (contra abuso).")
    step(pdf, 6, "Valida los campos, que el cliente haya aceptado la politica de datos (check "
                 "obligatorio) y guarda todo en la base de datos D1: mensaje, soluciones de "
                 "interes, consentimientos y la hora de Colombia (created_at_co).")
    step(pdf, 7, "Llama a Resend, que envia el correo con el resumen a Federico y Jose (buzones Zoho).")
    step(pdf, 8, "El visitante ve el mensaje de confirmacion en la pagina. Todo tarda 1 o 2 segundos.")
    p(pdf,
      "Medidas de seguridad activas: verificacion de origen (CORS), trampa honeypot, limite por IP, "
      "longitud maxima de los campos, consentimiento obligatorio de la Ley 1581 de 2012 y guardado "
      "de IP/navegador para prevenir abusos. Existe ademas "
      "una verificacion humana opcional (Turnstile de Cloudflare) que se activa con el secreto "
      "TURNSTILE_SECRET si algun dia aparece spam.")

    # ---------------------------------------------------------------- 6
    pdf.add_page()
    h1(pdf, "6. Mapa de la carpeta del proyecto: que es cada archivo")
    p(pdf, "La carpeta del proyecto en tu computador es el espejo exacto del repositorio de GitHub. "
           "Lo importante:")
    kv_list(pdf, [
        ("src/content/pages/", "CONTENIDOS en espanol. Un archivo HTML por pagina: Main, Trace, "
                               "FoodAssure, IoT, People, Forms, GPT, IA, Optima, Eventos, FSMA, "
                               "Politica, Terminos, Contacto y los blogs (Blog-QR, Blog-FSMA204...)."),
        ("src/content/pages/en/", "Los mismos contenidos en ingles."),
        ("src/components/SoluziaPage.tsx", "El molde que dibuja cada pagina y contiene la logica "
                                          "del formulario (a quien enviar los datos)."),
        ("src/routes/", "Las rutas del sitio (que direccion muestra que pagina)."),
        ("src/routes/admin.tsx", "El portal interno de administracion (ver seccion 11)."),
        ("worker/", "EL BACKEND DEL FORMULARIO. Carpeta aparte con su propio programa."),
        ("worker/src/worker.js", "El codigo del Worker: valida, guarda y notifica."),
        ("worker/wrangler.toml", "La configuracion del Worker: dominio, destinatarios, base de datos."),
        ("worker/schema.sql", "La definicion de la tabla de la base de datos."),
        ("worker/README.md", "Instrucciones completas del backend, paso a paso."),
        (".github/workflows/deploy.yml", "La publicacion automatica a GitHub Pages."),
        ("public/", "Archivos publicos: sitemap, robots.txt, clave IndexNow, imagenes."),
        ("scripts/", "Generadores de estos manuales en PDF."),
    ])
    warn(pdf,
         "El archivo worker/wrangler.toml contiene la configuracion viva del backend. Si se edita, "
         "hay que volver a desplegar con 'npx wrangler deploy' desde la carpeta worker/ para que "
         "los cambios surtan efecto.")

    # ---------------------------------------------------------------- 7
    pdf.add_page()
    h1(pdf, "7. Operacion cotidiana")

    h2(pdf, "7.1  Publicar cambios en la pagina web (lo mas frecuente)")
    p(pdf, "Se hace con git. Desde la carpeta del proyecto, en una terminal:")
    code(pdf,
         'cd "C:/Users/soluz/Downloads/proyectos/pagina soluzia/soluzia-es (1)"\n'
         'git add -A\n'
         'git commit -m "Descripcion corta del cambio"\n'
         'git push origin main',
         "Subir cambios (en 2-3 minutos esta en produccion, automatico).")
    p(pdf, "Para VERIFICAR que ya esta publicado: abre soluzia.com.co y recarga con Ctrl+F5 "
           "(o mira la accion en GitHub, pestana Actions).")

    h2(pdf, "7.2  Actualizar el Worker (backend del formulario)")
    p(pdf, "Solo si se cambio algo en worker/. Desde la carpeta del proyecto:")
    code(pdf,
         'cd "C:/Users/soluz/Downloads/proyectos/pagina soluzia/soluzia-es (1)/worker"\n'
         'npx wrangler deploy',
         "Publica la ultima version del Worker (pide login la primera vez).")

    h2(pdf, "7.3  Consultar los mensajes recibidos")
    p(pdf, "Ver el manual companero: Manual-Consultas-Formulario-SoluzIA.pdf. Todo se resume en: "
           "Cloudflare -> D1 -> soluzia-contacto -> pestana Consola -> pegar consulta -> Ejecutar.")

    h2(pdf, "7.4  Ver los secretos configurados")
    p(pdf, "Los secretos son valores ocultos (como la llave de Resend) que el Worker usa pero que "
           "no se guardan en el codigo. Verlos, crearlos y borrarlos:")
    code(pdf,
         "cd worker\n"
         "npx wrangler secret list                 (ver que secretos hay)\n"
         'npx wrangler secret put NOMBRE_SECRETO   (crear o actualizar)\n'
         "npx wrangler secret delete NOMBRE_SECRETO (borrar)",
         "Secretos actuales: RESEND_API_KEY (envio de correos). TURNSTILE_SECRET es opcional.")
    warn(pdf,
         "NUNCA escribas llaves ni contrasenas en el chat, en el codigo o en archivos que se suben "
         "a GitHub. Los secretos se pegan directamente en la terminal cuando wrangler los pide.")

    h2(pdf, "7.5  Probar que todo funciona (prueba de humo)")
    step(pdf, 1, "Abre soluzia.com.co/contacto y llena el formulario con datos de prueba.")
    step(pdf, 2, "Debes ver el mensaje de exito en la pagina.")
    step(pdf, 3, "En 1 minuto deben llegar 2 correos (a Federico y Jose). Revisa spam la primera vez.")
    step(pdf, 4, "El envio queda en la base de datos (lo confirma el manual de consultas).")

    # ---------------------------------------------------------------- 8
    pdf.add_page()
    h1(pdf, "8. Limites de las capas gratuitas (y que pasa si se pasan)")
    p(pdf, "Todo el stack funciona hoy con planes gratuitos. Estos son los limites reales de cada "
           "servicio (verificados en diciembre de 2026) y que pasaria al llegar a ellos:")
    kv_list(pdf, [
        ("GitHub Pages", "Gratis para repos publicos. Limite de 1 GB de sitio publicado y 100 GB de "
                         "transferencia al mes (tope blando: avisan, no cobran de golpe). Nuestro sitio "
                         "ocupa mucho menos de 1 GB."),
        ("GitHub Actions", "Gratis e ilimitado para repos publicos: cada publicacion ejecuta las "
                           "pruebas y compila sin costo."),
        ("Cloudflare Workers", "Plan gratuito: 100.000 peticiones por dia (se renueva a medianoche "
                               "UTC). El formulario recibe pocas al dia: sobra espacio."),
        ("Cloudflare D1", "Plan gratuito: 5 GB de almacenamiento; 5 millones de filas leidas y "
                          "100.000 escrituras por dia. Un mensaje ocupa menos de 1 KB: caben cientos "
                          "de miles de envios historicos."),
        ("Resend", "Plan gratuito: 3.000 correos al mes y 100 al dia. OJO: cada destinatario cuenta: "
                   "como cada envio avisa a 2 personas, el tope real son 1.500 formularios al mes "
                   "(unos 50 al dia). Muy por encima del uso real."),
        ("Cloudflare DNS", "Gratis, sin limites practicos para nuestro caso."),
        ("IndexNow", "Gratis (indexacion en Bing/otros buscadores)."),
    ])
    p(pdf, "Que pasa si un limite se alcanza: GitHub avisa por correo antes de cobrar; Cloudflare "
           "deja de atender peticiones nuevas hasta la medianoche UTC; Resend rechaza correos hasta "
           "el dia o mes siguiente. En ningun caso hay cobros sorpresa con los planes gratuitos: "
           "simplemente el servicio se pausa. Si el negocio creciera, los planes pagos inician "
           "alrededor de 5 USD/mes (Workers) y 20 USD/mes (Resend).")

    # ---------------------------------------------------------------- 9
    pdf.add_page()
    h1(pdf, "9. Cuentas, accesos y contrasenas")
    kv_list(pdf, [
        ("GitHub", "Repositorio soluzia-knowation-consulting. Aqui vive el codigo y la publicacion. "
                   "Es la cuenta MAS IMPORTANTE: quien la controle, controla el sitio."),
        ("Cloudflare", "Cuenta soluzia.consultores.sas@gmail.com. Gestiona los DNS de los 4 dominios, "
                       "el Worker, la base de D1 y la regla de redireccion soluzia.co."),
        ("Resend", "Espacio de trabajo 'soluzia.sas'. Envia los correos del formulario. Contiene la "
                   "llave API (que vive como secreto en Cloudflare, no en Resend unicamente)."),
        ("Zoho", "Los buzones @soluzia.co de toda la empresa. Independiente del sitio web."),
        ("Registro de dominios", "Donde se compraron soluzia.com.co, soluzia.co y soluzia.click "
                                "(el .com.co y el .co con el proveedor colombiano; el .click con el "
                                "que se haya comprado). La renovacion anual es lo unico que SIEMPRE "
                                "hay que pagar."),
    ])
    warn(pdf,
         "Activa la verificacion en dos pasos (2FA) en GitHub y Cloudflare. Son las dos llaves "
         "maestras: con ellas se publica el sitio y se administra todo el backend.")

    # ---------------------------------------------------------------- 10
    pdf.add_page()
    h1(pdf, "10. Que hacer si algo falla (solucion de problemas)")
    h2(pdf, "El sitio no carga")
    step(pdf, 1, "Revisa https://www.githubstatus.com (si GitHub Pages falla, es global y pasara).")
    step(pdf, 2, "Ve a GitHub -> pestana Actions: mira si la ultima publicacion termino en rojo.")
    step(pdf, 3, "Si el dominio expiro (revisa el registrador), el sitio no abrira: renuevalo.")
    h2(pdf, "El formulario da error al enviar")
    step(pdf, 1, "Prueba el endpoint: abre una terminal y ejecuta el comando de abajo.")
    code(pdf,
         'curl -X POST "https://api.soluzia.com.co/contacto"\n'
         '  -H "Origin: https://soluzia.com.co"\n'
         '  -H "Content-Type: application/json"\n'
         '  -d \'{"name":"Test","email":"a@b.co","message":"prueba"}\'',
         "Si responde {\"ok\":true} el backend esta bien y el problema es del navegador/pagina.")
    step(pdf, 2, "Si devuelve 301 o nada: revisa Cloudflare -> Workers & Pages -> soluzia-contacto "
                 "-> este desplegado, y las reglas de redireccion de la zona soluzia.com.co.")
    h2(pdf, "Los correos no llegan")
    step(pdf, 1, "Revisa la carpeta de spam en Zoho primero.")
    step(pdf, 2, "Entra al panel de resend.com -> pestana Emails: ahi aparece cada intento de envio "
                 "con su estado (delivered, bounced...). Si no hay nada, el Worker no llamo a Resend: "
                 "verifica el secreto con 'npx wrangler secret list' (debe aparecer RESEND_API_KEY).")
    step(pdf, 3, "Si Resend dice 'domain not verified': re-verificar soluzia.click en Domains.")
    h2(pdf, "La publicacion (deploy) tardo o falla")
    p(pdf, "GitHub -> Actions -> clic en el intento rojo -> los errores se leen de arriba hacia abajo. "
           "Lo mas comun: una prueba rota (test) detiene todo antes de publicar. Ejecuta 'npm run test' "
           "en la carpeta del proyecto para reproducirlo.")

    # ---------------------------------------------------------------- 11
    pdf.add_page()
    # ---------------------------------------------------------------- 11
    pdf.add_page()
    h1(pdf, "11. El portal interno /admin")
    p(pdf,
      "Direccion: soluzia.com.co/admin. Es el centro de mando de los envios del formulario. "
      "No aparece en menus, ni en Google (noindex y bloqueado en robots.txt).")
    kv_list(pdf, [
        ("Usuario", "jose.rosales@soluzia.co (unico usuario; la contrasena solo la sabe Jose)."),
        ("Consultar", "Tabla con todos los envios: fecha de Colombia, contacto, empresa, pais,"),
        ("", "soluciones de interes, mensaje y sellos de consentimiento."),
        ("Buscar", "Por correo, nombre, empresa, mensaje o solucion."),
        ("Notas internas", "Cada envio tiene un campo de nota con boton Guardar; queda en la base."),
        ("Borrar", "Boton por fila con confirmacion individual."),
        ("Depurar", "Tres modos: borrar los mayores de N dias, borrar lo que coincida con la"),
        ("", "busqueda, o borrar TODO (exige escribir BORRAR)."),
        ("Exportar", "Boton Exportar CSV: descarga todo (o lo filtrado) listo para Excel."),
    ])
    h2(pdf, "Como funciona la seguridad del portal")
    p(pdf,
      "La contrasena NUNCA esta en la pagina: quien inspeccione el HTML o el JavaScript solo "
      "ve un formulario vacio. Al entrar, la contrasena viaja cifrada (HTTPS) al Worker, que la "
      "valida contra su hash SHA-256 guardado como secreto de Cloudflare. No existe ningun "
      "formulario de registro: nadie puede darse de alta. Maximo 5 intentos fallidos de login "
      "por hora y por IP (se registran en la tabla login_attempts). La sesion es un token "
      "firmado que vence a las 8 horas y pide re-login.")
    h2(pdf, "Si se olvida o se quiere cambiar la contrasena")
    step(pdf, 1, "Desde Git Bash, generar el hash de la nueva contrasena:")
    code(pdf,
         'python -c "import hashlib; print(hashlib.sha256(\'NUEVACLAVE\'.encode()).hexdigest())"',
         "Cambia NUEVACLAVE por la contrasena nueva. Copia el hash que imprime.")
    step(pdf, 2, "Guardar el hash en el Worker (desde la carpeta worker/):")
    code(pdf, 'echo "EL_HASH_AQUI" | npx wrangler secret put ADMIN_PASSWORD_HASH')
    p(pdf, "El cambio es inmediato: no hay que redesplegar ni avisar a nadie. La contrasena nueva "
           "no debe escribirse nunca en chats ni archivos.")

    # ---------------------------------------------------------------- 12
    pdf.add_page()
    h1(pdf, "12. Prototipar y salir de Lovable con este stack")
    p(pdf,
      "Este stack ya es una plataforma completa de prototipado: hosting, base de datos, "
      "backend, correos y autenticacion. Para todo efecto practico, es el equivalente propio "
      "de lo que ofrecen los constructores con IA tipo Lovable, pero sin creditos ni limites "
      "de mensajes, y con todo bajo control de SoluzIA:")
    kv_list(pdf, [
        ("Hosting", "GitHub Pages: gratis, publicacion automatica en ~3 minutos tras cada cambio."),
        ("Base de datos", "Cloudflare D1 (la de los formularios; sirve para cualquier prototipo)."),
        ("Backend / API", "Cloudflare Workers: cualquier endpoint y logica de negocio."),
        ("Correos", "Resend (ya verificado con soluzia.click)."),
        ("Autenticacion", "La del portal /admin, reutilizable para cualquier area privada."),
    ])
    h2(pdf, "El ciclo de prototipado")
    p(pdf,
      "Pedir la pantalla o flujo al asistente de codigo -> el construye con las pruebas "
      "automaticas corriendo -> git push -> en unos 3 minutos esta en produccion con dominio "
      "propio. Asi se construyo todo lo documentado en este manual: consentimientos, portal, "
      "manuales y cambios de contenido.")
    h2(pdf, "Como migrar un proyecto que este en Lovable")
    step(pdf, 1, "En Lovable: conectar el proyecto a un repositorio de GitHub (exportacion con un clic).")
    step(pdf, 2, "Dar el nombre del repositorio al asistente de codigo; el trae el codigo aqui.")
    step(pdf, 3, "Adaptar: lo visual (React + Tailwind) funciona igual; lo que dependa de Supabase "
                 "se recablea al Workers + D1 propio.")
    step(pdf, 4, "Publicar como ruta nueva (p. ej. /trace-landing) o como subdominio, y cancelar Lovable.")
    p(pdf,
      "Unica consideracion: si el proyecto de Lovable usa funciones avanzadas de Supabase "
      "(realtime, archivos grandes, login social), hay equivalentes en Cloudflare (R2 para "
      "archivos, Turnstile + HMAC para autenticacion), pero es adaptacion manual que hace el "
      "asistente, no algo automatico.")

    h1(pdf, "13. Glosario para no tecnicos")
    terms = [
        ("Backend", "La parte invisible de un sistema: la que recibe, valida y guarda datos. Aqui, el Worker."),
        ("Base de datos (D1)", "El archivador digital donde quedan los mensajes recibidos."),
        ("Deploy / Desplegar", "Poner en produccion, es decir, publicar la ultima version para el mundo."),
        ("DNS", "La guia telefonica de internet: traduce soluzia.com.co a numeros de servidor."),
        ("Dominio", "El nombre del sitio (soluzia.com.co). Se paga anualmente a un registrador."),
        ("Frontend", "La parte visible: lo que el visitante ve en su navegador."),
        ("GitHub", "El sitio donde vive el codigo y desde donde se publica automaticamente."),
        ("Honeypot", "Trampa para bots: campo oculto que las maquinas rellenan y las personas no."),
        ("IP", "La direccion numerica de un dispositivo en internet. Sirve para limitar envios."),
        ("Push", "El comando que sube los cambios del computador a GitHub (y dispara la publicacion)."),
        ("Repositorio (repo)", "La carpeta del proyecto en GitHub, con todo su historial de cambios."),
        ("Secret", "Dato oculto y seguro (llaves, claves) que el programa usa sin mostrarlo en el codigo."),
        ("Spam", "Mensajes no deseados enviados por bots. El formulario tiene 3 capas contra esto."),
        ("Stack", "El conjunto de tecnologias que forman el sistema (React, Cloudflare, Resend...)."),
        ("Worker", "Programa pequeno de Cloudflare que ejecuta una tarea concreta: el nuestro procesa el formulario."),
        ("Wrangler", "La herramienta oficial (command line) para desplegar y administrar Workers."),
        ("SEO", "El arte de aparecer bien en Google/Bing. Ya optimizado con sitemap, IndexNow y contenido."),
    ]
    for t, d in terms:
        pdf.set_font("Helvetica", "B", 10.5)
        pdf.set_text_color(*BLUE)
        pdf.write(6, t + ": ")
        pdf.set_font("Helvetica", "", 10.5)
        pdf.set_text_color(*DARK)
        pdf.write(6, d + "\n")
        pdf.ln(1.2)

    pdf.ln(3)
    p(pdf, "Documentos companeros: Manual-Consultas-Formulario-SoluzIA.pdf (como consultar la base "
           "de datos) y worker/README.md (instrucciones tecnicas del backend, dentro del repositorio).")

    pdf.output(PDF_PATH)
    print("PDF generado:", PDF_PATH)


if __name__ == "__main__":
    build()
