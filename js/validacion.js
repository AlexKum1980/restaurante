/**
 * RESTAURANTE SAKURA - Validación de Formulario de Contacto
 * Validación en cliente para o formulario de contacto
 */

// ============================================
// CONSTANTES E VARIABLES
// ============================================
const formulario = document.getElementById('formulario-contacto');
const campoNome = document.getElementById('nome');
const campoEmail = document.getElementById('email');
const campoTelefono = document.getElementById('telefono');
const campoMensaxe = document.getElementById('mensaxe');
const campoPrivacidade = document.getElementById('privacidade');
const mensaxeResposta = document.getElementById('mensaxe-resposta');

// Expresións regulares para validación
const REGEX_EMAIL = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const REGEX_TELEFONO = /^(\+34|0034)?[6-9][0-9]{8}$/;

// ============================================
// FUNCIÓNS DE VALIDACIÓN
// ============================================

/**
 * Valida que un campo non estea baleiro
 * @param {HTMLInputElement} campo - Campo a validar
 * @returns {boolean} - True se é válido
 */
function validarCampoObrigatorio(campo) {
  const valor = campo.value.trim();
  return valor.length > 0;
}

/**
 * Valida o formato do email
 * @param {string} email - Email a validar
 * @returns {boolean} - True se é válido
 */
function validarEmail(email) {
  return REGEX_EMAIL.test(email.trim());
}

/**
 * Valida o formato do teléfono (opcional pero se se completa debe ser válido)
 * @param {string} telefono - Teléfono a validar
 * @returns {boolean} - True se é válido ou está baleiro
 */
function validarTelefono(telefono) {
  const telefonoLimpo = telefono.trim().replace(/\s/g, '');

  // Se está baleiro, é válido (campo opcional)
  if (telefonoLimpo === '') {
    return true;
  }

  // Se ten valor, debe cumprir o formato
  return REGEX_TELEFONO.test(telefonoLimpo);
}

/**
 * Valida a lonxitude mínima da mensaxe
 * @param {string} mensaxe - Mensaxe a validar
 * @param {number} lonxitudeMinima - Lonxitude mínima requerida
 * @returns {boolean} - True se é válido
 */
function validarLonxitudeMensaxe(mensaxe, lonxitudeMinima = 10) {
  return mensaxe.trim().length >= lonxitudeMinima;
}

/**
 * Valida que o checkbox de privacidade estea marcado
 * @param {HTMLInputElement} checkbox - Checkbox a validar
 * @returns {boolean} - True se está marcado
 */
function validarCheckbox(checkbox) {
  return checkbox.checked;
}

// ============================================
// FUNCIÓNS PARA MOSTRAR ERROS
// ============================================

/**
 * Mostra unha mensaxe de erro nun campo
 * @param {HTMLInputElement} campo - Campo con erro
 * @param {string} mensaxe - Mensaxe de erro a mostrar
 */
function mostrarErro(campo, mensaxe) {
  const idErro = `erro-${campo.id}`;
  const elementoErro = document.getElementById(idErro);

  if (elementoErro) {
    elementoErro.textContent = mensaxe;
    campo.classList.add('erro');
    campo.classList.remove('valido');
    campo.setAttribute('aria-invalid', 'true');
  }
}

/**
 * Elimina a mensaxe de erro dun campo
 * @param {HTMLInputElement} campo - Campo a limpar
 */
function limparErro(campo) {
  const idErro = `erro-${campo.id}`;
  const elementoErro = document.getElementById(idErro);

  if (elementoErro) {
    elementoErro.textContent = '';
    campo.classList.remove('erro');
    campo.classList.add('valido');
    campo.setAttribute('aria-invalid', 'false');
  }
}

/**
 * Mostra unha mensaxe de resposta (éxito ou erro)
 * @param {string} tipo - 'exito' ou 'erro'
 * @param {string} mensaxe - Mensaxe a mostrar
 */
function mostrarMensaxeResposta(tipo, mensaxe) {
  mensaxeResposta.textContent = mensaxe;
  mensaxeResposta.className = `mensaxe-resposta ${tipo}`;
  mensaxeResposta.style.display = 'block';

  // Scroll suave á mensaxe
  mensaxeResposta.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  // Ocultar despois de 5 segundos se é éxito
  if (tipo === 'exito') {
    setTimeout(() => {
      mensaxeResposta.style.display = 'none';
    }, 5000);
  }
}

// ============================================
// VALIDACIÓN POR CAMPO
// ============================================

/**
 * Valida o campo nome
 * @returns {boolean} - True se é válido
 */
function validarNome() {
  if (!validarCampoObrigatorio(campoNome)) {
    mostrarErro(campoNome, 'O campo nome é obrigatorio');
    return false;
  }

  if (campoNome.value.trim().length < 2) {
    mostrarErro(campoNome, 'O nome debe ter polo menos 2 caracteres');
    return false;
  }

  limparErro(campoNome);
  return true;
}

/**
 * Valida o campo email
 * @returns {boolean} - True se é válido
 */
