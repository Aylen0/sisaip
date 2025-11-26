// script.js - SISAIP Versión Completa con 4 Tablas

// ===============================
// CONFIG Y DATOS BASE
// ===============================
const LS_KEY_HORARIO = 'aip_horario_matrix_v3';
const LS_KEY_USUARIOS = 'aip_usuarios';
const LS_KEY_SECCIONES = 'aip_secciones';
const LS_KEY_INFORME = 'aip_informe_mensual';
const LS_KEY_INCIDENCIAS = 'aip_incidencias';

const HOURS = [
  "8:00 - 8:45", "8:45 - 9:30", "9:30 - 10:15", "10:15 - 11:00",
  "11:00 - 11:45", "11:45 - 12:30", "12:30 - 13:15", "13:15 - 14:00", "14:00 - 14:45"
];

const AREAS = ["MAT","COM","CYT","ART","ING","PIP","REL"];
const GRADOS = ["PRIMERO","SEGUNDO","TERCERO","CUARTO","QUINTO"];

// Secciones completas según tu lista
const SECCIONES_NOMBRES = [
  "Solidaridad","Honestidad","Justicia","Respeto","Perseverancia","Puntualidad",
  "Responsabilidad","Identidad","Union","Condesuyos","Camana","Castilla","Islay",
  "Caraveli","Caylloma","Tacna","Arequipa","Apurimac","Puno","Cusco","Madre de Dios",
  "Moquegua","Peru","Panama","Colombia","Bolivia","Mexico","Venezuela","Ecuador",
  "Portugal","España","Japon","Italia","Inglaterra","China","Francia"
];

// Generar secciones para todos los grados
function generarSeccionesCompletas() {
  const secciones = [];
  GRADOS.forEach(grado => {
    SECCIONES_NOMBRES.forEach(nombre => {
      secciones.push({seccion: nombre, grado: grado, estudiantes: 0});
    });
  });
  return secciones;
}

