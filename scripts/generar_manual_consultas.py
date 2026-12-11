# -*- coding: utf-8 -*-
"""Genera el manual PDF de consultas de la base de datos del formulario."""
from fpdf import FPDF

PDF_PATH = r"C:\Users\soluz\Downloads\proyectos\pagina soluzia\soluzia-es (1)\Manual-Consultas-Formulario-SoluzIA.pdf"

BLUE = (11, 26, 224)
DARK = (17, 24, 39)
GRAY = (107, 114, 128)


class Manual(FPDF):
    def header(self):
        if self.page_no() > 1:
            self.set_font("Helvetica", "I", 8)
            self.set_text_color(*GRAY)
            self.cell(0, 6, "Manual de consultas - Formulario de contacto SoluzIA", align="L")
            self.cell(0, 6, f"Página {self.page_no()}", align="R")
            self.ln(10)

    def footer(self):
        self.set_y(-15)
        self.set_font("Helvetica", "I", 8)
        self.set_text_color(*GRAY)
        self.cell(0, 10, "soluzia.com.co - Base de datos Cloudflare D1: soluzia-contacto", align="C")


def title_page(pdf):
    pdf.set_fill_color(*BLUE)
    pdf.rect(0, 0, 210, 62, "F")
    pdf.set_y(18)
    pdf.set_font("Helvetica", "B", 26)
    pdf.set_text_color(255, 255, 255)
    pdf.cell(0, 12, "Manual de Consultas", align="C", new_x="LMARGIN", new_y="NEXT")
    pdf.set_font("Helvetica", "", 14)
    pdf.cell(0, 8, "Formulario de contacto de soluzia.com.co", align="C", new_x="LMARGIN", new_y="NEXT")
    pdf.set_font("Helvetica", "I", 11)
    pdf.cell(0, 8, "Guía paso a paso, sin conocimientos técnicos", align="C")
    pdf.set_y(75)
    pdf.set_text_color(*DARK)
    pdf.set_font("Helvetica", "", 11)
    pdf.multi_cell(0, 7,
        "Este manual explica cómo revisar los mensajes que envían las personas a través del "
        "formulario de contacto de la página web. Cada envío queda guardado en una base de datos "
        "en Cloudflare y además llega por correo a federico.urzola@soluzia.co y jose.rosales@soluzia.co.\n\n"
        "La base de datos se llama \"soluzia-contacto\" y la tabla donde caen los mensajes se llama "
        "\"submissions\" (envíos).")
    pdf.ln(4)
    info = [
        ("Qué necesitas", "Un navegador y tu cuenta de Cloudflare (soluzia.consultores.sas@gmail.com)."),
        ("Qué vas a lograr", "Ver, buscar, contar y exportar los contactos recibidos."),
        ("Dificultad", "Muy fácil. Todo es copiar y pegar consultas ya hechas."),
    ]
    for k, v in info:
        pdf.set_font("Helvetica", "B", 11)
        pdf.set_text_color(*BLUE)
        pdf.write(6, f"{k}:  ")
        pdf.set_font("Helvetica", "", 11)
        pdf.set_text_color(*DARK)
        pdf.write(6, v + "\n")
        pdf.ln(2)


def h1(pdf, text):
    pdf.ln(4)
    pdf.set_font("Helvetica", "B", 15)
    pdf.set_text_color(*BLUE)
    pdf.cell(0, 10, text, new_x="LMARGIN", new_y="NEXT")
    pdf.set_draw_color(*BLUE)
    pdf.set_line_width(0.6)
    pdf.line(15, pdf.get_y() + 1, 195, pdf.get_y() + 1)
    pdf.ln(5)
    pdf.set_text_color(*DARK)


def h2(pdf, text):
    pdf.ln(3)
    pdf.set_font("Helvetica", "B", 12)
    pdf.set_text_color(*DARK)
    pdf.cell(0, 8, text, new_x="LMARGIN", new_y="NEXT")
    pdf.ln(1)