function validarCampoEmail() {
  if (!validarCampoObrigatorio(campoEmail)) {
    mostrarErro(campoEmail, 'O campo email é obrigatorio');
    return false;
  }

  if (!validarEmail(campoEmail.value)) {
    mostrarErro(campoEmail, 'Introduce un email válido');
    return false;
  }

  limparErro(campoEmail);
  return true;
}

/**
 * Valida o campo teléfono (opcional)
 * @returns {boolean} - True se é válido
 */
function validarCampoTelefono() {
  if (!validarTelefono(campoTelefono.value)) {
    mostrarErro(campoTelefono, 'Introduce un teléfono válido (+34 XXX XXX XXX)');
    return false;
  }

  limparErro(campoTelefono);
  return true;
}

/**
 * Valida o campo mensaxe
 * @returns {boolean} - True se é válido
 */
function validarCampoMensaxe() {
  if (!validarCampoObrigatorio(campoMensaxe)) {
    mostrarErro(campoMensaxe, 'O campo mensaxe é obrigatorio');
    return false;
  }

  if (!validarLonxitudeMensaxe(campoMensaxe.value, 10)) {
    mostrarErro(campoMensaxe, 'A mensaxe debe ter polo menos 10 caracteres');
    return false;
  }

  limparErro(campoMensaxe);
  return true;
}

/**
 * Valida o checkbox de privacidade
 * @returns {boolean} - True se é válido
 */
function validarCampoPrivacidade() {
  if (!validarCheckbox(campoPrivacidade)) {
    mostrarErro(campoPrivacidade, 'Debes aceptar a política de privacidade');
    return false;
  }

  limparErro(campoPrivacidade);
  return true;
}

// ============================================
// VALIDACIÓN COMPLETA DO FORMULARIO
// ============================================

/**
 * Valida todo o formulario
 * @returns {boolean} - True se todo é válido
 */
function validarFormulario() {
  let formularioValido = true;

  // Validar cada campo
  if (!validarNome()) formularioValido = false;
  if (!validarCampoEmail()) formularioValido = false;
  if (!validarCampoTelefono()) formularioValido = false;
  if (!validarCampoMensaxe()) formularioValido = false;
  if (!validarCampoPrivacidade()) formularioValido = false;

  return formularioValido;
}

// ============================================
// ENVÍO DO FORMULARIO
// ============================================

/**
 * Procesa o envío do formulario
 * @param {Event} evento - Evento de envío
 */
function procesarEnvioFormulario(evento) {
  evento.preventDefault();

  // Ocultar mensaxes anteriores
  mensaxeResposta.style.display = 'none';

  // Validar formulario
  if (!validarFormulario()) {
    mostrarMensaxeResposta('erro', '✗ Erro ao enviar a mensaxe. Por favor, revisa os campos e téntao de novo.');
    return;
  }

  // Simulación de envío (en produción, aquí iría unha petición ao servidor)
  simularEnvioFormulario();
}

/**
 * Simula o envío do formulario (para o proxecto académico)
 */
function simularEnvioFormulario() {
  // Mostrar mensaxe de éxito
  mostrarMensaxeResposta('exito', '✓ Mensaxe enviada correctamente! Grazas polo teu contacto. Responderemos á túa mensaxe o antes posible.');

  // Limpar formulario despois de 2 segundos
  setTimeout(() => {
    formulario.reset();

    // Limpar clases de validación
    [campoNome, campoEmail, campoTelefono, campoMensaxe, campoPrivacidade].forEach(campo => {
      campo.classList.remove('valido', 'erro');
      campo.removeAttribute('aria-invalid');
    });
  }, 2000);
}

// ============================================
// EVENT LISTENERS
// ============================================

// Validación en tempo real (ao saír do campo)
if (campoNome) {
  campoNome.addEventListener('blur', validarNome);
  campoNome.addEventListener('input', function() {
    if (this.classList.contains('erro')) {
      validarNome();
    }
  });
}

if (campoEmail) {
  campoEmail.addEventListener('blur', validarCampoEmail);
  campoEmail.addEventListener('input', function() {
    if (this.classList.contains('erro')) {
      validarCampoEmail();
    }
  });
}

if (campoTelefono) {
  campoTelefono.addEventListener('blur', validarCampoTelefono);
  campoTelefono.addEventListener('input', function() {
    if (this.classList.contains('erro')) {
      validarCampoTelefono();
    }
  });
}

if (campoMensaxe) {
  campoMensaxe.addEventListener('blur', validarCampoMensaxe);
  campoMensaxe.addEventListener('input', function() {
    if (this.classList.contains('erro')) {
      validarCampoMensaxe();
    }
  });
}

if (campoPrivacidade) {
  campoPrivacidade.addEventListener('change', validarCampoPrivacidade);
}

// Envío do formulario
if (formulario) {
  formulario.addEventListener('submit', procesarEnvioFormulario);
}

// ============================================
// CONSOLE LOG DE CONFIRMACIÓN
// ============================================
console.log('%c✓ Validación de formulario cargada', 'color: #2E7D32; font-weight: bold;');
