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

    // Estado de la simulación
    let progress = 0;
    let isPaused = false;
    let isWin11 = false;
    let timerId = null;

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
                }

                if (progress >= 100) {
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
    }

    function cycleSpeed() {
        currentSpeedIndex = (currentSpeedIndex + 1) % speeds.length;
        speedText.textContent = `Velocidad: ${speeds[currentSpeedIndex].name}`;
        if (!isPaused) {
            scheduleNextTick();
        }
    }

    function toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(() => {});
        } else {
            document.exitFullscreen().catch(() => {});
        }
    }

    // --- Eventos de Clic ---
    closeMenuBtn.addEventListener("click", () => toggleMenu(false));
    togglePlayBtn.addEventListener("click", togglePlayPause);
    resetBtn.addEventListener("click", resetProgress);
    themeBtn.addEventListener("click", toggleTheme);
    speedBtn.addEventListener("click", cycleSpeed);
    fullscreenBtn.addEventListener("click", toggleFullscreen);

    // --- Atajos de Teclado ---
    document.addEventListener("keydown", (e) => {
        const key = e.key.toLowerCase();

        // Ctrl + Shift + A -> Mostrar / Ocultar menú
        if (e.ctrlKey && e.shiftKey && key === "a") {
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

        // Atajos directos con Ctrl (sin Shift ni Alt)
        if (e.ctrlKey && !e.shiftKey && !e.altKey) {
            if (key === "a") {
                e.preventDefault(); // Evita seleccionar todo el texto
                togglePlayPause();
            } else if (key === "s") {
                e.preventDefault(); // Evita abrir diálogo de guardar página
                resetProgress();
            } else if (key === "d") {
                e.preventDefault(); // Evita agregar a marcadores
                toggleTheme();
            } else if (key === "f") {
                e.preventDefault(); // Evita abrir buscador del navegador
                cycleSpeed();
            }
        }

        // F11 -> Pantalla completa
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