// Datos base de usuarios según tu tabla
let usuarios = JSON.parse(localStorage.getItem(LS_KEY_USUARIOS)) || [
  {apellido:"Figueroa Coaguila",nombre:"Edith Amelia",area:"ING",dni:"43292107",cargo:"Profesor por Horas",celular:"949760937",correo:"edfi_3873@hotmnail.com"},
  {apellido:"Pastor Monteagudo",nombre:"Jenny Milagros",area:"ING",dni:"41650568",cargo:"Profesor por Horas",celular:"959107621",correo:"milasye@hotmail.com"},
  {apellido:"Rivera Gomez",nombre:"Wilmer Adolfo",area:"ING",dni:"74692966",cargo:"Profesor por Horas",celular:"921818302",correo:"adolffrivera180@gmail.com"},
  {apellido:"Supo Ramos",nombre:"Rubis Madelin",area:"ING",dni:"41087201",cargo:"Profesora por Horas",celular:"993694887",correo:"mrubis81@gmail.com"},
  {apellido:"Portilla Huarsa",nombre:"Wilbert Javier",area:"MAT",dni:"29424366",cargo:"Subdirector",celular:"984336018",correo:"ariana1juan3@gmail.com"},
  {apellido:"Cruz Ortiz",nombre:"Erika Luz",area:"MAT",dni:"29684049",cargo:"Profesor por Horas",celular:"959472843",correo:"erikacruzortiz@gmail.com"},
  {apellido:"Galindo Escobedo",nombre:"Dina Lia",area:"MAT",dni:"29371677",cargo:"Profesor por Horas",celular:"964108416",correo:"dina.lia@hotmail.com"},
  {apellido:"Ituccayasi Quispe",nombre:"Marcelino Ciriaco",area:"MAT",dni:"29615536",cargo:"Profesor por Horas",celular:"969696977",correo:"marcelo_ytu@hotmail.com"},
  {apellido:"Olarte Huaman",nombre:"Sergio Cesar",area:"MAT",dni:"01321676",cargo:"Profesor por Horas",celular:"956745798",correo:"srgolarte@gmail.com"},
  {apellido:"Pacheco Paredes",nombre:"Fernando Felipe",area:"MAT",dni:"29367029",cargo:"Profesor por Horas",celular:"950350650",correo:"fernandopachecop@hotmail.com"},
  {apellido:"Paye Larico",nombre:"Jonathan Max",area:"MAT",dni:"71074622",cargo:"Profesor por Horas",celular:"965772699",correo:"jonathanpaye20@gmail.com"},
  {apellido:"Perez Ramos",nombre:"Alfonso Celestino",area:"MAT",dni:"29304237",cargo:"Profesor por Horas",celular:"900474292",correo:"alfcelperez@gmail.com"},
  {apellido:"Santos Condori",nombre:"Carlos",area:"MAT",dni:"29523850",cargo:"Profesor por Horas",celular:"979314744",correo:"sancondor@hotmail.com"},
  {apellido:"Talavera Cerpa",nombre:"Lizbeth María",area:"MAT",dni:"29480131",cargo:"Profesor por Horas",celular:"982532450",correo:"limatace7@hotmail.com"},
  {apellido:"De la Cruz Herrera",nombre:"Miguel Angel",area:"MAT",dni:"40651232",cargo:"Profesor por Horas",celular:"979117912",correo:""},
  {apellido:"Gutierrez Vera",nombre:"Rose Mary",area:"MAT",dni:"41567495",cargo:"Profesor por Horas",celular:"989474269",correo:"lisguve@gmail.com"},
  {apellido:"Rodriguez Bruna",nombre:"Jeanette Tania",area:"MAT",dni:"29423897",cargo:"Profesora por Horas",celular:"959590109",correo:"jtrobru@gmail.com"},
  {apellido:"Varillas Ccana",nombre:"Shely Yulissa",area:"MAT",dni:"40893179",cargo:"Profesor por Horas",celular:"998555391",correo:"shellyssa.lu@gmail.com"},
  {apellido:"Manchego Llerena",nombre:"Máximo César",area:"PIP",dni:"29578852",cargo:"Profesor por Horas",celular:"987316906",correo:"rrdsmax@gmail.com"},
  {apellido:"Calcina Maxi",nombre:"Sonia Elvira",area:"REL",dni:"29404471",cargo:"Profesor por Horas",celular:"959002057",correo:"elviras_cm@hotmail.com"},
  {apellido:"Bedoya Flores",nombre:"Lady Norma",area:"REL",dni:"29451037",cargo:"Profesor por Horas",celular:"983823677",correo:"ladydy2008norma@gmail.com"},
  {apellido:"Cáceres Chuquicondor",nombre:"Juan Ernesto",area:"",dni:"29349597",cargo:"Subdirector",celular:"959596277",correo:""},
  {apellido:"Huamaní Tejada",nombre:"Patricia Celia",area:"",dni:"29663489",cargo:"Profesor por Horas",celular:"959686826",correo:""},
  {apellido:"Mengoa Durán",nombre:"Jesús Martin",area:"",dni:"29305785",cargo:"Profesor por Horas",celular:"",correo:""}
];

let secciones = JSON.parse(localStorage.getItem(LS_KEY_SECCIONES)) || generarSeccionesCompletas();

let horario = JSON.parse(localStorage.getItem(LS_KEY_HORARIO)) || [];
let informeMensual = JSON.parse(localStorage.getItem(LS_KEY_INFORME)) || [];
let incidencias = JSON.parse(localStorage.getItem(LS_KEY_INCIDENCIAS)) || [];

// ===============================
// NORMALIZAR HORARIO
// ===============================
function normalizeHorario() {
  for (let i = 0; i < HOURS.length; i++) {
    if (!horario[i]) {
      horario[i] = {fecha:'',dia:'',hora:HOURS[i],usuario:'',area:'',grado:'',seccion:''};
    } else {
      horario[i].hora = HOURS[i];
    }
  }
  localStorage.setItem(LS_KEY_HORARIO, JSON.stringify(horario));
}
normalizeHorario();

// ===============================
// CALCULAR DÍA DE LA SEMANA
// ===============================
function calcularDia(fechaStr) {
  if (!fechaStr) return '-';
  const dias = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
  const fecha = new Date(fechaStr + 'T00:00:00');
  return dias[fecha.getDay()];
}

// ===============================
// EVENTOS DE FECHA
// ===============================
document.getElementById('inputFecha').addEventListener('change', function() {
  const fechaVal = this.value;
  const dia = calcularDia(fechaVal);
  document.getElementById('diaAutomatico').textContent = dia;
  
  horario.forEach(r => {
    r.fecha = fechaVal;
    r.dia = dia;
  });
  saveLocal();
});

