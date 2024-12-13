# Invitaciones Digitales para Matrimonio 🤵👰

[![Calidad de Código](https://img.shields.io/badge/calidad-A+-success.svg)](https://github.com/tu-usuario/invitaciones-matrimonio)
[![Estado del Proyecto](https://img.shields.io/badge/estado-activo-success.svg)](https://github.com/tu-usuario/invitaciones-matrimonio)
[![Versión](https://img.shields.io/badge/versión-1.0.0-blue.svg)](https://github.com/tu-usuario/invitaciones-matrimonio/releases)
[![Licencia](https://img.shields.io/badge/licencia-MIT-green.svg)](LICENSE.md)

> Plataforma web moderna para la gestión de invitaciones digitales de matrimonio, desarrollada con Vue 3, TypeScript y Tailwind CSS.

## 📑 Tabla de Contenidos

- [Invitaciones Digitales para Matrimonio 🤵👰](#invitaciones-digitales-para-matrimonio-)
  - [📑 Tabla de Contenidos](#-tabla-de-contenidos)
  - [📝 Descripción](#-descripción)
  - [✨ Características](#-características)
    - [Portal del Invitado](#portal-del-invitado)
    - [Panel Administrativo](#panel-administrativo)
  - [🏗 Arquitectura](#-arquitectura)
  - [📋 Requisitos](#-requisitos)
  - [🚀 Instalación](#-instalación)
  - [⚙️ Configuración](#️-configuración)
    - [Variables de Entorno](#variables-de-entorno)
    - [Personalización](#personalización)
  - [🎯 Uso](#-uso)
  - [📂 Estructura del Proyecto](#-estructura-del-proyecto)
  - [💡 Mejores Prácticas](#-mejores-prácticas)
  - [🤝 Contribución](#-contribución)
    - [Guía de Estilo](#guía-de-estilo)
  - [📄 Licencia](#-licencia)
  - [📞 Contacto](#-contacto)

## 📝 Descripción

Sistema integral para la gestión de invitaciones digitales de matrimonio que permite a los novios:
- Compartir información detallada del evento
- Gestionar lista de invitados
- Realizar seguimiento de confirmaciones
- Ofrecer una experiencia personalizada a cada invitado

## ✨ Características

### Portal del Invitado
- Sistema de acceso mediante código único
- Visualización de detalles del evento
- Integración con calendarios digitales
- Mapas interactivos con ubicaciones
- Información de código de vestimenta
- Detalles de hospedaje
- Sistema de mesa de regalos
- Confirmación de asistencia (RSVP)

### Panel Administrativo
- Dashboard con métricas en tiempo real
- Gestión completa de invitados
- Generación de códigos de invitación
- Seguimiento de confirmaciones
- Gestión de restricciones alimentarias

## 🏗 Arquitectura

```mermaid
graph TD
    A[Frontend Vue 3] --> B[Vue Router]
    A --> C[Pinia Store]
    C --> D[Auth Store]
    C --> E[Guest Store]
    C --> F[Map Store]
    A --> G[API Integration]
    G --> H[Google Maps]
    G --> I[Calendar Services]
```

## 📋 Requisitos

- Node.js >= 18.x
- npm >= 9.x
- Cuenta en Google Cloud Platform
- Navegador moderno con soporte para ES6+

## 🚀 Instalación

```bash
# Clonar repositorio
git clone https://github.com/tu-usuario/invitaciones-matrimonio.git

# Instalar dependencias
cd invitaciones-matrimonio
npm install

# Configurar variables de entorno
cp .env.example .env

# Iniciar servidor de desarrollo
npm run dev
```

## ⚙️ Configuración

### Variables de Entorno
```env
VITE_GOOGLE_MAPS_API_KEY=tu_api_key
```

### Personalización
Modificar `src/mockups/wedding-data.json`:
```json
{
  "couple": {
    "names": "Nombres",
    "welcomeMessage": "Mensaje"
  }
}
```

## 🎯 Uso

1. **Acceso Administrativo**
   ```bash
   # Credenciales por defecto
   Usuario: admin
   Contraseña: admin123
   ```

2. **Gestión de Invitados**
   - Crear nuevos invitados
   - Generar códigos únicos
   - Seguimiento de confirmaciones

3. **Portal del Invitado**
   - Acceder con código único
   - Confirmar asistencia
   - Ver detalles del evento

## 📂 Estructura del Proyecto

```
src/
├── components/     # Componentes reutilizables
├── stores/        # Estado global con Pinia
├── views/         # Páginas de la aplicación
├── utils/         # Funciones utilitarias
├── types/         # Definiciones TypeScript
└── mockups/       # Datos de ejemplo
```

## 💡 Mejores Prácticas

- **Componentes**
  - Pequeños y enfocados
  - Reutilizables
  - Bien documentados

- **TypeScript**
  - Tipos estrictos
  - Interfaces claras
  - Enums para valores constantes

- **Estado**
  - Gestión centralizada con Pinia
  - Acciones y mutaciones documentadas
  - Persistencia cuando sea necesario

- **Pruebas**
  - Unitarias para lógica crítica
  - E2E para flujos principales
  - Cobertura > 80%

## 🤝 Contribución

1. Fork del repositorio
2. Crear rama de feature (`git checkout -b feature/NuevaCaracteristica`)
3. Commit cambios (`git commit -m 'Agrega: Nueva Caracteristica'`)
4. Push a la rama (`git push origin feature/NuevaCaracteristica`)
5. Crear Pull Request

### Guía de Estilo

- Seguir [Vue Style Guide](https://vuejs.org/style-guide/)
- Usar Prettier para formateo
- ESLint para linting
- Commits semánticos

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver [LICENSE.md](LICENSE.md)

## 📞 Contacto
 
Email - h3ctordev@gmail.com  
Proyecto: [https://github.com/h3ctordev/wedding-app](https://github.com/h3ctordev/wedding-app)

---

<p align="center">
  Hecho con ❤️ por <a href="https://github.com/h3ctordev">Hector Bustos</a>
</p>