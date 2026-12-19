document.addEventListener("DOMContentLoaded", () => {
    // Elementos del DOM
    const body = document.body;
    const percentageEl = document.getElementById("percentage");
    const statusMessageEl = document.getElementById("statusMessage");
    const subMessageEl = document.getElementById("subMessage");
    const progressBarEl = document.getElementById("progressBar");

    const secretMenu = document.getElementById("secretMenu");
    const closeMenuBtn = document.getElementById("closeMenuBtn");
    const menuIndicator = document.getElementById("menuIndicator");

    const togglePlayBtn = document.getElementById("togglePlayBtn");
    const playIcon = document.getElementById("playIcon");
    const playText = document.getElementById("playText");

    const resetBtn = document.getElementById("resetBtn");
    const themeBtn = document.getElementById("themeBtn");
    const themeText = document.getElementById("themeText");

    const speedBtn = document.getElementById("speedBtn");
    const speedText = document.getElementById("speedText");

    const fullscreenBtn = document.getElementById("fullscreenBtn");
    const soundBtn = document.getElementById("soundBtn");
    const soundIcon = document.getElementById("soundIcon");
    const soundText = document.getElementById("soundText");

    // Estado de la simulación
    let progress = 0;
    let isPaused = false;
    let isWin11 = false;
    let timerId = null;
    let soundEnabled = false;
    let audioCtx = null;

    // --- LocalStorage: Cargar preferencias guardadas ---
    function loadPreferences() {
        try {
            const saved = localStorage.getItem("winUpdateSimPrefs");
            if (saved) {
                const prefs = JSON.parse(saved);
                if (typeof prefs.isWin11 === "boolean") isWin11 = prefs.isWin11;
                if (typeof prefs.currentSpeedIndex === "number" && prefs.currentSpeedIndex >= 0 && prefs.currentSpeedIndex < speeds.length) {
                    currentSpeedIndex = prefs.currentSpeedIndex;
                }
                if (typeof prefs.soundEnabled === "boolean") soundEnabled = prefs.soundEnabled;
            }
        } catch (e) {
            console.warn("No se pudieron cargar preferencias:", e);
        }
    }

    function savePreferences() {
        try {
            localStorage.setItem("winUpdateSimPrefs", JSON.stringify({
                isWin11,
                currentSpeedIndex,
                soundEnabled
            }));
        } catch (e) {
            console.warn("No se pudieron guardar preferencias:", e);
        }
    }

    // Aplicar preferencias cargadas al DOM
    function applyLoadedPreferences() {
        if (isWin11) {
            body.classList.remove("theme-win10");
            body.classList.add("theme-win11");
            themeText.textContent = "Cambiar a Win 10 (Azul)";
        } else {
            body.classList.remove("theme-win11");
            body.classList.add("theme-win10");
            themeText.textContent = "Cambiar a Win 11 (Negro)";
        }
        speedText.textContent = `Velocidad: ${speeds[currentSpeedIndex].name}`;
        updateSoundButton();
    }

    // Cargar y aplicar preferencias al inicio
    loadPreferences();
    applyLoadedPreferences();

    // Niveles de velocidad (incluye Súper Lenta y Lenta)
    const speeds = [
        { name: "Súper Lenta", minDelay: 3500, maxDelay: 8000, stepChance: 0.65 },
        { name: "Lenta",       minDelay: 1500, maxDelay: 3500, stepChance: 0.80 },
        { name: "Normal",      minDelay: 600,  maxDelay: 1600, stepChance: 0.90 },
        { name: "Rápida",      minDelay: 180,  maxDelay: 450,  stepChance: 1.00 }
    ];
    let currentSpeedIndex = 2; // Inicia en "Normal"

    // Actualiza mensajes según el porcentaje
    function updateStatusMessages(pct) {
        if (pct < 30) {
            statusMessageEl.textContent = "Trabajando en las actualizaciones";
            subMessageEl.textContent = "Mantén el equipo enchufado.";
        } else if (pct < 75) {
            statusMessageEl.textContent = "Trabajando en las actualizaciones";
            subMessageEl.textContent = "Mantén el equipo enchufado.";
        } else if (pct < 100) {
            statusMessageEl.textContent = "Configurando actualizaciones";
            subMessageEl.textContent = "No apagues el equipo. Esto tardará un momento.";
        } else {
            statusMessageEl.textContent = "Completando las actualizaciones";
            subMessageEl.textContent = "Reiniciando...";
        }
    }

    // Renderiza progreso en pantalla
    function renderProgress() {
        const displayPct = Math.min(100, Math.floor(progress));
        percentageEl.textContent = displayPct;
        progressBarEl.style.width = `${displayPct}%`;
        updateStatusMessages(displayPct);
    }

    // Bucle principal de avance
    function scheduleNextTick() {
        clearTimeout(timerId);
        if (isPaused || progress >= 100) return;

        const currentSpeed = speeds[currentSpeedIndex];
        let delay = Math.floor(
            Math.random() * (currentSpeed.maxDelay - currentSpeed.minDelay + 1) + currentSpeed.minDelay
        );

        // Simula pausas típicas de Windows en puntos clave (ej. 27%, 44%, 88%, 99%)
        if ([27, 44, 68, 88, 99].includes(progress) && currentSpeed.name !== "Rápida") {
            delay *= 2.2;
        }

        timerId = setTimeout(() => {
            if (!isPaused && progress < 100) {
                if (Math.random() <= currentSpeed.stepChance) {
                    progress += 1;
                    renderProgress();
                    playTickSound(); // Sonido de tick al avanzar
                }

                if (progress >= 100) {
                    playCompleteSound(); // Sonido de completado
                    setTimeout(() => {
                        progress = 0;
                        renderProgress();
                        scheduleNextTick();
                    }, 3000);
                } else {
                    scheduleNextTick();
                }
            }
        }, delay);
    }

    // --- Funciones de Control ---

    function toggleMenu(forceState = null) {
        const shouldShow = forceState !== null ? forceState : secretMenu.classList.contains("hidden");
        if (shouldShow) {
            secretMenu.classList.remove("hidden");
            body.classList.add("menu-open");
        } else {
            secretMenu.classList.add("hidden");
            body.classList.remove("menu-open");
        }
    }

    function togglePlayPause() {
        isPaused = !isPaused;
        if (isPaused) {
            clearTimeout(timerId);
            playIcon.textContent = "▶";
            playText.textContent = "Reanudar progreso";
            menuIndicator.classList.add("paused");
        } else {
            playIcon.textContent = "⏸";
            playText.textContent = "Pausar progreso";
            menuIndicator.classList.remove("paused");
            scheduleNextTick();
        }
    }

    function resetProgress() {
        clearTimeout(timerId);
        progress = 0;
        renderProgress();
        if (!isPaused) {
            scheduleNextTick();
        }
    }

    function toggleTheme() {
        isWin11 = !isWin11;
        if (isWin11) {
            body.classList.remove("theme-win10");
            body.classList.add("theme-win11");
            themeText.textContent = "Cambiar a Win 10 (Azul)";
        } else {
            body.classList.remove("theme-win11");
            body.classList.add("theme-win10");
            themeText.textContent = "Cambiar a Win 11 (Negro)";
        }
        savePreferences();
    }

    function cycleSpeed() {
        currentSpeedIndex = (currentSpeedIndex + 1) % speeds.length;
        speedText.textContent = `Velocidad: ${speeds[currentSpeedIndex].name}`;
        savePreferences();
        if (!isPaused) {
            scheduleNextTick();
        }
    }

    function initAudio() {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (audioCtx.state === "suspended") {
            audioCtx.resume();
        }
    }

    function playTone(frequency, duration, type = "sine", volume = 0.08) {
        if (!soundEnabled || !audioCtx) return;
        initAudio();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        oscillator.type = type;
        oscillator.frequency.value = frequency;
        gainNode.gain.value = volume;
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + duration);
    }

    function playTickSound() {
        // Sonido sutil de 'tick' para cada incremento de progreso
        playTone(880, 0.06, "square", 0.04);
    }

    function playCompleteSound() {
        // Sonido de completado (tipo Windows)
        playTone(523.25, 0.15, "sine", 0.1);
        setTimeout(() => playTone(659.25, 0.15, "sine", 0.1), 150);
        setTimeout(() => playTone(783.99, 0.25, "sine", 0.1), 300);
    }

    function playBSODSound() {
        // Sonido grave de error
        playTone(110, 0.5, "sawtooth", 0.15);
    }

    function toggleSound() {
        soundEnabled = !soundEnabled;
        if (soundEnabled) {
            initAudio();
            playTone(440, 0.1, "sine", 0.1); // Confirmación al activar
        }
        savePreferences();
        updateSoundButton();
    }

    function updateSoundButton() {
        if (soundEnabled) {
            soundIcon.textContent = "🔊";
            soundText.textContent = "Desactivar sonidos";
        } else {
            soundIcon.textContent = "🔇";
            soundText.textContent = "Activar sonidos";
        }
    }

    function toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(() => {});
        } else {
            document.exitFullscreen().catch(() => {});
        }
    }

    function triggerBSOD() {
        // Pausar simulación actual
        clearTimeout(timerId);
        
        // Crear elemento de pantalla azul si no existe
        let bsodEl = document.getElementById("bsodScreen");
        if (!bsodEl) {
            bsodEl = document.createElement("div");
            bsodEl.id = "bsodScreen";
            bsodEl.className = "bsod-screen hidden";
            bsodEl.innerHTML = `
                <div class="bsod-content">
                    <div class="bsod-face">:(</div>
                    <h1 class="bsod-title">Tu dispositivo tuvo un problema y necesita reiniciarse.</h1>
                    <p class="bsod-subtitle">Solo estamos recopilando información sobre el error y, a continuación, se reiniciará por ti.</p>
                    <div class="bsod-progress-group">
                        <span id="bsodPercent">0</span>% completado
                    </div>
                    <div class="bsod-footer">
                        <div class="bsod-qr">
                            <div class="bsod-qr-box"></div>
                        </div>
                        <div class="bsod-info">
                            <p>Para obtener más información sobre este problema y posibles correcciones, visita https://www.windows.com/stopcode</p>
                            <p class="bsod-code">Código de detención: CRITICAL_PROCESS_DIED</p>
                        </div>
                    </div>
                </div>
            `;
            document.body.appendChild(bsodEl);
        }

        // Cerrar menú secreto si está abierto
        toggleMenu(false);
        bsodEl.classList.remove("hidden");
        playBSODSound(); // Sonido de error BSOD

        // Simular conteo de BSOD de 0% a 100% y recargar o reiniciar
        let bsodProgress = 0;
        const percentEl = document.getElementById("bsodPercent");
        
        const bsodInterval = setInterval(() => {
            bsodProgress += Math.floor(Math.random() * 15) + 5;
            if (bsodProgress >= 100) {
                bsodProgress = 100;
                clearInterval(bsodInterval);
                setTimeout(() => {
                    bsodEl.classList.add("hidden");
                    resetProgress();
                }, 2000);
            }
            if (percentEl) percentEl.textContent = bsodProgress;
        }, 400);
    }

    // --- Eventos de Clic ---
    closeMenuBtn.addEventListener("click", () => toggleMenu(false));
    togglePlayBtn.addEventListener("click", togglePlayPause);
    resetBtn.addEventListener("click", resetProgress);
    themeBtn.addEventListener("click", toggleTheme);
    speedBtn.addEventListener("click", cycleSpeed);
    const bsodBtn = document.getElementById("bsodBtn");
    if (bsodBtn) bsodBtn.addEventListener("click", triggerBSOD);
    if (soundBtn) soundBtn.addEventListener("click", toggleSound);
    fullscreenBtn.addEventListener("click", toggleFullscreen);

    // --- Atajos de Teclado ---
    // Usamos Alt+Shift+... para evitar conflictos con atajos reservados del navegador
    document.addEventListener("keydown", (e) => {
        const key = e.key.toLowerCase();

        // Alt + Shift + A -> Mostrar / Ocultar menú (no reservado por navegadores)
        if (e.altKey && e.shiftKey && key === "a") {
            e.preventDefault();
            toggleMenu();
            return;
        }

        // Escape -> Ocultar menú si está abierto
        if (e.key === "Escape" && !secretMenu.classList.contains("hidden")) {
            e.preventDefault();
            toggleMenu(false);
            return;
        }

        // Atajos con Alt + Shift (sin Ctrl) - no reservados por navegadores
        if (e.altKey && e.shiftKey && !e.ctrlKey) {
            if (key === "p") {        // Alt+Shift+P: Pausar/Reanudar
                e.preventDefault();
                togglePlayPause();
            } else if (key === "r") {  // Alt+Shift+R: Reiniciar
                e.preventDefault();
                resetProgress();
            } else if (key === "t") {  // Alt+Shift+T: Tema
                e.preventDefault();
                toggleTheme();
            } else if (key === "v") {  // Alt+Shift+V: Velocidad (V de Velocity)
                e.preventDefault();
                cycleSpeed();
            } else if (key === "b") {  // Alt+Shift+B: BSOD
                e.preventDefault();
                triggerBSOD();
            } else if (key === "m") {  // Alt+Shift+M: Sonidos (Mute)
                e.preventDefault();
                toggleSound();
            } else if (key === "f") {  // Alt+Shift+F: Fullscreen
                e.preventDefault();
                toggleFullscreen();
            }
        }

        // F11 -> Pantalla completa (nativo del navegador, funciona pero no prevenible siempre)
        if (e.key === "F11") {
            e.preventDefault();
            toggleFullscreen();
        }
    });

    // Inicializar estado visual del botón de pausa y arrancar
    playIcon.textContent = "⏸";
    playText.textContent = "Pausar progreso";
    renderProgress();
    scheduleNextTick();
});