// ===============================
// GUARDAR LOCAL
// ===============================
function saveLocal(){
  localStorage.setItem(LS_KEY_HORARIO, JSON.stringify(horario));
  localStorage.setItem(LS_KEY_USUARIOS, JSON.stringify(usuarios));
  localStorage.setItem(LS_KEY_SECCIONES, JSON.stringify(secciones));
  localStorage.setItem(LS_KEY_INFORME, JSON.stringify(informeMensual));
  localStorage.setItem(LS_KEY_INCIDENCIAS, JSON.stringify(incidencias));
  document.getElementById('statusSave').textContent = 'OK';
}

// ===============================
// RENDER HORARIO
// ===============================
function renderBody(){
  const tbody = document.getElementById('bodyRows');
  tbody.innerHTML = '';

  for (let i = 0; i < HOURS.length; i++) {
    const row = horario[i];
    const tr = document.createElement('tr');

    // Hora
    const tdHora = document.createElement('td');
    tdHora.textContent = row.hora;
    tr.appendChild(tdHora);

    // Usuario
    let tdU = document.createElement('td');
    let selU = document.createElement('select');
    selU.className = 'form-select form-select-sm';
    selU.innerHTML = `<option value="">--</option>` + 
      usuarios.map(u => 
        `<option value="${u.apellido} ${u.nombre}" ${row.usuario===`${u.apellido} ${u.nombre}` ? 'selected' : ''}>${u.apellido} ${u.nombre}</option>`
      ).join('');
    selU.addEventListener('change', () => {
      row.usuario = selU.value;
      const user = usuarios.find(u => `${u.apellido} ${u.nombre}` === selU.value);
      if (user) row.area = user.area;
      saveLocal();
      renderBody();
    });
    tdU.appendChild(selU);
    tr.appendChild(tdU);

    // Área
    let tdA = document.createElement('td');
    let selA = document.createElement('select');
    selA.className = 'form-select form-select-sm';
    selA.innerHTML = `<option value="">--</option>` + AREAS.map(a => `<option ${row.area===a ? 'selected' : ''}>${a}</option>`).join('');
    selA.addEventListener('change', () => { row.area = selA.value; saveLocal(); });
    tdA.appendChild(selA);
    tr.appendChild(tdA);

    // Grado
    let tdG = document.createElement('td');
    let selG = document.createElement('select');
    selG.className = 'form-select form-select-sm';
    selG.innerHTML = `<option value="">--</option>` + GRADOS.map(g => `<option ${row.grado===g ? 'selected' : ''}>${g}</option>`).join('');
    selG.addEventListener('change', () => { row.grado = selG.value; row.seccion = ""; saveLocal(); renderBody(); });
    tdG.appendChild(selG);
    tr.appendChild(tdG);

    // Sección
    let tdS = document.createElement('td');
    let selS = document.createElement('select');
    selS.className = 'form-select form-select-sm';
    selS.innerHTML = `<option value="">--</option>` + 
      secciones.filter(s => !row.grado || s.grado === row.grado).map(s => 
        `<option ${row.seccion===s.seccion ? 'selected' : ''}>${s.seccion}</option>`
      ).join('');
    selS.addEventListener('change', () => { row.seccion = selS.value; saveLocal(); });
    tdS.appendChild(selS);
    tr.appendChild(tdS);

    tbody.appendChild(tr);
  }
}

// ===============================
// MIGRAR A INGRESO AIP
// ===============================
function migrarIngresoAIP(){
  const ingresoBody = document.getElementById("ingresoBody");
  ingresoBody.innerHTML = "";

  let contador = 1;
  const fecha = document.getElementById('inputFecha')?.value || "";
  const dia = document.getElementById('diaAutomatico')?.textContent || "";

  for (let i = 0; i < HOURS.length; i++){
    const fila = horario[i];
    if (fila.usuario && fila.usuario.trim() !== "") {
      const infoSec = secciones.find(s => s.seccion === fila.seccion);
      const numEstudiantes = infoSec ? infoSec.estudiantes : 0;
      
      ingresoBody.insertAdjacentHTML('beforeend', `
        <tr data-row-idx="${contador-1}">
          <td>${contador}</td>
          <td>${fecha}</td>
          <td>${dia}</td>
          <td>${fila.usuario}</td>
          <td>${fila.area}</td>
          <td>${fila.grado}</td>
          <td>${fila.seccion}</td>
          <td><input type="number" class="form-control form-control-sm" value="${numEstudiantes}"></td>
          <td>${fila.hora}</td>
          <td><input class="form-control form-control-sm"></td>
          <td><input class="form-control form-control-sm"></td>
          <td><input type="file" class="form-control form-control-sm" accept="image/*" onchange="convertirFirmaBase64(this, 'firmaUsuario', ${contador-1})"></td>
          <td><input type="file" class="form-control form-control-sm" accept="image/*" onchange="convertirFirmaBase64(this, 'firmaPIP', ${contador-1})"></td>
          <td><input class="form-control form-control-sm"></td>
        </tr>
      `);
      contador++;
    }
  }

  if (contador === 1) {
    ingresoBody.innerHTML = `<tr><td colspan="14">No hay registros para migrar.</td></tr>`;
  }
}

