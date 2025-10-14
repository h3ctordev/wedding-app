# Invitaciones Digitales para Matrimonio 🤵👰

[![Calidad de Código](https://img.shields.io/badge/calidad-A+-success.svg)](https://github.com/h3ctordev/invitaciones-matrimonio)
[![Estado del Proyecto](https://img.shields.io/badge/estado-activo-success.svg)](https://github.com/h3ctordev/invitaciones-matrimonio)
[![Versión](https://img.shields.io/badge/versión-1.0.0-blue.svg)](https://github.com/h3ctordev/invitaciones-matrimonio/releases)
[![Licencia](https://img.shields.io/badge/licencia-MIT-green.svg)](LICENSE.md)
[![Netlify Status](https://api.netlify.com/api/v1/badges/95412b92-e7b4-4ccf-8697-c52dcfe01100/deploy-status)](https://app.netlify.com/sites/conytito/deploys)

> Plataforma web moderna para la gestión de invitaciones digitales de matrimonio, desarrollada con Vue 3, TypeScript y Tailwind CSS.


## 📑 Tabla de Contenidos

- [Invitaciones Digitales para Matrimonio 🤵👰](#invitaciones-digitales-para-matrimonio-)
  - [📑 Tabla de Contenidos](#-tabla-de-contenidos)
  - [📝 Descripción](#-descripción)
  - [✨ Características](#-características)
    - [Portal del Invitado](#portal-del-invitado)
    - [Panel Administrativo](#panel-administrativo)
  - [🏗️ Arquitectura](#️-arquitectura)
  - [📋 Requisitos](#-requisitos)
  - [⚙️ Instalación](#️-instalación)
  - [⚙️ Configuración](#️-configuración)
    - [Variables de Entorno](#variables-de-entorno)
  - [🎯 Uso](#-uso)
  - [📂 Estructura del Proyecto](#-estructura-del-proyecto)
  - [💡 Mejores Prácticas](#-mejores-prácticas)
  - [🤝 Contribución](#-contribución)
    - [Guía de Estilo](#guía-de-estilo)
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
- Actualización de datos del evento
- Actualización de datos de la pareja

## 🏗️ Arquitectura

La aplicación está desarrollada utilizando las siguientes tecnologías:
- **Frontend**: Vue 3, TypeScript, Tailwind CSS
- **Backend**: Node.js, NestJS, MongoDB
- **Autenticación**: JWT (JSON Web Tokens)
- **Despliegue**: Netlify

## 📋 Requisitos

- Node.js >= 14.x
- npm >= 6.x
- MongoDB

## ⚙️ Instalación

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
VITE_API_URL=http://your-api-url.com
VITE_API_TIMEOUT=30000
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
├── src
│   ├── assets
│   ├── components
│   ├── composables
│   ├── layouts
│   ├── pages
│   ├── router
│   ├── services
│   ├── stores
│   ├── styles
│   ├── utils
│   └── views
├── public
├── .env
├── .gitignore
├── index.html
├── package.json
└── README.md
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


## 📞 Contacto
 
Email - contacto@hectordev.cl
Proyecto: [https://github.com/h3ctordev/wedding-app](https://github.com/h3ctordev/wedding-app)

---

<p align="center">
  Hecho con ❤️ por <a href="https://github.com/h3ctordev">Hector Bustos</a>
</p>
