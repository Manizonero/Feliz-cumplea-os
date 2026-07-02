// ========== CONFIGURACIÓN DE PREGUNTAS DE SEGURIDAD ==========
// Las respuestas se comparan en mayúsculas para evitar errores
const SECURITY_ANSWERS = {
    q1: 'KITSUNE',      // Mitológico, cuanto más sabio, más colas muestra
    q2: 'ROBERTO LUTI', // "La primera fue muy apropiada para ese primer encuentro"
    q3: 'NECIA'         // Es inquieta, es traviesa, es...
};

// ========== ELEMENTOS DEL DOM ==========
const lockScreen = document.getElementById('lockScreen');
const mainContent = document.getElementById('mainContent');
const securityForm = document.getElementById('securityForm');
const errorMsg = document.getElementById('errorMsg');
const photoCards = document.querySelectorAll('.photo-card');
const checkIcons = {
    q1: document.getElementById('check1'),
    q2: document.getElementById('check2'),
    q3: document.getElementById('check3')
};
const inputs = {
    q1: document.getElementById('q1'),
    q2: document.getElementById('q2'),
    q3: document.getElementById('q3')
};

// ========== FUNCIÓN DE VALIDACIÓN ==========
function validateAnswers(answers) {
    return Object.keys(SECURITY_ANSWERS).every(key => {
        // Convertir a mayúsculas y eliminar espacios extra para comparar
        const userAnswer = answers[key] ? answers[key].toUpperCase().trim() : '';
        const correctAnswer = SECURITY_ANSWERS[key].toUpperCase().trim();
        return userAnswer === correctAnswer;
    });
}

// ========== VALIDACIÓN EN TIEMPO REAL ==========
function checkSingleAnswer(key, value) {
    const userAnswer = value ? value.toUpperCase().trim() : '';
    const correctAnswer = SECURITY_ANSWERS[key].toUpperCase().trim();
    const checkIcon = checkIcons[key];
    
    if (userAnswer === correctAnswer) {
        checkIcon.textContent = '✅';
        checkIcon.classList.add('correct');
    } else {
        checkIcon.textContent = '';
        checkIcon.classList.remove('correct');
    }
    
    // Actualizar contador y estado del botón
    updateCounterAndButton();
}

// ========== ACTUALIZAR CONTADOR Y BOTÓN ==========
function updateCounterAndButton() {
    let correctCount = 0;
    
    // Contar respuestas correctas
    Object.keys(inputs).forEach(key => {
        const userAnswer = inputs[key].value ? inputs[key].value.toUpperCase().trim() : '';
        const correctAnswer = SECURITY_ANSWERS[key].toUpperCase().trim();
        if (userAnswer === correctAnswer) {
            correctCount++;
        }
    });
    
    // Actualizar contador
    const counter = document.getElementById('counter');
    counter.textContent = `${correctCount} de 3 respuestas correctas`;
    
    // Cambiar color del contador según el progreso
    if (correctCount === 0) {
        counter.style.color = '#666';
    } else if (correctCount < 3) {
        counter.style.color = '#f39c12';
    } else {
        counter.style.color = '#27ae60';
        counter.style.fontWeight = 'bold';
    }
    
    // Habilitar/deshabilitar botón
    const unlockBtn = document.getElementById('unlockBtn');
    if (correctCount === 3) {
        unlockBtn.disabled = false;
    } else {
        unlockBtn.disabled = true;
    }
}

// Agregar event listeners a cada input
Object.keys(inputs).forEach(key => {
    inputs[key].addEventListener('input', (e) => {
        checkSingleAnswer(key, e.target.value);
    });
    
    // También validar cuando pierde el foco
    inputs[key].addEventListener('blur', (e) => {
        checkSingleAnswer(key, e.target.value);
    });
});

// ========== MANEJO DEL FORMULARIO ==========
securityForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const answers = {
        q1: document.getElementById('q1').value,
        q2: document.getElementById('q2').value,
        q3: document.getElementById('q3').value
    };
    
    if (validateAnswers(answers)) {
        // Respuestas correctas - mostrar checkmark verde
        showSuccessMessage();
        
        // Desbloquear página después de 1.5 segundos
        setTimeout(() => {
            unlockPage();
        }, 1500);
    } else {
        // Respuestas incorrectas - mostrar error
        showError('Ups, alguna respuesta no es correcta. Intenta de nuevo 💔');
        
        // Efecto de shake en el formulario
        const container = document.querySelector('.lock-container');
        container.style.animation = 'shake 0.5s ease';
        setTimeout(() => {
            container.style.animation = '';
        }, 500);
        
        // Limpiar campos
        securityForm.reset();
    }
});

