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
| Atajo | Acción |
|-------|--------|
| `Ctrl + Shift + A` | Abrir/cerrar menú secreto |
| `Esc` | Cerrar menú secreto |
| `Ctrl + A` | Pausar/Reanudar progreso |
| `Ctrl + S` | Reiniciar desde 0% |
| `Ctrl + D` | Cambiar tema (Win10 ↔ Win11) |
| `Ctrl + F` | Ciclar velocidad |
| `Ctrl + B` | Simular BSOD (Pantalla Azul) |
| `Ctrl + M` | Activar/Desactivar sonidos |
| `F11` | Pantalla completa |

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

## 📸 Capturas de Pantalla

### Tema Windows 10 (Azul)
![Win10](docs/screenshots/win10.png)

### Tema Windows 11 (Negro)
![Win11](docs/screenshots/win11.png)

### Menú Secreto
![Menu](docs/screenshots/menu.png)

### Pantalla Azul (BSOD)
![BSOD](docs/screenshots/bsod.png)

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