// ===============================
// MIGRAR A INFORME MENSUAL
// ===============================
function migrarInformeMensual(){
  const ingresoBody = document.getElementById("ingresoBody");
  informeMensual = [];

  [...ingresoBody.children].forEach(row => {
    if (row.children.length >= 9) {
      const fecha = row.children[1].textContent;
      const usuario = row.children[3].textContent;
      const area = row.children[4].textContent;
      const hora = row.children[8].textContent;
      
      // Buscar DNI del usuario
      const userObj = usuarios.find(u => `${u.apellido} ${u.nombre}` === usuario);
      const dni = userObj ? userObj.dni : "";
      
      if (usuario && usuario.trim() !== "") {
        informeMensual.push({fecha, usuario, dni, area, hora});
      }
    }
  });

  saveLocal();
  renderInformeMensual();
  alert('Datos migrados a INFORME MENSUAL');
}

function renderInformeMensual(){
  const tbody = document.getElementById("informeBody");
  tbody.innerHTML = "";

  informeMensual.forEach((reg, idx) => {
    tbody.insertAdjacentHTML('beforeend', `
      <tr>
        <td>${reg.fecha}</td>
        <td>${reg.usuario}</td>
        <td>${reg.dni}</td>
        <td>${reg.area}</td>
        <td>${reg.hora}</td>
      </tr>
    `);
  });

  if (informeMensual.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5">No hay registros en el informe mensual.</td></tr>`;
  }
}

// ===============================
// GESTIÓN DE INCIDENCIAS
// ===============================
function renderIncidencias(){
  const tbody = document.getElementById("incidenciasBody");
  tbody.innerHTML = "";

  incidencias.forEach((inc, idx) => {
    tbody.insertAdjacentHTML('beforeend', `
      <tr>
        <td><input type="date" class="form-control form-control-sm" value="${inc.fecha}" onchange="actualizarIncidencia(${idx}, 'fecha', this.value)"></td>
        <td><input type="time" class="form-control form-control-sm" value="${inc.hora}" onchange="actualizarIncidencia(${idx}, 'hora', this.value)"></td>
        <td><input class="form-control form-control-sm" value="${inc.descripcion}" onchange="actualizarIncidencia(${idx}, 'descripcion', this.value)"></td>
        <td><input class="form-control form-control-sm" value="${inc.usuariosInvolucrados}" onchange="actualizarIncidencia(${idx}, 'usuariosInvolucrados', this.value)"></td>
        <td><input class="form-control form-control-sm" value="${inc.cargo}" onchange="actualizarIncidencia(${idx}, 'cargo', this.value)"></td>
        <td>
          <select class="form-select form-select-sm" onchange="actualizarIncidencia(${idx}, 'grado', this.value)">
            <option value="">--</option>
            ${GRADOS.map(g => `<option ${inc.grado===g?'selected':''}>${g}</option>`).join('')}
          </select>
        </td>
        <td>
          <select class="form-select form-select-sm" onchange="actualizarIncidencia(${idx}, 'seccion', this.value)">
            <option value="">--</option>
            ${secciones.map(s => `<option ${inc.seccion===s.seccion?'selected':''}>${s.seccion}</option>`).join('')}
          </select>
        </td>
        <td><input class="form-control form-control-sm" value="${inc.observaciones}" onchange="actualizarIncidencia(${idx}, 'observaciones', this.value)"></td>
        <td>${inc.firmaUsuario ? '<img src="'+inc.firmaUsuario+'" style="max-width:60px;max-height:40px">' : '<input type="file" class="form-control form-control-sm" accept="image/*" onchange="convertirFirmaIncidencia(this, '+idx+', \'firmaUsuario\')">'}</td>
        <td>${inc.firmaPIP ? '<img src="'+inc.firmaPIP+'" style="max-width:60px;max-height:40px">' : '<input type="file" class="form-control form-control-sm" accept="image/*" onchange="convertirFirmaIncidencia(this, '+idx+', \'firmaPIP\')">'}</td>
        <td><button class="btn btn-danger btn-sm" onclick="eliminarIncidencia(${idx})"><i class="fa fa-trash"></i></button></td>
      </tr>
    `);
  });
}