// ========== FUNCIÓN DE DESBLOQUEO ==========
function unlockPage() {
    // Ocultar pantalla de bloqueo con animación
    lockScreen.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    lockScreen.style.opacity = '0';
    lockScreen.style.transform = 'scale(1.1)';
    
    setTimeout(() => {
        lockScreen.classList.add('hidden');
        mainContent.classList.remove('hidden');
        
        // Scroll suave al inicio
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Disparar confeti (opcional)
        createConfetti();
    }, 800);
}

// ========== FUNCIÓN DE ERROR ==========
function showError(message) {
    errorMsg.textContent = message;
    errorMsg.style.color = '#e74c3c';
    errorMsg.style.animation = 'fadeIn 0.3s ease';
    
    // Limpiar mensaje después de 3 segundos
    setTimeout(() => {
        errorMsg.textContent = '';
    }, 3000);
}

// ========== FUNCIÓN DE ÉXITO (CHECKMARK VERDE) ==========
function showSuccessMessage() {
    errorMsg.innerHTML = '✅ ¡Correcto! Preparando tu sorpresa...';
    errorMsg.style.color = '#27ae60';
    errorMsg.style.fontSize = '1.2rem';
    errorMsg.style.fontWeight = 'bold';
    errorMsg.style.animation = 'fadeIn 0.3s ease';
    
    // Cambiar color del botón a verde
    const unlockBtn = document.querySelector('.unlock-btn');
    unlockBtn.style.background = 'linear-gradient(135deg, #27ae60, #2ecc71)';
    unlockBtn.innerHTML = '<span>¡Perfecto! ✨</span>';
    
    // Efecto de confeti adicional
    createConfetti();
}

// ========== INTERACCIÓN CON FOTOS ==========
photoCards.forEach(card => {
    card.addEventListener('click', function() {
        // Remover clase active de todas las tarjetas
        photoCards.forEach(c => c.classList.remove('active'));
        
        // Agregar clase active a la tarjeta clickeada
        this.classList.add('active');
        
        // Obtener el mensaje
        const message = this.getAttribute('data-message');
        const messageText = this.querySelector('.message-text');
        
        // Animar el mensaje
        messageText.style.opacity = '0';
        messageText.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            messageText.textContent = message;
            messageText.style.transition = 'all 0.4s ease';
            messageText.style.opacity = '1';
            messageText.style.transform = 'translateY(0)';
        }, 100);
    });
    
    // Cerrar overlay al hacer clic fuera (en móviles)
    card.addEventListener('touchstart', function(e) {
        if (e.target === this || e.target.classList.contains('photo-placeholder')) {
            this.classList.toggle('active');
        }
    });
});

// ========== CONFETI CELEBRACIÓN ==========
function createConfetti() {
    const colors = ['#ff6b9d', '#ff8fab', '#ffb3c6', '#ffd700', '#ff69b4', '#ff1493'];
    const confettiCount = 100;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                width: ${Math.random() * 10 + 5}px;
                height: ${Math.random() * 10 + 5}px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                left: ${Math.random() * 100}vw;
                top: -10px;
                border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
                pointer-events: none;
                z-index: 9999;
                animation: confettiFall ${Math.random() * 3 + 2}s linear forwards;
            `;
            
            document.body.appendChild(confetti);
            
            // Remover confeti después de la animación
            setTimeout(() => {
                confetti.remove();
            }, 5000);
        }, i * 30);
    }
}

// ========== ANIMACIONES CSS ADICIONALES ==========
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
    
    @keyframes confettiFall {
        to {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
    
    @keyframes successPulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
    }
    
    .success-animation {
        animation: successPulse 0.5s ease;
    }
`;
document.head.appendChild(style);

// ========== PREVENIR CIERRE ACCIDENTAL ==========
window.addEventListener('beforeunload', (e) => {
    if (!mainContent.classList.contains('hidden')) {
        e.preventDefault();
        e.returnValue = '';
    }
});

// ========== EFECTO PARALLAX SUAVE (opcional) ==========
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const header = document.querySelector('.header');
    if (header) {
        header.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// ========== INICIALIZACIÓN ==========
console.log('💖 Página de cumpleaños lista!');
console.log('📝 Recuerda modificar las respuestas en SECURITY_ANSWERS');
console.log('📸 Agrega tus fotos reemplazando los placeholders');