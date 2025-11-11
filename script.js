// ----------------------------------
// JAVASCRIPT: Lógica de Diálogo
// ----------------------------------
const dialogueTextElement = document.getElementById('dialogue-text');
const dialogBox = document.getElementById('dialog-box');
const startButton = document.getElementById('start-button');
const narratorElement = document.getElementById('narrator');
const clickIndicator = document.getElementById('click-indicator');

const dialogues = [
    "Joven aprendiz. Soy Semionovich, el Game Master de la Psicología Táctica.",
    "Has venido buscando el secreto. El secreto no es la venta, sino la **Atención**.",
    "La mente de tu interlocutor es un campo de batalla. La Lógica es una trampa. ¿Te atreves a decodificarla?",
    "Tu juego es **ARCANA COGNITIVA**. Consiste en 9 Misiones implacables.",
    "Cada misión es una auditoría a tu mente: debes desmantelar un **Sesgo** o una **Falacia** usando el **Storytelling** como tu única arma.",
    "Mira a la derecha. Esos son los 8 Pilares de la Decodificación. Cada respuesta que escribas será juzgada por ellos.",
    "No te apresures. Solo con 50 Puntos XP serás coronado Maestro Táctico. Menos es fracaso.",
    "Si fracasas aquí, fracasarás al intentar leer a cualquier persona. ¿Estás listo para esta aventura mental?",
    "El portal se abre. ¡Demuéstrame que tu conciencia no tiene límites!",
    "Es importante que crees un documento con el link a la conversación que tendremos para que te sea considerada la evaluación en la rúbrica",
    "¡El portal está listo! Clica el botón de abajo. ¡La simulación espera!",
];

let dialogueIndex = 0;
let isTyping = false;

function typeDialogue(text, callback) {
    isTyping = true;
    clickIndicator.style.display = 'none'; // Ocultar al empezar a escribir
    let i = 0;
    dialogueTextElement.innerHTML = "";
    const typing = setInterval(() => {
        if (i < text.length) {
            dialogueTextElement.innerHTML += text.charAt(i);
            i++;
        } else {
            clearInterval(typing);
            isTyping = false;
            clickIndicator.style.display = 'block'; // Mostrar al terminar
            if (callback) {
                callback();
            }
        }
    }, 50);
}

function displayNextDialogue() {
    if (isTyping) return;

    if (dialogueIndex < dialogues.length) {
        typeDialogue(dialogues[dialogueIndex], () => {
            if (dialogueIndex === dialogues.length - 1) {
                dialogBox.style.cursor = 'default';
                startButton.style.display = 'block';
                clickIndicator.style.display = 'none'; // Ocultar al final
                dialogBox.removeEventListener('click', displayNextDialogue);
            }
        });
        dialogueIndex++;
    }
}

// Inicializar
setTimeout(() => {
    narratorElement.textContent = "Semionovich:";
    displayNextDialogue();
}, 1000); // Espera 1 segundo para empezar

// Manejar click en la caja de diálogo para avanzar
dialogBox.addEventListener('click', displayNextDialogue);