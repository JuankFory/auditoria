const principles = [
  {
    "n": 1,
    "component": "Ambiente de control",
    "name": "Compromiso con la integridad y los valores éticos",
    "objective": "La organización demuestra compromiso con la integridad y los valores éticos.",
    "audit": "Verificar que la conducta ética esté definida, comunicada y aplicada, también en los procesos y sistemas de TI.",
    "evidence": [
      "Código de ética y conducta aprobado",
      "Constancias de capacitación y aceptación",
      "Canales de denuncia y registros de gestión de casos",
      "Sanciones o acciones correctivas documentadas"
    ],
    "test": "Inspeccionar políticas y comunicaciones; entrevistar personal; seleccionar casos de denuncias y comprobar su tratamiento oportuno y confidencial.",
    "risk": "Conductas indebidas, conflictos de interés, manipulación de información o tolerancia de accesos y prácticas no autorizadas."
  },
  {
    "n": 2,
    "component": "Ambiente de control",
    "name": "Responsabilidad de supervisión del órgano de gobierno",
    "objective": "El órgano de gobierno mantiene independencia de la administración y supervisa el desarrollo y desempeño del control interno.",
    "audit": "Comprobar que exista supervisión efectiva sobre riesgos, controles y decisiones tecnológicas relevantes.",
    "evidence": [
      "Actas de junta o comité de auditoría",
      "Informes de riesgos y control interno",
      "Matriz de responsabilidades y escalamiento",
      "Seguimiento de decisiones y compromisos"
    ],
    "test": "Revisar actas y agendas; rastrear hallazgos tecnológicos hasta su discusión, asignación de responsables y seguimiento.",
    "risk": "La administración puede operar sin supervisión suficiente; se omiten riesgos críticos o se mantienen deficiencias de control."
  },
  {
    "n": 3,
    "component": "Ambiente de control",
    "name": "Estructura, autoridad y responsabilidad",
    "objective": "La administración establece, con supervisión del órgano de gobierno, estructuras, líneas de reporte, autoridad y responsabilidades adecuadas.",
    "audit": "Evaluar si las responsabilidades de TI, seguridad, propietarios de datos y aprobadores están definidas y segregadas.",
    "evidence": [
      "Organigrama y líneas de reporte",
      "Descripciones de cargos y perfiles de acceso",
      "Matriz RACI o matriz de autoridad",
      "Procedimientos de aprobación y escalamiento"
    ],
    "test": "Comparar responsabilidades formales con permisos reales; seleccionar usuarios y cambios para verificar autorización y segregación de funciones.",
    "risk": "Funciones incompatibles, decisiones sin autorización, privilegios excesivos y falta de responsables ante incidentes."
  },
  {
    "n": 4,
    "component": "Ambiente de control",
    "name": "Compromiso con la competencia",
    "objective": "La organización demuestra compromiso para atraer, desarrollar y retener personas competentes alineadas con sus objetivos.",
    "audit": "Verificar que el personal que administra sistemas y controles tenga competencias apropiadas y actualización suficiente.",
    "evidence": [
      "Perfiles y requisitos de cargos TI",
      "Hojas de vida y certificaciones pertinentes",
      "Plan y registros de capacitación",
      "Evaluaciones de desempeño y planes de desarrollo"
    ],
    "test": "Seleccionar cargos críticos de TI y contrastar requisitos, competencias acreditadas, capacitación y funciones desempeñadas.",
    "risk": "Errores operativos, configuraciones inseguras, respuesta deficiente a incidentes y dependencia de personal no calificado."
  },
  {
    "n": 5,
    "component": "Ambiente de control",
    "name": "Rendición de cuentas",
    "objective": "La organización exige que las personas respondan por sus responsabilidades de control interno para alcanzar los objetivos.",
    "audit": "Comprobar que las responsabilidades de control tengan responsables, métricas y consecuencias o acciones correctivas.",
    "evidence": [
      "Indicadores de control y cumplimiento",
      "Asignaciones formales de responsables",
      "Evaluaciones de desempeño",
      "Planes de acción y seguimiento de incumplimientos"
    ],
    "test": "Tomar una muestra de controles y hallazgos; verificar responsable asignado, fechas, escalamiento y cierre validado.",
    "risk": "Controles sin dueño, tareas críticas desatendidas y deficiencias repetitivas sin corrección."
  },
  {
    "n": 6,
    "component": "Evaluación de riesgos",
    "name": "Especificación de objetivos adecuados",
    "objective": "La organización especifica objetivos con claridad suficiente para identificar y evaluar los riesgos relacionados.",
    "audit": "Verificar que los objetivos de negocio, información y TI sean claros, medibles y estén alineados.",
    "evidence": [
      "Plan estratégico y objetivos del área TI",
      "Acuerdos de nivel de servicio e indicadores",
      "Requisitos de disponibilidad, integridad y confidencialidad",
      "Aprobación y comunicación de objetivos"
    ],
    "test": "Seleccionar servicios o sistemas críticos y rastrear sus objetivos, indicadores y requisitos de control hasta los responsables del negocio.",
    "risk": "Riesgos mal identificados, controles desconectados de las necesidades del negocio y prioridades tecnológicas inadecuadas."
  },
  {
    "n": 7,
    "component": "Evaluación de riesgos",
    "name": "Identificación y análisis de riesgos",
    "objective": "La organización identifica los riesgos para el logro de sus objetivos y analiza cómo deben gestionarse.",
    "audit": "Evaluar si los riesgos de TI y de información se identifican, valoran, priorizan y actualizan sistemáticamente.",
    "evidence": [
      "Metodología y matriz de riesgos",
      "Inventario de activos y procesos críticos",
      "Evaluaciones de amenazas y vulnerabilidades",
      "Planes de tratamiento y aceptación de riesgos"
    ],
    "test": "Seleccionar riesgos relevantes y comprobar trazabilidad entre activo, amenaza, impacto, probabilidad, control, responsable y tratamiento.",
    "risk": "Amenazas relevantes no tratadas, interrupciones, pérdida de información o inversión en controles insuficientes."
  },
  {
    "n": 8,
    "component": "Evaluación de riesgos",
    "name": "Evaluación del riesgo de fraude",
    "objective": "La organización considera la posibilidad de fraude al evaluar los riesgos para el logro de los objetivos.",
    "audit": "Comprobar que se analicen escenarios de fraude que involucren sistemas, datos, privilegios y transacciones.",
    "evidence": [
      "Evaluación de escenarios de fraude",
      "Registros de accesos privilegiados",
      "Logs de actividad y cambios",
      "Alertas, investigaciones y denuncias"
    ],
    "test": "Revisar escenarios y controles antifraude; analizar muestras de operaciones inusuales y trazas de usuarios privilegiados, respetando autorizaciones.",
    "risk": "Fraude interno o externo, alteración de registros, transacciones ficticias, abuso de privilegios o encubrimiento."
  },
  {
    "n": 9,
    "component": "Evaluación de riesgos",
    "name": "Identificación y análisis de cambios significativos",
    "objective": "La organización identifica y evalúa cambios que podrían afectar significativamente el sistema de control interno.",
    "audit": "Verificar que cambios tecnológicos, organizacionales, regulatorios y de proveedores se evalúen antes y después de implementarse.",
    "evidence": [
      "Procedimiento de gestión de cambios",
      "Evaluaciones de impacto y riesgo",
      "Solicitudes, aprobaciones y pruebas de cambios",
      "Inventario de sistemas, arquitectura y terceros"
    ],
    "test": "Seleccionar cambios relevantes y verificar evaluación de impacto, aprobación, pruebas, plan de reversa y revisión posterior.",
    "risk": "Cambios que introducen vulnerabilidades, indisponibilidad, incompatibilidades o controles obsoletos."
  },
  {
    "n": 10,
    "component": "Actividades de control",
    "name": "Selección y desarrollo de actividades de control",
    "objective": "La organización selecciona y desarrolla actividades de control que contribuyen a reducir los riesgos a niveles aceptables.",
    "audit": "Evaluar el diseño y operación de controles preventivos y detectivos sobre procesos y sistemas críticos.",
    "evidence": [
      "Matriz riesgo-control",
      "Reglas de validación y autorizaciones",
      "Configuraciones de controles de aplicación",
      "Registros de revisiones y excepciones"
    ],
    "test": "Elegir riesgos prioritarios y comprobar si los controles asociados están diseñados, implementados y operan durante el periodo.",
    "risk": "Riesgos no mitigados, errores o transacciones no autorizadas que pasan inadvertidos."
  },
  {
    "n": 11,
    "component": "Actividades de control",
    "name": "Controles generales sobre tecnología",
    "objective": "La organización selecciona y desarrolla actividades de control generales sobre tecnología para apoyar el logro de objetivos.",
    "audit": "Evaluar controles generales de TI relacionados con acceso, cambios, operaciones y continuidad de la tecnología.",
    "evidence": [
      "Política y matriz de accesos; revisiones de usuarios",
      "Registros de cambios y despliegues",
      "Logs de operación, copias de seguridad y restauración",
      "Configuración de seguridad e inventario tecnológico"
    ],
    "test": "Probar una muestra de altas, bajas y cambios de acceso; revisar cambios a producción; inspeccionar jobs y evidencias de restauración.",
    "risk": "Acceso no autorizado, cambios no aprobados, pérdida o alteración de datos e interrupción de servicios."
  },
  {
    "n": 12,
    "component": "Actividades de control",
    "name": "Despliegue mediante políticas y procedimientos",
    "objective": "La organización despliega actividades de control mediante políticas que establecen expectativas y procedimientos que las ponen en práctica.",
    "audit": "Comprobar que los controles estén formalizados, comunicados, vigentes y ejecutados de manera consistente.",
    "evidence": [
      "Políticas y procedimientos aprobados",
      "Historial de versiones y responsables",
      "Registros de ejecución y listas de verificación",
      "Excepciones aprobadas y evidencias de comunicación"
    ],
    "test": "Seleccionar un procedimiento crítico y observar o re-ejecutar pasos; comparar la práctica real con la versión aprobada.",
    "risk": "Aplicación inconsistente de controles, decisiones improvisadas y dependencia de conocimiento informal."
  },
  {
    "n": 13,
    "component": "Información y comunicación",
    "name": "Uso de información relevante y de calidad",
    "objective": "La organización obtiene o genera y utiliza información relevante y de calidad para apoyar el funcionamiento del control interno.",
    "audit": "Evaluar exactitud, integridad, oportunidad y disponibilidad de la información usada para controles y decisiones.",
    "evidence": [
      "Diccionario y propietarios de datos",
      "Reglas de validación y conciliaciones",
      "Reportes de calidad de datos",
      "Fuentes, interfaces y controles de procesamiento"
    ],
    "test": "Rastrear datos desde el origen hasta reportes; reconciliar totales y revisar controles de entrada, procesamiento y salida.",
    "risk": "Decisiones erróneas, reportes incompletos, controles basados en datos inexactos o información tardía."
  },
  {
    "n": 14,
    "component": "Información y comunicación",
    "name": "Comunicación interna",
    "objective": "La organización comunica internamente la información necesaria, incluidos objetivos y responsabilidades de control interno.",
    "audit": "Verificar que políticas, incidentes, cambios y responsabilidades se comuniquen oportunamente a las personas pertinentes.",
    "evidence": [
      "Planes y registros de comunicación",
      "Circulares y avisos de seguridad",
      "Actas de reuniones y capacitaciones",
      "Procedimientos de notificación de incidentes"
    ],
    "test": "Seleccionar cambios de política o incidentes y verificar destinatarios, oportunidad, comprensión y escalamiento.",
    "risk": "Personal que desconoce responsabilidades, respuesta tardía a incidentes y aplicación incorrecta de controles."
  },
  {
    "n": 15,
    "component": "Información y comunicación",
    "name": "Comunicación externa",
    "objective": "La organización se comunica con partes externas sobre asuntos que afectan el funcionamiento del control interno.",
    "audit": "Comprobar que clientes, proveedores, reguladores y otros terceros reciban información pertinente por canales autorizados.",
    "evidence": [
      "Cláusulas de seguridad y notificación en contratos",
      "Procedimientos de comunicación con terceros",
      "Notificaciones de incidentes y requerimientos regulatorios",
      "Evaluaciones y reportes de proveedores"
    ],
    "test": "Seleccionar un proveedor o incidente con impacto externo y verificar obligaciones, aprobaciones, tiempos y trazabilidad de comunicaciones.",
    "risk": "Incumplimientos contractuales o legales, pérdida de confianza y falta de coordinación ante incidentes."
  },
  {
    "n": 16,
    "component": "Actividades de supervisión",
    "name": "Evaluaciones continuas o independientes",
    "objective": "La organización selecciona, desarrolla y realiza evaluaciones continuas o independientes para determinar si los componentes del control interno están presentes y funcionan.",
    "audit": "Verificar que los controles se supervisen periódicamente y que la frecuencia y alcance respondan al riesgo.",
    "evidence": [
      "Plan de monitoreo y auditoría",
      "Indicadores y alertas de control",
      "Resultados de revisiones independientes",
      "Papeles de trabajo y seguimiento"
    ],
    "test": "Comparar el plan con revisiones ejecutadas; seleccionar controles críticos y comprobar frecuencia, independencia, alcance y tratamiento de resultados.",
    "risk": "Controles que dejan de funcionar sin ser detectados y deterioro progresivo del sistema de control interno."
  },
  {
    "n": 17,
    "component": "Actividades de supervisión",
    "name": "Evaluación y comunicación de deficiencias",
    "objective": "La organización evalúa y comunica oportunamente las deficiencias de control interno a quienes deben tomar medidas correctivas, incluida la alta dirección y el órgano de gobierno cuando corresponda.",
    "audit": "Comprobar que las deficiencias se clasifiquen, comuniquen, asignen y corrijan con seguimiento verificable.",
    "evidence": [
      "Registro de hallazgos y clasificación de severidad",
      "Planes de acción con responsables y fechas",
      "Informes a dirección o comité",
      "Evidencia de remediación y validación de cierre"
    ],
    "test": "Tomar una muestra de hallazgos y verificar comunicación, análisis de causa, plan, vencimientos, escalamiento y validación del cierre.",
    "risk": "Deficiencias críticas sin corregir, reincidencia de incidentes y exposición prolongada a riesgos."
  }
];
const components = [
 {name:"Ambiente de control",count:5,color:"#c08a35",soft:"#fbf3e5"},
 {name:"Evaluación de riesgos",count:4,color:"#7b9c48",soft:"#f1f6e8"},
 {name:"Actividades de control",count:3,color:"#3985b5",soft:"#eaf3f9"},
 {name:"Información y comunicación",count:3,color:"#8b70b5",soft:"#f2eef8"},
 {name:"Actividades de supervisión",count:2,color:"#238e86",soft:"#e8f5f3"}
];
const keywords=["Integridad","Ética","Supervisión","Gobierno","Responsabilidades","Competencia","Rendición de cuentas","Objetivos","Riesgos","Fraude","Cambios","Controles TI","Accesos","Segregación de funciones","Políticas","Procedimientos","Calidad de datos","Información","Comunicación interna","Comunicación externa","Monitoreo","Evaluaciones","Deficiencias","Evidencias","Auditoría"];
let activeComponent="Todos", activeKeyword="";
const $=id=>document.getElementById(id);
const componentFor=p=>components.find(c=>c.name===p.component);
function renderNav(){
 const nav=$("componentNav");
 nav.innerHTML=`<button class="component-link active" data-component="Todos"><span class="nav-dot" style="--tone:#fff"></span>Todos los principios<span class="nav-num">17</span></button>`+
 components.map(c=>`<button class="component-link" data-component="${c.name}"><span class="nav-dot" style="--tone:${c.color}"></span>${c.name}<span class="nav-num">${c.count}</span></button>`).join("");
 nav.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{activeComponent=b.dataset.component;renderNav();renderCards()}));
}
function renderKeywords(){
 $("keywords").innerHTML=keywords.map(k=>`<button class="keyword ${activeKeyword===k?"selected":""}" data-keyword="${k}">${k}</button>`).join("");
 $("keywords").querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{activeKeyword=activeKeyword===b.dataset.keyword?"":b.dataset.keyword;renderKeywords();renderCards()}));
}
function searchable(p){return [p.n,p.component,p.name,p.objective,p.audit,p.evidence.join(" "),p.test,p.risk].join(" ").toLocaleLowerCase("es");}
function renderCards(){
 const q=$("searchInput").value.trim().toLocaleLowerCase("es");
 const filtered=principles.filter(p=>{
  const componentOK=activeComponent==="Todos"||p.component===activeComponent;
  const keywordOK=!activeKeyword||searchable(p).includes(activeKeyword.toLocaleLowerCase("es"))|| (activeKeyword==="Controles TI"&&p.n===11)||(activeKeyword==="Accesos"&&[3,11].includes(p.n))||(activeKeyword==="Segregación de funciones"&&p.n===3)||(activeKeyword==="Monitoreo"&&[16,17].includes(p.n))||(activeKeyword==="Auditoría"&&true);
  const queryOK=!q||searchable(p).includes(q)||`principio ${p.n}`.includes(q)||`p${p.n}`===q;
  return componentOK&&keywordOK&&queryOK;
 });
 $("cards").innerHTML=filtered.map(p=>{
  const c=componentFor(p);
  return `<article class="principle-card" style="--tone:${c.color};--soft:${c.soft}">
   <div class="card-top"><span class="component-pill">${p.component.toUpperCase()}</span><span class="principle-number">PRINCIPIO ${String(p.n).padStart(2,"0")}</span></div>
   <h3 class="card-title">${p.name}</h3><p class="card-objective">${p.objective}</p>
   <div class="card-bottom"><span class="field-count">5 campos de auditoría disponibles</span><button class="detail-link" data-open="${p.n}">Consultar ficha →</button></div>
  </article>`;
 }).join("");
 $("resultCount").textContent=`${filtered.length} ${filtered.length===1?"ficha encontrada":"fichas encontradas"}`;
 $("emptyState").hidden=filtered.length!==0;$("cards").hidden=filtered.length===0;
 const filtering=!!q||activeComponent!=="Todos"||!!activeKeyword;
 $("activeFilters").hidden=!filtering;
 $("filterSummary").textContent=[activeComponent!=="Todos"?activeComponent:"",activeKeyword, q?`“${q}”`:""].filter(Boolean).join(" · ");
 $("clearSearch").style.display=q?"block":"none";
 $("cards").querySelectorAll("[data-open]").forEach(b=>b.addEventListener("click",()=>openDetail(Number(b.dataset.open))));
}
function openDetail(n){
 const p=principles.find(x=>x.n===n),c=componentFor(p);
 const field=(title,body,wide=false)=>`<div class="detail-field ${wide?"wide":""}"><h3>${title}</h3>${Array.isArray(body)?`<ul>${body.map(x=>`<li>${x}</li>`).join("")}</ul>`:`<p>${body}</p>`}</div>`;
 $("modalContent").innerHTML=`<div class="modal-head"><span class="component-pill" style="--tone:${c.color};--soft:${c.soft};color:${c.color};background:${c.soft}">${p.component.toUpperCase()}</span><h2 id="modalTitle">Principio ${p.n}. ${p.name}</h2><p>${p.objective}</p></div><div class="detail-fields">
 ${field("1 · Norma / numeral / apartado",`COSO 2013 · ${p.component} · Principio ${p.n}: ${p.name}`,true)}
 ${field("2 · Objetivo de control",p.audit,true)}
 ${field("3 · Evidencia esperada en auditoría",p.evidence)}
 ${field("4 · Prueba / técnica recomendada",p.test)}
 ${field("5 · Riesgo asociado",p.risk,true)}
 </div><p class="source-note">Síntesis académica orientada a auditoría de sistemas. Las evidencias, pruebas y riesgos son ejemplos de aplicación auditora al entorno tecnológico; deben adaptarse al contexto, alcance y criterios de cada auditoría. Consulte el marco COSO oficial para su interpretación completa.</p>`;
 $("modalBackdrop").hidden=false;document.body.style.overflow="hidden";$("modalClose").focus();
}
function closeModal(){$("modalBackdrop").hidden=true;document.body.style.overflow=""}
$("searchInput").addEventListener("input",renderCards);
$("clearSearch").addEventListener("click",()=>{$("searchInput").value="";renderCards();$("searchInput").focus()});
$("resetFilters").addEventListener("click",resetFilters);$("emptyReset").addEventListener("click",resetFilters);
function resetFilters(){activeComponent="Todos";activeKeyword="";$("searchInput").value="";renderNav();renderKeywords();renderCards()}
$("modalClose").addEventListener("click",closeModal);
$("modalBackdrop").addEventListener("click",e=>{if(e.target===$("modalBackdrop"))closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("modalBackdrop").hidden)closeModal()});
renderNav();renderKeywords();renderCards();
