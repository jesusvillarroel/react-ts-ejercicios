# ⚛️ Colección de 9 Ejercicios Prácticos en React + TypeScript

Evolución de mi colección de ejercicios de JavaScript puro hacia una arquitectura moderna de **Single Page Application (SPA)** construida con **React**, **TypeScript en modo estricto**, **Tailwind CSS v4** y despliegue continuo automatizado.

🌐 **[Ver Demo en Vivo (GitHub Pages)](https://jesusvillarroel.github.io/react-ts-ejercicios/)**  
🔗 **[Ver Versión Original en JavaScript Puro (Vanilla JS + DOM)]( https://jesusvillarroel.github.io/mi-repositorio-js/)**

---

## 🛠 Stack Tecnológico y Arquitectura

* **React + TypeScript (`strict: true`):** Componentes funcionales tipados, interfaces explícitas, Uniones Discriminadas (*Discriminated Unions*) y actualización inmutable del estado.
* **Arquitectura por Capas:** Separación estricta entre interfaz (`src/components/`), enrutamiento y layout (`src/pages/`, `src/layout/`), contratos de datos (`src/types/`) y lógica de negocio / persistencia pura (`src/utils/`).
* **Tailwind CSS v4:** Diseño responsivo, estados interactivos (`disabled`, `focus-visible`) y componentes estilizados con enfoque *utility-first*.
* **React Router:** Navegación declarativa entre vistas y layout compartido (`MarcoEjercicio`).
* **Flujo Git & CI/CD:** Desarrollo basado en *feature branches* + Pull Requests y despliegue automático a **GitHub Pages** mediante **GitHub Actions** tras cada integración en `main`.

---

## 📋 Ejercicios Implementados

| # | Ejercicio | Conceptos Clave de React & TypeScript |
| :--- | :--- | :--- |
| **01** | **Cambiar Color de Fondo** | Estado local con `useState`, generación hexadecimal aleatoria y estilos dinámicos. |
| **02** | **Contador de Clics** | Manejo de estado numérico aislado y actualizaciones funcionales (`prev => prev + 1`). |
| **03** | **Lista Dinámica** | Formularios controlados, renderizado de listas con `key` única e inmutabilidad (`spread` / `filter`). |
| **04** | **Buscador en Tiempo Real** | **Estado derivado (*Derived State*)** sin duplicación de `useState` y filtrado insensible a mayúsculas. |
| **05** | **Calculadora Básica** | *Union Types* (`Operador`), cláusulas de guarda, validación de división por cero y etiqueta `<output>`. |
| **06** | **Temporizador** | Ciclo de vida con **`useEffect`**, función de limpieza (*cleanup* de `clearInterval`) y formateo `HH:MM:SS`. |
| **07** | **Generador de Contraseñas** | API criptográfica (`crypto.getRandomValues`), **Uniones Discriminadas** y portapapeles (`navigator.clipboard`). |
| **08** | **Contador de Palabras** | Lógica pura desacoplada en `utils/`, limpieza con expresiones regulares (`/\s+/`) y métricas en tiempo real. |
| **09** | **Lista de Tareas Persistente** | **Inicialización perezosa** de `useState`, sincronización con `localStorage` vía `useEffect` y CRUD inmutable. |

---

## 💻 Instalación y Uso Local

```bash
# 1. Clonar el repositorio
git clone https://github.com/jesusvillarroel/react-ts-ejercicios.git
# 2. Entrar al directorio del proyecto
cd react-ts-ejercicios

# 3. Instalar dependencias
npm install

# 4. Iniciar servidor de desarrollo
npm run dev

# 5. Compilar y verificar tipos para producción
npm run build
```