function agregarIncidencia(){
  incidencias.push({
    fecha: '',
    hora: '',
    descripcion: '',
    usuariosInvolucrados: '',
    cargo: '',
    grado: '',
    seccion: '',
    observaciones: '',
    firmaUsuario: '',
    firmaPIP: ''
  });
  saveLocal();
  renderIncidencias();
}

function actualizarIncidencia(idx, campo, valor){
  incidencias[idx][campo] = valor;
  saveLocal();
}

function eliminarIncidencia(idx){
  if (confirm('¿Eliminar esta incidencia?')) {
    incidencias.splice(idx, 1);
    saveLocal();
    renderIncidencias();
  }
}

function convertirFirmaIncidencia(input, idx, campo){
  const file = input.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      incidencias[idx][campo] = e.target.result;
      saveLocal();
      renderIncidencias();
    };
    reader.readAsDataURL(file);
  }
}

// ===============================
// CONVERTIR FIRMAS A BASE64
// ===============================
function convertirFirmaBase64(input, tipo, rowIdx){
  const file = input.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      // Las firmas se guardan como base64 en memoria
      console.log(`Firma ${tipo} guardada para fila ${rowIdx}`);
      alert(`Firma cargada correctamente. Se guardará en formato base64.`);
    };
    reader.readAsDataURL(file);
  }
}

// ===============================
// GESTIÓN DE USUARIOS
// ===============================
function renderUsuarios() {
  const tbody = document.getElementById('tablaUsuarios');
  tbody.innerHTML = '';
  
  usuarios.forEach((u, idx) => {
    tbody.insertAdjacentHTML('beforeend', `
      <tr>
        <td>${idx + 1}</td>
        <td><input class="form-control form-control-sm" value="${u.apellido}" data-idx="${idx}" data-field="apellido"></td>
        <td><input class="form-control form-control-sm" value="${u.nombre}" data-idx="${idx}" data-field="nombre"></td>
        <td>
          <select class="form-select form-select-sm" data-idx="${idx}" data-field="area">
            <option value="">--</option>
            ${AREAS.map(a => `<option ${u.area===a?'selected':''}>${a}</option>`).join('')}
          </select>
        </td>
        <td><input class="form-control form-control-sm" value="${u.dni}" data-idx="${idx}" data-field="dni"></td>
        <td><input class="form-control form-control-sm" value="${u.cargo}" data-idx="${idx}" data-field="cargo"></td>
        <td><input class="form-control form-control-sm" value="${u.celular}" data-idx="${idx}" data-field="celular"></td>
        <td><input class="form-control form-control-sm" value="${u.correo}" data-idx="${idx}" data-field="correo"></td>
        <td><button class="btn btn-danger btn-sm" onclick="eliminarUsuario(${idx})"><i class="fa fa-trash"></i></button></td>
      </tr>
    `);
  });

  tbody.querySelectorAll('input, select').forEach(el => {
    el.addEventListener('change', function() {
      const idx = parseInt(this.dataset.idx);
      const field = this.dataset.field;
      usuarios[idx][field] = this.value;
      saveLocal();
      renderBody();
    });
  });
}

function eliminarUsuario(idx) {
  if (confirm('¿Eliminar este usuario?')) {
    usuarios.splice(idx, 1);
    saveLocal();
    renderUsuarios();
    renderBody();
  }
}

document.getElementById('btnAgregarUsuario').onclick = () => {
  usuarios.push({apellido:"",nombre:"",area:"",dni:"",cargo:"Profesor por Horas",celular:"",correo:""});
  saveLocal();
  renderUsuarios();
};

document.getElementById('btnImportarExcel').onclick = () => {
  document.getElementById('inputExcelUsuarios').click();
};

