/**
 * ==========================================================================
 * ARCHIVO EDITABLE: PREGUNTAS FRECUENTES (FAQ) POR CATEGORÍA
 * Organizado en las 10 categorías temáticas del estudio diagnóstico.
 * Edita aquí las categorías, preguntas, respuestas, enlaces internos o externos.
 * ==========================================================================
 */

'use strict';

const DATOS_FAQ = [
  {
    id: 'inscripciones-horarios',
    categoria: 'Inscripciones y horarios',
    abierta: false,
    preguntas: [
      {
        pregunta: '¿Cómo es el proceso de nuevo ingreso según la carrera?',
        respuesta: 'En <strong>Administración y Educación</strong> suelen abrirse alrededor de dos procesos de ingreso al año; si quedan cupos vacantes tras asignar a los postulados por OPSU, pueden optar aspirantes no postulados. En cambio, para las carreras del área de salud (<strong>Medicina Veterinaria y Fisioterapia</strong>), el ingreso es <strong>anual</strong>, exige postulación obligatoria por OPSU y buen promedio académico. Todo bachiller debe registrarse en el sistema OPSU antes de egresar del liceo.'
      },
      {
        pregunta: '¿Cuándo se realizan los períodos intensivos, cuántas materias permiten y pueden inscribir los de nuevo ingreso?',
        respuesta: 'Los períodos intensivos se realizan durante el <strong>mes de agosto</strong>; al acercarse la fecha debes acudir a Control de Estudios para conocer los días exactos y la oferta académica disponible. Usualmente el límite se mantiene en <strong>2 materias</strong> por intensivo y únicamente del <strong>ciclo introductorio, general y electivas</strong> (no se permiten materias del ciclo profesional). En el caso de <strong>nuevo ingreso</strong>, primero debes haber aprobado el <strong>PIU</strong> para poder cursar materias ofertadas correspondientes al segundo lapso.'
      },
      {
        pregunta: '¿Dónde se confirman el calendario académico, las fechas de inscripción y si serán presenciales o por el SGA?',
        respuesta: 'Las fechas oficiales, cronogramas y modalidad de inscripción (en línea por el SGA o presencial según condición de nuevo ingreso/regular) usualmente se publican en la <strong>cartelera oficial del núcleo</strong> y en los <strong>canales y portales oficiales de la universidad</strong> (Instagram, Telegram, sitio web y Oferta Académica).',
        enlaceExterno: { texto: 'Ver Oferta Académica', url: 'https://subdireccionacademicaofertas.blogspot.com' }
      }
    ]
  },
  {
    id: 'carreras-menciones',
    categoria: 'Carreras y menciones',
    abierta: false,
    preguntas: [
      {
        pregunta: '¿Qué carreras y menciones ofrece actualmente el Núcleo Palo Verde?',
        respuesta: 'El núcleo ofrece licenciaturas en <strong>Educación</strong> (Inglés, Matemática, Inicial e Integral), <strong>Administración</strong> (Recursos Materiales y Financieros, Informática, Mercadeo, Recursos Humanos y Organización y Sistemas), <strong>PNF</strong> (Medicina Veterinaria, Fisioterapia y Agroecología) y programas de <strong>Postgrado</strong>.',
        enlaceInterno: { texto: 'Ver oferta en Inicio', seccion: 'inicio' },
        enlaceExterno: { texto: 'Portal Oferta Académica', url: 'https://subdireccionacademicaofertas.blogspot.com' }
      },
      {
        pregunta: '¿Cuál es la diferencia entre cambio de mención y cambio de carrera?',
        respuesta: 'El <strong>cambio de mención sí es posible</strong> dentro de una misma carrera (por ejemplo, de Educación a Educación o de Administración a Administración), conservando materias comunes. En cambio, pasar a una <strong>carrera distinta</strong> (por ejemplo, de Administración a Fisioterapia o Medicina Veterinaria) exige <strong>comenzar desde cero</strong>. Para iniciar la solicitud se deben adquirir <strong>2 planillas en Administración (Piso 1)</strong> y tramitarla los <strong>martes en Control de Estudios (Piso 3)</strong>, verificando en cartelera las fechas vigentes de recepción.'
      },
      {
        pregunta: '¿Cómo se solicitan traslados entre núcleos y dudas sobre equivalencias?',
        respuesta: 'Los <strong>traslados hacia o desde otros núcleos</strong> se gestionan los <strong>martes en Control de Estudios (Piso 3)</strong>; debes redactar una <strong>carta motivo</strong> explicando la razón (cercanía, traslado o situación económica) y consignarla con las planillas que entrega la oficina. Por su parte, las <strong>equivalencias</strong> cuentan con un departamento específico aparte.'
      }
    ]
  },
  {
    id: 'notas-calificaciones',
    categoria: 'Notas y calificaciones',
    abierta: false,
    preguntas: [
      {
        pregunta: '¿Dónde reclamar una nota faltante, validar calificaciones o revisar notas pendientes en el SGA?',
        respuesta: 'Todo lo relacionado con reclamos, validación de notas, actualización de calificaciones y casos del sistema <strong>S.G.A.</strong> se atiende de forma presencial en <strong>Control de Estudios (Piso 3) los días miércoles</strong> (9:00 am a 12:30 pm y 1:30 pm a 4:00 pm).',
        enlaceInterno: { texto: 'Ver cronograma en Oficinas y Horarios', seccion: 'oficinas' }
      },
      {
        pregunta: '¿Qué hacer si el profesor no asistió o dejó de ir sin entregar nuestras notas?',
        respuesta: 'Los estudiantes de la sección deben organizarse como grupo completo y redactar un <strong>acta o informe formal</strong> indicando sus nombres, apellidos y cédulas, encabezado con el nombre del profesor, carrera, mención y código de la materia, y entregarlo directamente en la <strong>Subdirección Académica</strong> (a la subdirectora académica).'
      }
    ]
  },
  {
    id: 'otros-tramites',
    categoria: 'Otros trámites académicos',
    abierta: false,
    preguntas: [
      {
        pregunta: '¿Cómo es el procedimiento para el Trabajo de Grado, defensa y graduación?',
        respuesta: 'Primero debes tener <strong>todas las notas cargadas en el sistema</strong>. Luego armas tu carpeta con los recaudos de grado para revisión en Control de Estudios; una vez conforme, emiten la <strong>autorización para defensa</strong> (jueves en Control de Estudios), la cual debes llevar a la <strong>Coordinación de Investigación (Piso 3)</strong> para que te asignen fecha de defensa ante jurado. Se recomienda avanzar el trabajo desde Investigación/TEG y no esperar al cierre de carrera.',
        enlaceExterno: { texto: 'Consultar Información de Grado', url: 'http://graduandospv.blogspot.com/' }
      },
      {
        pregunta: '¿Cuáles son los requisitos y pasos para inscribir el Servicio Comunitario?',
        respuesta: 'Debes tener aprobado el <strong>75 % de las unidades de crédito</strong> incluido Proyecto I (120 U/C en Educación; 130 U/C en Administración), inscribir obligatoriamente el curso en el sistema SIACE/SGA, asistir a los talleres de introducción, consignar los recaudos en la <strong>Oficina de Servicio Comunitario (Piso 5)</strong> y cumplir 8 horas semanales.',
        enlaceInterno: { texto: 'Ver pasos y recaudos completos', seccion: 'oficinas' }
      },
      {
        pregunta: '¿Cómo funcionan las Pasantías y dónde se entregan los documentos?',
        respuesta: 'Para licenciatura se indican de forma referencial <strong>480 horas</strong> (equivalente a <strong>60 días</strong>), y las condiciones generales se estiman equivalentes para los PNF, donde el participante selecciona la institución según su carrera. Los expedientes y formalización se consignan en la <strong>Oficina de Pasantía (Piso 3)</strong> de lunes a miércoles (jueves solo consignación), adquiriendo previamente los formatos oficiales en Administración (Piso 1). Para confirmar la vigencia de las horas o detalles por PNF, puedes escribir a <strong>coordinacionpasantiapaloverdeu@gmail.com</strong>.',
        enlaceInterno: { texto: 'Ver requisitos de Pasantía', seccion: 'oficinas' }
      }
    ]
  },
  {
    id: 'oficinas-aranceles',
    categoria: 'Oficinas, aranceles y trámites',
    abierta: false,
    preguntas: [
      {
        pregunta: '¿Dónde consultar los horarios, pisos y días específicos de cada oficina?',
        respuesta: 'Cada dependencia maneja horarios y días específicos según el trámite (por ejemplo, Control de Estudios atiende por día temático de lunes a jueves en el Piso 3; Administración atiende de lunes a viernes en el Piso 1; Servicio Comunitario en el Piso 5 y Veterinaria en el Piso 2).',
        enlaceInterno: { texto: 'Ir a Oficinas y Horarios', seccion: 'oficinas' }
      },
      {
        pregunta: '¿Los estudiantes regulares pagan aranceles académicos y dónde se validan los pagos?',
        respuesta: 'Por ser educación pública gratuita, los <strong>estudiantes regulares no pagan aranceles académicos</strong>, salvo trámites o documentos personales específicos como el carnet o uniformes; los aranceles regulares de grado aplican principalmente a <strong>egresados</strong> y trámites específicos listados en Administración. Las planillas y validación de comprobantes se gestionan en el <strong>Departamento de Administración (Piso 1)</strong>.',
        enlaceInterno: { texto: 'Ver conceptos y cuenta BDT', seccion: 'oficinas' }
      },
      {
        pregunta: '¿Qué correos o canales digitales de oficina están habilitados?',
        respuesta: 'Están disponibles el correo oficial del núcleo (<strong>paloverdeoficialunesr@gmail.com</strong>), Coordinación de Pasantía (<strong>coordinacionpasantiapaloverdeu@gmail.com</strong>) y Dirección de Postgrado (<strong>sdpostgradopaloverde@gmail.com</strong>). Las demás dependencias atienden de manera presencial en sus respectivos pisos.'
      }
    ]
  },
  {
    id: 'canales-comunicacion',
    categoria: 'Canales informativos y comunicación',
    abierta: false,
    preguntas: [
      {
        pregunta: '¿Cómo verificar si un comunicado o flyer reenviado por WhatsApp es oficial?',
        respuesta: 'Debes confirmar siempre en la <strong>cartelera física del núcleo</strong> o en los canales oficiales de difusión de la universidad: Instagram <strong>@unesr_ve</strong>, Telegram <strong>t.me/Unesr_ve</strong> y la página web institucional. Para consultas directas por correo, el canal del núcleo es <strong>paloverdeoficialunesr@gmail.com</strong>.',
        enlaceExterno: { texto: 'Abrir Telegram Oficial UNESR', url: 'https://t.me/Unesr_ve' }
      },
      {
        pregunta: '¿Por dónde se notifican eventos, jornadas y avisos de suspensión o reanudación de actividades?',
        respuesta: 'Las convocatorias, jornadas especiales y comunicados oficiales se difunden mediante las cuentas oficiales institucionales y la cartelera física del núcleo.',
        enlaceExterno: { texto: 'Ir al Instagram @unesr_ve', url: 'https://www.instagram.com/unesr_ve/' }
      }
    ]
  },
  {
    id: 'constancias-documentos',
    categoria: 'Constancias y documentos',
    abierta: false,
    preguntas: [
      {
        pregunta: '¿Cómo tramita la constancia de estudios un participante regular?',
        respuesta: 'Puedes solicitarla durante todo el semestre mientras estés activo. Si eres estudiante regular, obtienes e imprimes la planilla desde la página del sistema y la llevas a <strong>Control de Estudios (Piso 3, lunes)</strong> para que reciba el <strong>sello de Secretaría y la firma del jefe del departamento de Control de Estudios</strong>.'
      },
      {
        pregunta: '¿Qué requisitos entregan los nuevos ingresos de forma presencial?',
        respuesta: 'Los nuevos ingresos realizan el trámite presencialmente y deben consignar (en una <strong>funda plástica o carpeta</strong> para resguardo de archivo): partida de nacimiento, copia de cédula de identidad, copia del título de bachiller, notas certificadas, dos planillas, fotografía tipo carnet y carta de residencia.'
      },
      {
        pregunta: '¿Qué es la constancia o planilla de inscripción y por qué conservarla?',
        respuesta: 'Es la planilla oficial entregada a los <strong>nuevos ingresos</strong> al formalizar su entrada (distinta al comprobante de horario). Debes <strong>guardarla siempre en buen estado</strong>, ya que suelen solicitarla al iniciar otros trámites administrativos durante la carrera.'
      },
      {
        pregunta: '¿Qué requisitos se solicitan para certificaciones y certificación de equivalencia o acreditación?',
        respuesta: 'Se tramitan los <strong>lunes en Control de Estudios (Piso 3)</strong> consignando copia ampliada de cédula, original y copia del depósito o transferencia al <strong>BDT (Ingresos Propios UNESR)</strong>, copia simple del título registrado, planillas de solicitud y arancel, además del soporte de calificaciones (para certificaciones generales) o copia del dictamen (para equivalencia y acreditación).',
        enlaceInterno: { texto: 'Ver lista completa y cuenta BDT', seccion: 'oficinas' }
      }
    ]
  },
  {
    id: 'profesores-secciones',
    categoria: 'Profesores y secciones',
    abierta: false,
    preguntas: [
      {
        pregunta: '¿Qué hacer si un profesor no se ha presentado, falta varias clases seguidas o no responde?',
        respuesta: 'Toda la sección debe reunirse y elaborar un <strong>acta o informe estudiantil</strong> con nombres, apellidos y cédulas de los participantes, señalando el nombre del profesor, carrera, mención y código de la materia, para consignarlo ante la <strong>Subdirección Académica</strong> y dejar constancia formal.'
      },
      {
        pregunta: '¿Dónde consultar información sobre los docentes del núcleo?',
        respuesta: 'En la barra lateral del portal se muestra el total general de facilitadores del núcleo (<strong>300 activos y 29 inactivos</strong>). Dentro del núcleo, los docentes cuentan con el <strong>Cubículo de Profesores en el Piso 3</strong>.',
        enlaceInterno: { texto: 'Ver ubicación en Espacios del Núcleo', seccion: 'espacios' }
      }
    ]
  },
  {
    id: 'sga-acceso-fallas',
    categoria: 'SGA: acceso y fallas',
    abierta: false,
    preguntas: [
      {
        pregunta: '¿Qué hago si no me llega el código de recuperación al correo o mi correo está mal registrado en el SGA?',
        respuesta: 'Si el sistema está operativo y tus datos coinciden, prueba la opción de recuperación de contraseña en la web del SGA. Si no ves el código en tu correo, <strong>revisa primero la carpeta de spam o correo no deseado</strong>. Si después de revisarlo sigue sin llegar, cambiaste de correo o aparece mal escrito, acude presencialmente a <strong>Control de Estudios (Piso 3) el día miércoles</strong>, jornada asignada exclusivamente para casos del S.G.A.',
        enlaceExterno: { texto: 'Ir al sistema SGA', url: 'https://sga.unesr.edu.ve/#/' }
      },
      {
        pregunta: '¿Dónde desbloquean el usuario y qué ocurre cuando se cae la página del SGA?',
        respuesta: 'El desbloqueo de usuario y verificación de estatus en sistema se atienden los <strong>miércoles en Control de Estudios (Piso 3)</strong>. Cuando el sistema presenta caídas generales, el personal del núcleo tampoco puede consultar ni modificar registros en línea hasta que la plataforma vuelva a estar operativa.'
      }
    ]
  },
  {
    id: 'vida-universitaria-espacios',
    categoria: 'Vida universitaria y espacios',
    abierta: false,
    preguntas: [
      {
        pregunta: '¿Cuáles son las normas de vestimenta y convivencia dentro del núcleo?',
        respuesta: 'Se exige asistir con <strong>vestimenta adecuada</strong> (evitar gorras, prendas escotadas, pantalones rotos y faldas cortas) y mantener un <strong>comportamiento respetuoso</strong> dentro del núcleo, cuidando el vocabulario y evitando ruido excesivo en pasillos.'
      },
      {
        pregunta: '¿Dónde queda ubicado el núcleo y cómo están distribuidos sus espacios?',
        respuesta: 'El Núcleo Palo Verde está ubicado en la <strong>Calle 1, La Industria, Edificio Acuario, Zona Industrial de Palo Verde, Petare, Caracas</strong>. Puedes consultar la distribución de ambientes, oficinas, servicios y fotografías de cada nivel del núcleo directamente en la sección de Espacios del Núcleo.',
        enlaceInterno: { texto: 'Explorar Espacios por Nivel', seccion: 'espacios' }
      },
      {
        pregunta: '¿Cómo se adquieren los uniformes o franelas oficiales y cómo funciona el carnet?',
        respuesta: 'Para uniformes debes registrarte y generar la orden en <strong>proveeduria.unesr.edu.ve</strong> y luego validar el pago en el <strong>Departamento de Administración (Piso 1)</strong> (entrega en 10 días hábiles). El <strong>carnet estudiantil</strong> corresponde a un trámite personal pago aparte.',
        enlaceInterno: { texto: 'Ver pasos en Oficinas', seccion: 'oficinas' },
        enlaceExterno: { texto: 'Ir a Proveeduría UNESR', url: 'https://proveeduria.unesr.edu.ve' }
      }
    ]
  }
];