def p(pdf, text):
    pdf.set_font("Helvetica", "", 11)
    pdf.set_text_color(*DARK)
    pdf.multi_cell(0, 6.5, text)
    pdf.ln(1)


def code(pdf, text, caption=None):
    if caption:
        pdf.set_font("Helvetica", "B", 10.5)
        pdf.set_text_color(*GRAY)
        pdf.multi_cell(0, 6, caption, new_x="LMARGIN", new_y="NEXT")
    pdf.set_x(15)
    pdf.set_font("Courier", "", 10)
    pdf.set_fill_color(238, 240, 245)
    pdf.set_text_color(30, 30, 40)
    pdf.multi_cell(0, 6, text, fill=True, new_x="LMARGIN", new_y="NEXT")
    pdf.ln(2.5)
    pdf.set_text_color(*DARK)


def step(pdf, n, text):
    pdf.set_font("Helvetica", "B", 11)
    pdf.set_text_color(*BLUE)
    pdf.cell(9, 7, f"{n}.")
    pdf.set_font("Helvetica", "", 11)
    pdf.set_text_color(*DARK)
    pdf.multi_cell(0, 6.5, text)
    pdf.ln(0.5)


def build():
    pdf = Manual(format="A4")
    pdf.set_margins(15, 12, 15)
    pdf.set_auto_page_break(auto=True, margin=18)
    pdf.add_page()
    title_page(pdf)

    pdf.add_page()
    h1(pdf, "1. ¿Dónde quedan guardados los mensajes?")
    p(pdf,
      "Cuando alguien llena el formulario en soluzia.com.co/contacto (o la versión en inglés "
      "/en/contact), tres cosas pasan automáticamente:")
    p(pdf,
      "1) Los datos se guardan en la base de datos \"soluzia-contacto\" (en Cloudflare).\n"
      "2) Llega un correo con el resumen a Federico y José.\n"
      "3) Los datos también se pueden consultar cuando quieras, aunque el correo se haya borrado.")
    p(pdf,
      "Este manual cubre la tercera parte: consultar la base de datos. No hay que instalar nada; "
      "se hace desde el panel de Cloudflare en el navegador.")
    pdf.ln(2)
    pdf.set_fill_color(230, 243, 255)
    pdf.set_font("Helvetica", "B", 11)
    pdf.set_text_color(*BLUE)
    pdf.multi_cell(0, 6.5,
        "ATAJO: el portal interno soluzia.com.co/admin permite ver, buscar, exportar a CSV y "
        "borrar envios SIN escribir SQL. Este manual es el camino directo a la base de datos, "
        "para cuando se necesita algo mas preciso o el portal no este a mano.",
        fill=True, new_x="LMARGIN", new_y="NEXT")
    pdf.ln(2)
    pdf.set_text_color(*DARK)

    h1(pdf, "2. Cómo entrar a la base de datos (paso a paso)")
    step(pdf, 1, "Abre dash.cloudflare.com e inicia sesión con el correo soluzia.consultores.sas@gmail.com.")
    step(pdf, 2, "En el menú de la izquierda, busca \"Almacenamiento y bases de datos\" (Storage & Databases).")
    step(pdf, 3, "Haz clic en \"D1 SQL Database\".")
    step(pdf, 4, "Verás la base llamada \"soluzia-contacto\". Haz clic sobre ella.")
    step(pdf, 5, "Arriba verás pestañas. Las dos que te importan:")
    p(pdf,
      "- \"Tablas\" (Tables): muestra la tabla \"submissions\" con los datos como una hoja de Excel.\n"
      "- \"Consola\" (Console): aquí puedes pegar las consultas de la sección 4 y pulsar \"Ejecutar\" (Run).")
    p(pdf,
      "Sugerencia: entra primero a la pestaña \"Tablas\", haz clic en \"submissions\" y usa el botón de "
      "\"Ver datos\" (Browse/View data). Es la forma más simple de ver los últimos mensajes sin escribir nada.")

    pdf.add_page()
    h1(pdf, "3. Qué significa cada columna")
    p(pdf, "Así se lee la tabla \"submissions\":")
    cols = [
        ("id", "Número consecutivo del envío (1, 2, 3...)."),
        ("created_at_co", "Fecha y hora de COLOMBIA en que se envió. Usa esta para revisar."),
        ("created_at", "Fecha y hora en UTC (hora universal). No uses esta; usa created_at_co."),
        ("name", "Nombre de la persona que escribió."),
        ("email", "Correo de la persona. Respóndele a este correo."),
        ("phone", "Teléfono (si lo dio)."),
        ("company", "Empresa (si la dio)."),
        ("country", "País (si lo dio)."),
        ("message", "El mensaje completo que escribió."),
        ("locale", "Idioma en que estaba la página: es = español, en = inglés."),
        ("products", "Soluciones que le interesaron al cliente (selección múltiple)."),
        ("consent", "Aceptó la política de datos (1 = sí). Es obligatorio en el formulario."),
        ("marketing_optin", "Aceptó recibir comunicaciones comerciales (1 = sí)."),
        ("ip / user_agent", "Datos técnicos anti-spam. Puedes ignorarlos."),
    ]
    pdf.set_font("Helvetica", "B", 10.5)
    pdf.set_fill_color(230, 233, 240)
    pdf.cell(0, 7, "Columna y significado:", new_x="LMARGIN", new_y="NEXT")
    pdf.ln(1)
    for c, d in cols:
        pdf.set_font("Courier", "", 9.5)
        pdf.set_text_color(*BLUE)
        pdf.write(6, c + ": ")
        pdf.set_font("Helvetica", "", 10)
        pdf.set_text_color(*DARK)
        pdf.write(6, d + "\n")
        pdf.ln(1.5)

    pdf.add_page()
    h1(pdf, "4. Consultas listas para copiar y pegar")
    p(pdf,
      "Entra a la pestaña \"Consola\" (Console) de la base soluzia-contacto, pega UNA consulta a la "
      "vez y pulsa \"Ejecutar\" (Run). Abajo de cada consulta te decimos qué hace.")

    h2(pdf, "4.1  Ver los últimos 20 mensajes recibidos")
    code(pdf,
         "SELECT name, email, phone, company, country,\n"
         "       message, locale, created_at_co\n"
         "FROM submissions\n"
         "ORDER BY id DESC\n"
         "LIMIT 20;",
         "La consulta más usada. Muestra los contactos más recientes, el más nuevo primero.")

    h2(pdf, "4.2  Ver TODO lo recibido (toda la tabla)")
    code(pdf,
         "SELECT name, email, phone, company, country,\n"
         "       message, locale, created_at_co\n"
         "FROM submissions\n"
         "ORDER BY id DESC;",
         "Igual que la anterior pero sin límite: lista todos los envíos históricos.")

    h2(pdf, "4.3  ¿Cuántos contactos he recibido en total?")
    code(pdf, "SELECT COUNT(*) AS total FROM submissions;", "Devuelve un número: la cantidad total de formularios recibidos.")

    h2(pdf, "4.4  Mensajes de los últimos 7 días")
    code(pdf,
         "SELECT name, email, message, created_at_co\n"
         "FROM submissions\n"
         "WHERE created_at >= datetime('now', '-7 days')\n"
         "ORDER BY id DESC;",
         "Filtra lo recibido en la última semana.")

    h2(pdf, "4.5  Buscar por correo de la persona")
    code(pdf,
         "SELECT * FROM submissions\n"
         "WHERE email LIKE '%@ejemplo.com'\n"
         "ORDER BY id DESC;",
         "Cambia @ejemplo.com por el dominio que buscas. Encuentra todos los envíos de ese correo.")

    h2(pdf, "4.6  Buscar una palabra en los mensajes")
    code(pdf,
         "SELECT name, email, message, created_at_co\n"
         "FROM submissions\n"
         "WHERE message LIKE '%trazabilidad%'\n"
         "ORDER BY id DESC;",
         "Cambia trazabilidad por la palabra que quieras. Sirve para encontrar mensajes que mencionen un tema.")

    h2(pdf, "4.7  Ver solo los mensajes escritos en inglés")
    code(pdf,
         "SELECT name, email, message, created_at_co\n"
         "FROM submissions\n"
         "WHERE locale = 'en'\n"
         "ORDER BY id DESC;",
         "Filtra los contactos que llegaron desde la página en inglés (locale = 'en').")

    h2(pdf, "4.8  Mensajes de un mes específico (ejemplo: diciembre 2026)")
    code(pdf,
         "SELECT name, email, message, created_at_co\n"
         "FROM submissions\n"
         "WHERE created_at_co LIKE '2026-12%'\n"
         "ORDER BY id DESC;",
         "Cambia 2026-12 por el año y mes que quieras revisar.")

    h2(pdf, "4.9  Contactos interesados en una solución específica")
    code(pdf,
         "SELECT name, email, message, created_at_co\n"
         "FROM submissions\n"
         "WHERE products LIKE '%Trace%'\n"
         "ORDER BY id DESC;",
         "Cambia Trace por la solución buscada (Trace, FoodAssure, IoT, People, Agentic, Optima, Forms).")

    h2(pdf, "4.10  Clientes que aceptaron recibir comunicaciones comerciales")
    code(pdf,
         "SELECT name, email, created_at_co\n"
         "FROM submissions\n"
         "WHERE marketing_optin = 1\n"
         "ORDER BY id DESC;",
         "Lista para envíos comerciales: quienes marcaron el check opcional (1 = aceptó).")

    pdf.add_page()
    h1(pdf, "5. Cómo exportar a Excel")
    step(pdf, 1, "Ejecuta cualquiera de las consultas de la sección 4.")
    step(pdf, 2, "En los resultados, busca el botón de descarga (icono de flecha hacia abajo, \"Export\" o \"Download\").")
    step(pdf, 3, "Descarga los resultados en formato CSV.")
    step(pdf, 4, "Abre el archivo CSV con Excel o Google Sheets. Si Excel lo abre todo en una columna, usa Datos > Desde texto/CSV y elige punto y coma (;) como separador.")

    h1(pdf, "6. Preguntas frecuentes")
    h2(pdf, "¿Se borró un correo de contacto por accidente?")
    p(pdf, "No hay problema: el mensaje sigue en la base de datos. Usa la consulta 4.2 para ver todo y localízalo por fecha o correo.")

    h2(pdf, "¿Por qué hay dos columnas de fecha?")
    p(pdf, "created_at es la hora universal (UTC) y created_at_co es la misma hora convertida a hora de Colombia. Para tu tranquilidad usa siempre created_at_co.")

    h2(pdf, "¿Puedo dañar algo ejecutando consultas?")
    p(pdf, "Las consultas de la sección 4 solo LEEN información: no borran ni modifican nada. Evita ejecutar comandos que empiecen por DELETE, UPDATE o DROP si no estás seguro.")

    h2(pdf, "¿Los correos siguen llegando normal?")
    p(pdf, "Sí. La base de datos es una copia de seguridad adicional; el correo con el resumen llega a federico.urzola@soluzia.co y jose.rosales@soluzia.co por cada envío.")

    h2(pdf, "¿Cuánto se puede guardar?")
    p(pdf, "El plan de Cloudflare D1 incluye 5 GB, equivalente a cientos de miles de mensajes. No te preocupes por el espacio.")

    pdf.output(PDF_PATH)
    print("PDF generado:", PDF_PATH)


if __name__ == "__main__":
    build()