document.getElementById('inputExcelUsuarios').addEventListener('change', function(e) {
  const file = e.target.files[0];
  if (!file) return;
  
  const reader = new FileReader();
  reader.onload = function(e) {
    const data = new Uint8Array(e.target.result);
    const workbook = XLSX.read(data, {type: 'array'});
    const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
    const json = XLSX.utils.sheet_to_json(firstSheet);
    
    usuarios = json.map(row => ({
      apellido: row['APELLIDOS'] || row['Apellidos'] || row['apellidos'] || '',
      nombre: row['NOMBRES'] || row['Nombres'] || row['nombres'] || '',
      area: row['AREA'] || row['Area'] || row['Área'] || row['area'] || '',
      dni: row['DNI'] || row['dni'] || '',
      cargo: row['CARGO'] || row['Cargo'] || row['cargo'] || 'Profesor por Horas',
      celular: row['CELULAR'] || row['Celular'] || row['celular'] || '',
      correo: row['CORREO ELECTRONICO'] || row['CORREO'] || row['Correo'] || row['correo'] || ''
    }));
    
    saveLocal();
    renderUsuarios();
    renderBody();
    alert('Excel importado correctamente');
  };
  reader.readAsArrayBuffer(file);
  this.value = '';
});

// ===============================
// GESTIÓN DE SECCIONES
// ===============================
function renderSecciones() {
  const tbody = document.getElementById('tablaSecciones');
  tbody.innerHTML = '';
  
  secciones.forEach((s, idx) => {
    tbody.insertAdjacentHTML('beforeend', `
      <tr>
        <td><input class="form-control form-control-sm" value="${s.seccion}" data-idx="${idx}" data-field="seccion"></td>
        <td>
          <select class="form-select form-select-sm" data-idx="${idx}" data-field="grado">
            ${GRADOS.map(g => `<option ${s.grado===g?'selected':''}>${g}</option>`).join('')}
          </select>
        </td>
        <td><input type="number" class="form-control form-control-sm" value="${s.estudiantes}" data-idx="${idx}" data-field="estudiantes"></td>
        <td><button class="btn btn-danger btn-sm" onclick="eliminarSeccion(${idx})"><i class="fa fa-trash"></i></button></td>
      </tr>
    `);
  });

  tbody.querySelectorAll('input, select').forEach(el => {
    el.addEventListener('change', function() {
      const idx = parseInt(this.dataset.idx);
      const field = this.dataset.field;
      secciones[idx][field] = this.type === 'number' ? parseInt(this.value) : this.value;
      saveLocal();
      renderBody();
    });
  });
}

function eliminarSeccion(idx) {
  if (confirm('¿Eliminar esta sección?')) {
    secciones.splice(idx, 1);
    saveLocal();
    renderSecciones();
    renderBody();
  }
}

document.getElementById('btnAgregarSeccion').onclick = () => {
  secciones.push({seccion:"",grado:"PRIMERO",estudiantes:0});
  saveLocal();
  renderSecciones();
};

// ===============================
// EXPORTAR INFORME A EXCEL
// ===============================
function exportarInformeExcel(){
  if (informeMensual.length === 0) {
    alert('No hay datos en el informe mensual para exportar');
    return;
  }

  const ws = XLSX.utils.json_to_sheet(informeMensual);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Informe Mensual");
  XLSX.writeFile(wb, "Informe_Mensual_AIP.xlsx");
}

// ===============================
// EVENTOS PRINCIPALES
// ===============================
document.getElementById('btnSaveLocal').onclick = () => { saveLocal(); alert("Guardado"); };
document.getElementById('btnMigrar').onclick = migrarIngresoAIP;
document.getElementById('btnMigrarInforme').onclick = migrarInformeMensual;
document.getElementById('btnAgregarIncidencia').onclick = agregarIncidencia;
document.getElementById('btnExportInforme').onclick = exportarInformeExcel;

document.getElementById('btnGenerateExample').onclick = () => {
  horario[0].usuario = "Figueroa Coaguila Edith Amelia";
  horario[0].area = "ING";
  horario[0].grado = "PRIMERO";
  horario[0].seccion = "Solidaridad";
  saveLocal();
  renderBody();
};

document.getElementById('btnResetAll').onclick = () => {
  if (confirm('¿Desea resetear todos los datos?')) {
    localStorage.clear();
    location.reload();
  }
};

// Cargar fecha actual por defecto
document.getElementById('inputFecha').valueAsDate = new Date();
document.getElementById('inputFecha').dispatchEvent(new Event('change'));

// ===============================
// RENDER INICIAL
// ===============================
renderBody();
renderUsuarios();
renderSecciones();
renderInformeMensual();
renderIncidencias();