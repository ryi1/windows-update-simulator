# Windows Update Simulator 🪟

Un simulador realista de la pantalla de actualizaciones de Windows, construido con HTML, CSS y JavaScript vanilla. Perfecto para bromas, demostraciones, pruebas de UI o simplemente para disfrutar de la nostalgia de ver "Trabajando en las actualizaciones..." sin tener que esperar de verdad.

![Demo](https://img.shields.io/badge/demo-live-brightgreen) ![License](https://img.shields.io/badge/license-MIT-blue) ![Version](https://img.shields.io/badge/version-2.0.0-orange)

---

## 🎯 Características Principales

### 🔄 Simulación Realista de Actualizaciones
- **Barra de progreso** con comportamiento auténtico: avances aleatorios, pausas en porcentajes "problemáticos" (27%, 44%, 68%, 88%, 99%)
- **Mensajes dinámicos** que cambian según el progreso:
  - `0-29%`: "Trabajando en las actualizaciones" / "Mantén el equipo enchufado"
  - `30-74%`: "Trabajando en las actualizaciones" / "Mantén el equipo enchufado"
  - `75-99%`: "Configurando actualizaciones" / "No apagues el equipo. Esto tardará un momento."
  - `100%`: "Completando las actualizaciones" / "Reiniciando..."
- **Spinner de puntos giratorios** idéntico al de Windows 10/11
- **Reinicio automático** al completar el 100% (vuelve a 0% tras 3 segundos)

### 🎨 Dos Temas Visuales
| Tema | Descripción | Atajo |
|------|-------------|-------|
| **Windows 10** | Fondo azul clásico `#0078d7` | `Ctrl + D` |
| **Windows 11** | Fondo negro puro `#000000` | `Ctrl + D` |

### ⚡ Control de Velocidad (4 niveles)
| Nivel | Rango de delay | Probabilidad de avance | Ideal para |
|-------|----------------|------------------------|------------|
| **Súper Lenta** | 3.5s - 8s | 65% | Bromas prolongadas, grabaciones |
| **Lenta** | 1.5s - 3.5s | 80% | Demostraciones realistas |
| **Normal** | 0.6s - 1.6s | 90% | Uso general (default) |
| **Rápida** | 180ms - 450ms | 100% | Pruebas, desarrollo |

### 💀 Simulación de Pantalla Azul (BSOD) — *Nuevo en v2.0*
- Activación: Botón en menú secreto o `Ctrl + B`
- Pantalla azul auténtica con:
  - Cara triste `:(`
  - Mensaje oficial de Windows 10/11
  - Código de detención: `CRITICAL_PROCESS_DIED`
  - Código QR simulado
  - Progreso de "recopilación de información" (0% → 100%)
  - Sonido grave de error
  - Retorno automático al simulador tras completarse

### 🔊 Efectos de Sonido (Web Audio API) — *Nuevo en v2.0*
- **Sin archivos externos** — generados matemáticamente vía `AudioContext`
- **Tick sutil** (880 Hz, onda cuadrada) en cada avance de porcentaje
- **Melodía de completado** (Do-Mi-Sol, estilo sonido de Windows) al llegar al 100%
- **Sonido de error BSOD** (110 Hz, sawtooth) al activar pantalla azul
- Toggle: `Ctrl + M` o botón en menú

### 💾 Persistencia Automática (LocalStorage) — *Nuevo en v2.0*
Las preferencias se guardan y restauran automáticamente al recargar:
- Tema seleccionado (Win10/Win11)
- Velocidad de simulación
- Estado de sonidos (activado/desactivado)

### ⌨️ Atajos de Teclado Completos

> **Nota:** Se usan combinaciones **`Alt + Shift + ...`** para evitar conflictos con atajos reservados del navegador (`Ctrl+A` = Seleccionar todo, `Ctrl+S` = Guardar, `Ctrl+D` = Marcar página, `Ctrl+F` = Buscar, `Ctrl+B` = Marcadores, `Ctrl+Shift+A` = Complementos en Firefox).

| Atajo | Acción |
|-------|--------|
| `Alt + Shift + A` | Abrir/cerrar menú secreto |
| `Esc` | Cerrar menú secreto |
| `Alt + Shift + P` | Pausar/Reanudar progreso |
| `Alt + Shift + R` | Reiniciar desde 0% |
| `Alt + Shift + T` | Cambiar tema (Win10 ↔ Win11) |
| `Alt + Shift + V` | Ciclar velocidad (Velocity) |
| `Alt + Shift + B` | Simular BSOD (Pantalla Azul) |
| `Alt + Shift + M` | Activar/Desactivar sonidos (Mute) |
| `Alt + Shift + F` | Pantalla completa |
| `F11` | Pantalla completa (nativo del navegador) |

---

## 🚀 Uso Rápido

### Opción 1: Abrir directamente
```bash
# Clona el repo
git clone https://github.com/ryi1/windows-update-simulator.git
cd windows-update-simulator

# Abre index.html en tu navegador
# Windows:
start index.html
# macOS:
open index.html
# Linux:
xdg-open index.html
```

### Opción 2: Servidor local (recomendado para sonidos)
```bash
# Con Python 3
python3 -m http.server 8000

# Con Node.js (npx)
npx serve .

# Con PHP
php -S localhost:8000
```
Luego abre `http://localhost:8000` en tu navegador.

> **Nota:** Los sonidos requieren interacción del usuario (política de autoplay del navegador). Haz clic en cualquier parte de la página o abre el menú secreto para habilitar el `AudioContext`.

---

## 📁 Estructura del Proyecto

```
windows-update-simulator/
├── index.html      # Estructura HTML + menú secreto
├── styles.css      # Estilos (temas, animaciones, BSOD)
├── script.js       # Lógica principal (simulación, audio, storage)
└── README.md       # Esta documentación
```

---

## 🛠️ Detalles Técnicos

### Tecnologías
- **HTML5** semántico y accesible (`role="dialog"`, `aria-label`)
- **CSS3** con Custom Properties (variables), Flexbox, Grid, Keyframes
- **JavaScript ES6+** (módulos no necesarios, vanilla puro)
- **Web Audio API** para síntesis de sonido en tiempo real
- **LocalStorage API** para persistencia

### Navegadores Soportados
| Navegador | Versión mínima | Notas |
|-----------|----------------|-------|
| Chrome/Edge | 66+ | Soporte completo |
| Firefox | 60+ | Soporte completo |
| Safari | 14.1+ | Requiere interacción para AudioContext |
| Opera | 53+ | Soporte completo |

### Rendimiento
- **Tamaño total**: ~18 KB (HTML + CSS + JS, sin minificar)
- **Dependencias**: **Cero** — cero dependencias externas, cero build steps
- **Memoria**: Mínima — un `setTimeout` recursivo, un `AudioContext` opcional

---

## 🎮 Casos de Uso

1. **Bromas inofensivas** — Deja la pantalla en un equipo desatendido
2. **Demostraciones/UI Testing** — Simula estados de carga realistas
3. **Aprendizaje** — Código limpio y comentado para estudiar:
   - Máquinas de estado simples
   - Web Audio API synthesis
   - LocalStorage patterns
   - CSS animations + variables
   - Keyboard event handling
4. **Kioscos/Pantallas de info** — Modo fullscreen (`F11`) + tema Win11 = pantalla negra convincente

---

## 🔧 Personalización

### Cambiar mensajes de estado
Edita `updateStatusMessages()` en `script.js`:
```javascript
function updateStatusMessages(pct) {
    if (pct < 30) {
        statusMessageEl.textContent = "Tu mensaje personalizado";
        subMessageEl.textContent = "Tu submensaje";
    }
    // ...
}
```

### Añadir más velocidades
Modifica el array `speeds` en `script.js`:
```javascript
const speeds = [
    { name: "Extrema", minDelay: 10000, maxDelay: 20000, stepChance: 0.3 },
    // ... existentes
];
```

### Personalizar colores de tema
Edita variables CSS en `styles.css`:
```css
:root {
    --bg-win10: #0078d7;  // Azul Win10
    --bg-win11: #000000;  // Negro Win11
    --fill-bg: #ffffff;   // Color barra progreso
}
```

---

## 🌐 Demo en Vivo (GitHub Pages)

**👉 [https://ryi1.github.io/windows-update-simulator/](https://ryi1.github.io/windows-update-simulator/)**

La aplicación está desplegada automáticamente en GitHub Pages. Cada push a `main` actualiza el sitio.

---

## 📖 Guía Completa de Uso

### 1. Primera vez / Interacción inicial
Al abrir la página verás la pantalla de actualización de Windows. **Importante:** Los sonidos requieren una interacción del usuario primero (política de autoplay del navegador). Haz **clic en cualquier parte de la pantalla** o presiona `Alt + Shift + A` para abrir el menú — esto habilita el `AudioContext`.

### 2. Menú Secreto (Panel de Control)

**Abrir:** `Alt + Shift + A`  |  **Cerrar:** `Esc` o botón `✕`

El menú aparece deslizándose desde arriba con un indicador de estado (● verde = corriendo, ● ámbar = pausado).

#### Botones del menú (de arriba a abajo):

| Botón | Atajo | Descripción |
|-------|-------|-------------|
| **▶ Pausar / Reanudar progreso** | `Alt + Shift + P` | Alterna la simulación. Al pausar, el spinner se detiene y la barra se queda fija. |
| **↻ Reiniciar desde 0%** | `Alt + Shift + R` | Resetea la barra al 0%, mensajes iniciales y reinicia el bucle. |
| **🎨 Cambiar a Win 11 (Negro) / Win 10 (Azul)** | `Alt + Shift + T` | Alterna entre tema azul clásico (Win10) y negro puro (Win11). El indicador del botón (●) cambia de color. |
| **⚡ Velocidad: Normal** | `Alt + Shift + V` | Cicla: **Súper Lenta** → **Lenta** → **Normal** → **Rápida** → (vuelve a Súper Lenta). El nombre se actualiza en el botón. |
| **💀 Simular Pantalla Azul (BSOD)** | `Alt + Shift + B` | Lanza una BSOD realista con progreso 0→100%, código `CRITICAL_PROCESS_DIED`, QR simulado y sonido grave. Al terminar, vuelve solo al simulador. |
| **🔊 Activar / Desactivar sonidos** | `Alt + Shift + M` | Toggle global. Al activar, suena un tono de confirmación. Los sonidos incluyen: *tick* por cada %, melodía al 100%, error en BSOD. |
| **⛶ Pantalla completa** | `Alt + Shift + F` | Alterna modo fullscreen nativo del navegador. Ideal para bromas en kioscos. |

### 3. Atajos de Teclado — Referencia Rápida

| Combinación | Acción | Funciona con menú cerrado |
|-------------|--------|---------------------------|
| `Alt + Shift + A` | Abrir/cerrar menú secreto | ✅ Sí |
| `Esc` | Cerrar menú (si está abierto) | ✅ Sí |
| `Alt + Shift + P` | Pausar/Reanudar | ✅ Sí |
| `Alt + Shift + R` | Reiniciar al 0% | ✅ Sí |
| `Alt + Shift + T` | Cambiar tema | ✅ Sí |
| `Alt + Shift + V` | Cambiar velocidad | ✅ Sí |
| `Alt + Shift + B` | Lanzar BSOD | ✅ Sí |
| `Alt + Shift + M` | Toggle sonidos | ✅ Sí |
| `Alt + Shift + F` | Fullscreen | ✅ Sí |
| `F11` | Fullscreen (nativo) | ✅ Sí |

> **Nota:** Todos los atajos `Alt + Shift + letra` funcionan **sin necesidad de tener el menú abierto**. Están diseñados para control rápido "a ciegas" durante una broma o demo. **No usan `Ctrl`** para evitar conflictos con atajos reservados del navegador (Seleccionar todo, Guardar, Marcar, Buscar, Marcadores, Complementos).

### 4. Comportamiento de la Simulación

- **Progreso no lineal:** No avanza 1% cada X ms fijos. Usa `stepChance` (probabilidad) y `delay` aleatorio entre `minDelay` y `maxDelay` por nivel de velocidad.
- **Pausas "realistas":** En porcentajes **27%, 44%, 68%, 88%, 99%** el delay se multiplica ×2.2 (simula "atascos" típicos de Windows).
- **Mensajes contextuales:** Cambian automáticamente en 4 tramos (0-29, 30-74, 75-99, 100).
- **Auto-reinicio:** Al llegar a 100% → suena melodía → espera 3s → vuelve a 0% y continua.

### 5. Persistencia (LocalStorage)

Tus ajustes se guardan **automáticamente** al cambiar cualquier opción:
- `isWin11` (booleano)
- `currentSpeedIndex` (0-3)
- `soundEnabled` (booleano)

Al recargar la página (F5) o cerrar/abrir el navegador, **todo se restaura**.

---

## 🤝 Contribuir

1. Fork el repositorio
2. Crea una rama: `git checkout -b feature/nueva-funcionalidad`
3. Commit tus cambios: `git commit -m 'feat: añade nueva funcionalidad'`
4. Push: `git push origin feature/nueva-funcionalidad`
5. Abre un Pull Request

### Ideas para contribuir
- [ ] Más códigos de error BSOD (`MEMORY_MANAGEMENT`, `KERNEL_SECURITY_CHECK_FAILURE`, etc.)
- [ ] Sonido de ventilador/HDD ambiental opcional
- [ ] Simulación de "Configurando actualizaciones - 30% completado - No apague" con múltiples reinicios
- [ ] Tema Windows 95 / XP / 7 / 8
- [ ] Modo "Pantalla de bloqueo" previo a la actualización
- [ ] Internacionalización (i18n) para más idiomas

---

## 📄 Licencia

**MIT License** — Libre para uso personal, comercial, educativo y de bromas.

```
MIT License

Copyright (c) 2024 Reimon Diaz

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 👨‍💻 Autor

**Reimon Diaz**
- GitHub: [@ryi1](https://github.com/ryi1)
- Email: reimondiaz8@gmail.com

---

## ⭐ ¿Te gustó el proyecto?

¡Dale una estrella en GitHub! Ayuda a que más gente lo encuentre.

```bash
gh repo star ryi1/windows-update-simulator
```

---

> *"No apagues el equipo. Esto tardará un momento."* — Windows Update, probablemente