(function(){
  "use strict";

  var DICT = {
    "meta.title": {
      es: "Escuelas Deportivas Municipales · San Miguel de Salinas 2026/2027",
      en: "Municipal Sports Schools · San Miguel de Salinas 2026/2027"
    },
    "meta.description": {
      es: "Escuelas Deportivas Municipales de San Miguel de Salinas, temporada 2026/2027. Tenis, pádel, atletismo, patinaje y Aula de Arte y Danza. Inscripciones, precios y calendario.",
      en: "Municipal Sports Schools of San Miguel de Salinas, 2026/2027 season. Tennis, padel, athletics, skating and the Art & Dance Classroom. Registration, fees and calendar."
    },

    "nav.escuelas": { es: "Escuelas", en: "Sports Schools" },
    "nav.danza": { es: "Arte y Danza", en: "Art & Dance" },
    "nav.danza2": { es: "Danza", en: "Dance" },
    "nav.inscripciones": { es: "Inscripciones", en: "Registration" },
    "nav.precios": { es: "Precios", en: "Fees" },
    "nav.calendario": { es: "Calendario", en: "Calendar" },
    "nav.contacto": { es: "Contacto", en: "Contact" },

    "hero.eyebrow": { es: "Concejalía de Deportes · Ayuntamiento de San Miguel de Salinas", en: "Sports Department · Town Hall of San Miguel de Salinas" },
    "hero.season": { es: "Temporada 2026/2027", en: "2026/2027 Season" },
    "hero.h1": { es: "Escuelas Deportivas Municipales", en: "Municipal Sports Schools" },
    "hero.lede": {
      es: "Tenis, pádel, atletismo, patinaje y Aula de Arte y Danza. Anímate a apuntar a tus hijos e hijas a una temporada completa para aprender, moverse, hacer amigos y disfrutar del deporte y el arte en San Miguel de Salinas.",
      en: "Tennis, padel, athletics, skating and the Art & Dance Classroom. Sign your children up for a full season to learn, get moving, make friends and enjoy sport and art in San Miguel de Salinas."
    },
    "hero.cta1": { es: "Cómo inscribirse", en: "How to register" },
    "hero.cta2": { es: "Ver actividades", en: "See activities" },
    "hero.ticket.title": { es: "Fechas clave de inscripción", en: "Key registration dates" },
    "hero.ticket.r1k": { es: "Ya inscritos 25/26", en: "Already enrolled 25/26" },
    "hero.ticket.r1v": { es: "Desde el 11 de agosto", en: "From August 11" },
    "hero.ticket.r2k": { es: "Nuevas inscripciones", en: "New registrations" },
    "hero.ticket.r2v": { es: "Desde el 14 de agosto", en: "From August 14" },
    "hero.ticket.r3k": { es: "Horario presencial", en: "In-person hours" },
    "hero.ticket.r3v": { es: "8:30 a 14:30 h", en: "8:30 am to 2:30 pm" },
    "hero.ticket.r4k": { es: "Inicio de actividad", en: "Activities start" },
    "hero.ticket.r4v": { es: "9 de septiembre", en: "September 9" },

    "objetivo.eyebrow": { es: "Objetivo general", en: "Our goal" },
    "objetivo.h2": { es: "Qué buscamos esta temporada", en: "What we're aiming for this season" },
    "objetivo.quote": {
      es: "Promover la práctica deportiva y artística entre niños, niñas y jóvenes del municipio, favoreciendo hábitos saludables, aprendizaje progresivo, convivencia, esfuerzo, respeto, inclusión y disfrute.",
      en: "To promote sport and artistic practice among the children and young people of the municipality, fostering healthy habits, progressive learning, togetherness, effort, respect, inclusion and enjoyment."
    },
    "objetivo.chip1": { es: "Hábitos saludables", en: "Healthy habits" },
    "objetivo.chip2": { es: "Aprendizaje progresivo", en: "Progressive learning" },
    "objetivo.chip3": { es: "Convivencia", en: "Togetherness" },
    "objetivo.chip4": { es: "Esfuerzo", en: "Effort" },
    "objetivo.chip5": { es: "Respeto", en: "Respect" },
    "objetivo.chip6": { es: "Inclusión", en: "Inclusion" },
    "objetivo.chip7": { es: "Disfrute", en: "Enjoyment" },

    "escuelas.eyebrow": { es: "Escuelas Deportivas Municipales", en: "Municipal Sports Schools" },
    "escuelas.h2": { es: "Deportes y actividades", en: "Sports and activities" },
    "escuelas.p": {
      es: "Cuatro escuelas deportivas para niños, niñas y jóvenes del municipio. Plazas limitadas, con preferencia para los niños y niñas empadronados/as en San Miguel de Salinas.",
      en: "Four sports schools for the children and young people of the municipality. Places are limited, with priority for children registered as residents of San Miguel de Salinas."
    },

    "common.escuela_deportiva": { es: "Escuela deportiva", en: "Sports school" },
    "common.edad": { es: "Edad", en: "Age" },
    "common.anio_nacimiento": { es: "Año de nacimiento", en: "Year of birth" },
    "common.instalacion": { es: "Instalación:", en: "Facility:" },
    "common.cuando": { es: "Cuándo", en: "When" },

    "shared.age_5_15": { es: "De 5 a 15 años", en: "Ages 5 to 15" },
    "shared.year_2011_2021": { es: "2011 a 2021", en: "2011 to 2021" },
    "shared.age_5_12": { es: "De 5 a 12 años", en: "Ages 5 to 12" },
    "shared.year_2014_2021": { es: "2014 a 2021", en: "2014 to 2021" },

    "day.lm": { es: "Lunes y miércoles", en: "Mondays and Wednesdays" },
    "day.mj": { es: "Martes y jueves", en: "Tuesdays and Thursdays" },
    "day.sab": { es: "Sábados", en: "Saturdays" },

    "tenis.name": { es: "Tenis", en: "Tennis" },
    "tenis.desc": {
      es: "Iniciar y perfeccionar los golpes básicos, mejorar coordinación, desplazamientos, control de pelota, normas de juego, concentración, autonomía y respeto al rival.",
      en: "Learning and refining basic strokes, improving coordination, movement, ball control, game rules, concentration, independence and respect for opponents."
    },
    "tenis.install": { es: "Pistas de Tenis Municipales, C. Mar Mediterráneo B.C.B", en: "Municipal Tennis Courts, C. Mar Mediterráneo B.C.B" },

    "padel.name": { es: "Pádel", en: "Padel" },
    "padel.desc": {
      es: "Aprender fundamentos técnicos y tácticos, mejorar golpeo, colocación, juego en pareja, comunicación, cooperación, toma de decisiones y hábitos deportivos saludables.",
      en: "Learning technical and tactical fundamentals, improving shots, positioning, doubles play, communication, cooperation, decision-making and healthy sporting habits."
    },
    "padel.install": { es: "Pistas de Pádel Municipales, C. Mar Mediterráneo B.C.B", en: "Municipal Padel Courts, C. Mar Mediterráneo B.C.B" },

    "atletismo.name": { es: "Atletismo", en: "Athletics" },
    "atletismo.desc": {
      es: "Desarrollar habilidades motrices básicas: carrera, salto, lanzamiento, velocidad, resistencia, coordinación, agilidad, superación personal y trabajo en grupo.",
      en: "Developing basic motor skills: running, jumping, throwing, speed, endurance, coordination, agility, personal improvement and teamwork."
    },
    "atletismo.install": { es: "Pista de Atletismo Municipal, Carrer Maisa Lloret, 1", en: "Municipal Athletics Track, Carrer Maisa Lloret, 1" },

    "patinaje.name": { es: "Patinaje", en: "Skating" },
    "patinaje.desc": {
      es: "Mejorar equilibrio, coordinación, desplazamientos, frenada, giros, seguridad sobre patines, confianza, autonomía y hábitos de protección.",
      en: "Improving balance, coordination, movement, braking, turns, confidence on skates, independence and safety habits."
    },
    "patinaje.install": { es: "IES Los Alcores, C. San Rafael, 17", en: "IES Los Alcores, C. San Rafael, 17" },

    "danza.eyebrow": { es: "Aula de Arte y Danza", en: "Art & Dance Classroom" },
    "danza.h2": { es: "Danza, ritmo y expresión", en: "Dance, rhythm and expression" },
    "danza.p": {
      es: "Actividad orientada al desarrollo artístico, expresivo y corporal del alumnado mediante la danza, el ritmo, la creatividad y el trabajo escénico. Favorece la expresión corporal, coordinación, musicalidad, creatividad, memoria coreográfica, autoestima, trabajo en equipo y participación en actuaciones municipales.",
      en: "An activity focused on students' artistic, expressive and physical development through dance, rhythm, creativity and stagework. It builds body expression, coordination, musicality, creativity, choreographic memory, self-esteem, teamwork and participation in municipal performances."
    },
    "danza.kids.name": { es: "Danza Kids", en: "Dance Kids" },
    "danza.kids.age": { es: "De 3 a 6 años · nacidos entre 2020 y 2023", en: "Ages 3 to 6 · born between 2020 and 2023" },
    "danza.kids.sched": { es: "Martes y jueves · 17:30 – 18:30 h", en: "Tuesdays and Thursdays · 5:30–6:30 pm" },
    "danza.kids.desc": {
      es: "Iniciación al movimiento, ritmo, expresión corporal, coordinación básica, creatividad, juegos musicales y socialización.",
      en: "An introduction to movement, rhythm, body expression, basic coordination, creativity, musical games and socialising."
    },
    "danza.junior.name": { es: "Danza Junior", en: "Dance Junior" },
    "danza.junior.age": { es: "De 7 a 9 años · nacidos entre 2017 y 2019", en: "Ages 7 to 9 · born between 2017 and 2019" },
    "danza.junior.sched": { es: "Martes y jueves · 18:30 – 20:00 h", en: "Tuesdays and Thursdays · 6:30–8:00 pm" },
    "danza.junior.desc": {
      es: "Mejora de técnica básica, coordinación, ritmo, memoria coreográfica, expresión artística, trabajo grupal y confianza escénica.",
      en: "Building basic technique, coordination, rhythm, choreographic memory, artistic expression, group work and stage confidence."
    },
    "danza.teens.name": { es: "Danza Teens", en: "Dance Teens" },
    "danza.teens.age": { es: "A partir de 10 años · nacidos en 2016 o antes", en: "Ages 10 and up · born in 2016 or earlier" },
    "danza.teens.sched": { es: "Lunes y miércoles · 18:00 – 19:30 h", en: "Mondays and Wednesdays · 6:00–7:30 pm" },
    "danza.teens.desc": {
      es: "Perfeccionamiento de técnica, expresión corporal, interpretación musical, coreografías, presencia escénica, creatividad y trabajo colectivo.",
      en: "Refining technique, body expression, musical interpretation, choreography, stage presence, creativity and group work."
    },

    "inscripciones.eyebrow": { es: "Cómo apuntarse", en: "How to sign up" },
    "inscripciones.h2": { es: "Inscripciones", en: "Registration" },
    "inscripciones.p": {
      es: "La inscripción deberá ir acompañada del primer pago obligatorio. Tendrán preferencia los niños y niñas empadronados/as en San Miguel de Salinas.",
      en: "Registration must be accompanied by the compulsory first payment. Priority will be given to children registered as residents of San Miguel de Salinas."
    },
    "inscripciones.k_inicio": { es: "Inicio", en: "Start date" },
    "inscripciones.v_inicio": {
      es: "Martes 11 de agosto para los ya inscritos/as en la temporada 2025/2026, y a partir del 14 de agosto para los nuevos inscritos/as.",
      en: "Tuesday, August 11 for those already enrolled in the 2025/2026 season, and from August 14 for new registrations."
    },
    "inscripciones.k_presencial": { es: "Presencial", en: "In person" },
    "inscripciones.v_presencial": { es: "Ayuntamiento de San Miguel de Salinas, de 8:30 h a 14:30 h.", en: "San Miguel de Salinas Town Hall, from 8:30 am to 2:30 pm." },
    "inscripciones.k_online": { es: "Online", en: "Online" },
    "inscripciones.v_online": {
      es: 'Descarga y rellena el <a href="https://www.sanmigueldesalinas.es/escuelas-deportivas-municipales-de-san-miguel-de-salinas-%c2%b7-temporada-2026-2027/" target="_blank" rel="noopener">formulario de inscripción</a> y envíalo junto con el justificante de pago por WhatsApp al 673 501 180 o por correo a <a href="mailto:deportes@sanmigueldesalinas.es">deportes@sanmigueldesalinas.es</a>.',
      en: 'Download and fill in the <a href="https://www.sanmigueldesalinas.es/escuelas-deportivas-municipales-de-san-miguel-de-salinas-%c2%b7-temporada-2026-2027/" target="_blank" rel="noopener">registration form</a> and send it together with proof of payment via WhatsApp to 673 501 180 or by email to <a href="mailto:deportes@sanmigueldesalinas.es">deportes@sanmigueldesalinas.es</a>.'
    },
    "inscripciones.k_contacto": { es: "Contacto", en: "Contact" },
    "inscripciones.v_contacto": {
      es: '<a href="mailto:deportes@sanmigueldesalinas.es">deportes@sanmigueldesalinas.es</a> · 673 501 180',
      en: '<a href="mailto:deportes@sanmigueldesalinas.es">deportes@sanmigueldesalinas.es</a> · 673 501 180'
    },
    "inscripciones.k_pago": { es: "Pago", en: "Payment" },
    "inscripciones.v_pago": {
      es: "Presencial: pago con tarjeta bancaria en el Ayuntamiento. Online: ingreso bancario con justificante adjunto en el formulario. No se podrá inscribir ningún alumno/a sin realizar el primer pago.",
      en: "In person: card payment at the Town Hall. Online: bank transfer with proof of payment attached to the form. No student can be enrolled without making the first payment."
    },
    "inscripciones.antes": { es: "Antes de empezar", en: "Before you start" },
    "inscripciones.step1": { es: "Elegir actividad y horario preferente.", en: "Choose your preferred activity and time slot." },
    "inscripciones.step2": { es: "Realizar la inscripción junto con el abono de la primera cuota, desde el 11 de agosto.", en: "Register and pay the first instalment, from August 11 onwards." },
    "inscripciones.step3": { es: "Adjuntar documentación si se solicita bonificación.", en: "Attach supporting documents if requesting a discount." },
    "inscripciones.step4": { es: "Esperar la confirmación de plaza y grupo.", en: "Wait for confirmation of your place and group." },
    "inscripciones.step5": { es: "Preparar el material personal.", en: "Get your personal equipment ready." },
    "inscripciones.step6": { es: "Comenzar la actividad el 9 de septiembre.", en: "Start the activity on September 9." },

    "precios.eyebrow": { es: "Cuotas de la temporada", en: "Season fees" },
    "precios.h2": { es: "Precios", en: "Fees" },
    "precios.escuelas.h3": { es: "Escuelas Deportivas", en: "Sports Schools" },
    "precios.escuelas.sub": { es: "Atletismo, Tenis, Pádel y Patinaje — precio por alumno/a y deporte", en: "Athletics, Tennis, Padel and Skating — price per student and sport" },
    "precios.escuelas.sub2": { es: "Precio por alumno/a y deporte", en: "Price per student and sport" },
    "precios.escuelas.bonif": {
      es: "<b>Precio bonificado (−15 %):</b> 76,50 € temporada completa · 38,25 € en la inscripción + 38,25 € en enero. Bonificación para familias numerosas o personas paradas de larga duración acreditadas, residentes en San Miguel de Salinas.",
      en: "<b>Discounted fee (−15%):</b> €76.50 for the full season · €38.25 at registration + €38.25 in January. Discount available for large families or long-term unemployed people with proof of status, resident in San Miguel de Salinas."
    },
    "precios.danza.h3": { es: "Aula de Arte y Danza", en: "Art & Dance Classroom" },
    "precios.danza.sub": { es: "Precio por alumno/a", en: "Price per student" },
    "precios.danza.bonif": {
      es: "<b>Precio bonificado (−15 %):</b> 153 € temporada completa · 76,50 € en la inscripción + 76,50 € en enero. Misma bonificación para familias numerosas o personas paradas de larga duración acreditadas, residentes en San Miguel de Salinas.",
      en: "<b>Discounted fee (−15%):</b> €153 for the full season · €76.50 at registration + €76.50 in January. Same discount for large families or long-term unemployed people with proof of status, resident in San Miguel de Salinas."
    },

    "label.temporada_completa": { es: "Temporada completa", en: "Full season" },
    "label.primer_pago": { es: "Primer pago", en: "First payment" },
    "label.en_inscripcion": { es: "En la inscripción", en: "At registration" },
    "label.segundo_pago": { es: "Segundo pago", en: "Second payment" },
    "label.en_enero": { es: "En enero", en: "In January" },

    "calendario.h2": { es: "Calendario", en: "Calendar" },
    "calendario.inicio.label": { es: "Inicio", en: "Start" },
    "calendario.inicio.title": { es: "9 de septiembre de 2026", en: "September 9, 2026" },
    "calendario.inicio.desc": { es: "Arranque de todas las actividades de la temporada.", en: "Kick-off of all activities for the season." },
    "calendario.navidad.label": { es: "Vacaciones de Navidad", en: "Christmas break" },
    "calendario.navidad.title": { es: "Del 22 de diciembre de 2026 al 6 de enero de 2027", en: "From December 22, 2026 to January 6, 2027" },
    "calendario.pascua.label": { es: "Vacaciones de Pascua", en: "Easter break" },
    "calendario.pascua.title": { es: "Del 25 de marzo al 5 de abril de 2027", en: "From March 25 to April 5, 2027" },
    "calendario.pausa.desc": { es: "Sin sesiones ordinarias durante estas fechas.", en: "No regular sessions during these dates." },
    "calendario.fin.label": { es: "Finalización", en: "End of season" },
    "calendario.fin.title": { es: "18 de junio de 2027", en: "June 18, 2027" },
    "calendario.fin.desc": { es: "Cierre de la temporada de Escuelas Deportivas y Aula de Arte y Danza.", en: "Closing of the Sports Schools and Art & Dance Classroom season." },
    "calendario.festivos_titulo": { es: "Festivos sin actividad", en: "Public holidays with no activity" },
    "calendario.festivo1": { es: "29 de septiembre", en: "September 29" },
    "calendario.festivo2": { es: "9 y 10 de octubre", en: "October 9–10" },
    "calendario.festivo3": { es: "8 de diciembre", en: "December 8" },
    "calendario.festivo4": { es: "20 de febrero", en: "February 20" },
    "calendario.festivo5": { es: "19 y 20 de marzo", en: "March 19–20" },
    "calendario.festivo6": { es: "1 de mayo", en: "May 1" },
    "calendario.festivos_nota": { es: "Estos días no se realizarán sesiones ordinarias.", en: "There will be no regular sessions on these dates." },

    "jornadas.eyebrow": { es: "Además de las clases", en: "Beyond the classes" },
    "jornadas.h2": { es: "Jornadas y eventos especiales", en: "Special events" },
    "jornadas.p": {
      es: "Cada disciplina tiene su propia cita especial durante la temporada, además de un gran día para disfrutar en familia.",
      en: "Each discipline has its own special event during the season, plus one big day to enjoy together as a family."
    },
    "jornadas.puertas.tag": { es: "Puertas abiertas", en: "Open house" },
    "jornadas.puertas.titulo": { es: "Invita un amigo/a", en: "Bring a friend" },
    "jornadas.puertas.fecha": { es: "8, 9, 10 y 11 de septiembre", en: "September 8–11" },
    "jornadas.puertas.hora": { es: "18:00 a 20:00 h", en: "6:00 to 8:00 pm" },
    "jornadas.puertas.desc": {
      es: "Jornada de puertas abiertas y gratuitas para que los niños y niñas prueben las actividades acompañados de un amigo o amiga: la oportunidad perfecta para conocer deportes, instalaciones y monitores/as antes de inscribirse.",
      en: "Free open-house sessions where children can try out the activities together with a friend: the perfect chance to get to know the sports, facilities and coaches before signing up."
    },
    "jornadas.danza.titulo": { es: "Actuaciones de la Escuela de Danza", en: "Dance School performances" },
    "jornadas.danza.navidad_k": { es: "Navidad", en: "Christmas" },
    "jornadas.danza.navidad_v": { es: "Exhibición Feria de Navidad", en: "Christmas Fair exhibition" },
    "jornadas.danza.carnaval_k": { es: "Carnaval", en: "Carnival" },
    "jornadas.danza.carnaval_v": { es: "Actuación de Carnaval", en: "Carnival performance" },
    "jornadas.danza.fin_k": { es: "Fin de curso", en: "End of year" },
    "jornadas.danza.fin_v": { es: "Actuación de cierre de escuela", en: "End-of-school performance" },
    "jornadas.danza.nota": { es: "Las fechas y horarios concretos se comunicarán a las familias con antelación.", en: "Exact dates and times will be communicated to families in advance." },
    "jornadas.padel.titulo": { es: "Torneo Navideño", en: "Christmas Tournament" },
    "jornadas.padel.cuando": { es: "Diciembre / Enero", en: "December / January" },
    "jornadas.padel.desc": { es: "Torneo especial de Navidad abierto al alumnado de la escuela de pádel, fuera de la programación ordinaria.", en: "Special Christmas tournament open to padel school students, outside the regular schedule." },
    "jornadas.tenis.titulo": { es: "Torneo de Pascua", en: "Easter Tournament" },
    "jornadas.tenis.cuando": { es: "Marzo / Abril", en: "March / April" },
    "jornadas.tenis.desc": { es: "Torneo especial de Pascua para poner en práctica lo aprendido durante la temporada.", en: "Special Easter tournament to put what's been learned during the season into practice." },
    "jornadas.atletismo.titulo": { es: "Carreras populares", en: "Local fun runs" },
    "jornadas.atletismo.cuando": { es: "Según calendario de carreras", en: "Depending on the race calendar" },
    "jornadas.atletismo.desc": { es: "Participación en carreras populares organizadas en municipios cercanos, como experiencia de competición fuera de la pista.", en: "Taking part in popular races held in nearby towns, as a competitive experience away from the track." },
    "jornadas.patinaje.titulo": { es: "Competición de destrezas", en: "Skills competition" },
    "jornadas.patinaje.cuando": { es: "Mayo", en: "May" },
    "jornadas.patinaje.desc": { es: "Competición de habilidades y destrezas sobre patines para todos los grupos de la escuela.", en: "A skills competition on skates for all groups in the school." },
    "jornadas.familia.tag": { es: "Todas las escuelas", en: "All schools" },
    "jornadas.familia.titulo": { es: "Día de la Familia", en: "Family Day" },
    "jornadas.familia.desc": {
      es: "Una gymkhana multideportiva abierta a todas las disciplinas en la que niños, niñas y sus familias podrán participar juntos: la gran jornada de convivencia de la temporada.",
      en: "A multi-sport gymkhana open to all disciplines where children and their families can take part together: the season's big get-together."
    },

    "extra.eyebrow": { es: "Buen saber", en: "Good to know" },
    "extra.h2": { es: "Antes de la primera clase", en: "Before the first class" },
    "extra.camiseta.h4": { es: "Camiseta municipal", en: "Municipal T-shirt" },
    "extra.camiseta.p": {
      es: "Con la inscripción, cada alumno/a recibirá una camiseta de las Escuelas Deportivas Municipales. Se entregará durante el <b>primer mes</b> de cada actividad.",
      en: "With registration, each student will receive a Municipal Sports Schools T-shirt. It will be handed out during the <b>first month</b> of each activity."
    },
    "extra.material.h4": { es: "Material necesario", en: "What to bring" },
    "extra.material.p": { es: "El equipamiento personal corre a cargo de las familias.", en: "Personal equipment is the family's responsibility." },
    "extra.material.todas_label": { es: "Todas las actividades", en: "All activities" },
    "extra.material.li1": { es: "Ropa deportiva", en: "Sportswear" },
    "extra.material.li2": { es: "Calzado adecuado", en: "Suitable footwear" },
    "extra.material.li3": { es: "Protección solar y/o gorra", en: "Sun protection and/or a cap" },
    "extra.material.li4": { es: "Botella de agua", en: "Water bottle" },
    "extra.material.especifico_label": { es: "Específico por deporte", en: "Sport-specific" },
    "extra.material.patinaje": { es: "<b>Patinaje:</b> patines, casco y protecciones", en: "<b>Skating:</b> skates, helmet and protective gear" },
    "extra.material.tenis": { es: "<b>Tenis:</b> raqueta", en: "<b>Tennis:</b> racket" },
    "extra.material.padel": { es: "<b>Pádel:</b> pala", en: "<b>Padel:</b> paddle" },

    "normas.titulo": { es: "Normas básicas", en: "Basic rules" },
    "normas.1": {
      es: "Las plazas son limitadas. Tendrán preferencia los niños/as empadronados/as en San Miguel de Salinas.",
      en: "Places are limited. Priority will be given to children registered as residents of San Miguel de Salinas."
    },
    "normas.2": {
      es: "Las tasas municipales abonadas no serán objeto de devolución en ningún caso.",
      en: "Municipal fees paid will not be refunded under any circumstances."
    },
    "normas.3": {
      es: "Únicamente se procederá a la recuperación de aquellas sesiones que hayan sido canceladas por causa imputable al monitor/a. No se recuperarán las sesiones no disfrutadas por inasistencia del alumnado.",
      en: "Only sessions cancelled due to the coach's absence will be rescheduled. Sessions missed due to student absence will not be made up."
    },
    "normas.4": {
      es: "Los grupos se formarán por disponibilidad, edad y organización técnica.",
      en: "Groups will be formed according to availability, age and technical organisation."
    },

    "cta.eyebrow": { es: "Plazas limitadas", en: "Limited places" },
    "cta.h2": { es: "Dale a tu hijo o hija una temporada de deporte, arte y amigos", en: "Give your child a season of sport, art and friends" },
    "cta.p": {
      es: "Tenis, pádel, atletismo, patinaje o danza: sea cual sea su pasión, en las Escuelas Deportivas Municipales encontrará su sitio. Empieza la inscripción hoy mismo.",
      en: "Tennis, padel, athletics, skating or dance: whatever their passion, they'll find their place in the Municipal Sports Schools. Start the registration today."
    },

    "contacto.eyebrow": { es: "Comunicación con familias", en: "Communication with families" },
    "contacto.h2": { es: "Contacto", en: "Contact" },
    "contacto.p": {
      es: "Durante la temporada se informará sobre asignación de grupos, inicio de clases, cambios puntuales, jornadas especiales, actuaciones, recordatorios de pago e información de final de curso. Es importante indicar correctamente el teléfono y el correo electrónico en la inscripción.",
      en: "Throughout the season, families will be informed about group assignments, the start of classes, occasional changes, special events, performances, payment reminders and end-of-year information. It's important to provide the correct phone number and email address when registering."
    },
    "contacto.tel_titulo": { es: "Teléfonos de contacto", en: "Contact phone numbers" },
    "contacto.tel1_k": { es: "Técnico deportivo municipal", en: "Municipal sports officer" },
    "contacto.tel2_k": { es: "Coordinadora tenis, pádel, atletismo y patinaje", en: "Tennis, padel, athletics & skating coordinator" },
    "contacto.tel3_k": { es: "Director Escuela de Danza", en: "Dance School director" },
    "contacto.tel4_k": { es: "Email", en: "Email" },
    "contacto.whatsapp_titulo": { es: "Grupos de WhatsApp", en: "WhatsApp groups" },
    "contacto.whatsapp_p": { es: "Únete al canal de comunidad correspondiente para recibir avisos e información durante la temporada.", en: "Join the relevant community channel to receive updates and information throughout the season." },
    "contacto.whatsapp_link1": { es: "Comunidad EDM — Patinaje, Tenis, Pádel y Atletismo", en: "EDM Community — Skating, Tennis, Padel & Athletics" },
    "contacto.whatsapp_link2": { es: "Grupo AAM — Aula de Arte y Danza", en: "AAM Group — Art & Dance Classroom" },

    "footer.tagline": { es: "Una temporada para aprender, disfrutar, crecer y compartir deporte, arte y valores.", en: "A season to learn, enjoy, grow, and share sport, art and values." },
    "footer.linea1": { es: "Concejalía de Deportes · Ayuntamiento de San Miguel de Salinas", en: "Sports Department · Town Hall of San Miguel de Salinas" },
    "footer.linea2": { es: "Escuelas Deportivas Municipales · Temporada 2026/2027", en: "Municipal Sports Schools · 2026/2027 Season" }
  };

  if (window.EDM_DICT_EXTRA) {
    Object.keys(window.EDM_DICT_EXTRA).forEach(function(k){ DICT[k] = window.EDM_DICT_EXTRA[k]; });
  }

  var STORAGE_KEY = "edm-lang";
  var currentLang = "es";

  /* API pública para otros scripts (formulario, aviso, etc.) */
  window.EDM = {
    lang: function(){ return currentLang; },
    t: function(key, vars){
      var e = DICT[key];
      var txt = e ? (e[currentLang] || e.es) : key;
      if (vars) Object.keys(vars).forEach(function(v){ txt = txt.split("{" + v + "}").join(vars[v]); });
      return txt;
    }
  };

  function getInitialLang(){
    try{
      var stored = localStorage.getItem(STORAGE_KEY);
      if(stored === "es" || stored === "en") return stored;
    }catch(e){}
    return "es";
  }

  function applyLanguage(lang){
    currentLang = lang;
    document.documentElement.setAttribute("lang", lang);

    document.querySelectorAll("[data-i18n]").forEach(function(el){
      var key = el.getAttribute("data-i18n");
      var entry = DICT[key];
      if(!entry) return;
      var text = entry[lang] || entry.es;

      if(el.hasAttribute("data-i18n-attr")){
        var attr = el.getAttribute("data-i18n-attr");
        el.setAttribute(attr, text);
      } else {
        el.innerHTML = text;
      }
    });

    document.querySelectorAll(".lang-btn").forEach(function(btn){
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });

    try{ localStorage.setItem(STORAGE_KEY, lang); }catch(e){}
    document.dispatchEvent(new CustomEvent("edm:lang", { detail: lang }));
  }

  document.addEventListener("DOMContentLoaded", function(){
    var lang = getInitialLang();
    applyLanguage(lang);

    document.querySelectorAll(".lang-btn").forEach(function(btn){
      btn.addEventListener("click", function(){
        applyLanguage(btn.getAttribute("data-lang"));
      });
    });
  });

})();
