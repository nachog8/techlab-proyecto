# 🌟 Sistema de Gestión de Productos - TechLab

Un sistema completo de gestión de productos desarrollado como parte del desafío técnico de **Talento Tech**. Este proyecto utiliza la API FakeStore para realizar operaciones CRUD (Create, Read, Update, Delete) sobre productos, demostrando habilidades en desarrollo backend con Node.js y manejo de APIs REST.

## 👨‍💻 Sobre el Desarrollador

**Desarrollado por:** Ignacio Guridi  
**Proyecto:** Desafío Técnico - Talento Tech  
**Fecha:** 2024  
**Objetivo:** Demostrar competencias en desarrollo de aplicaciones de línea de comandos con Node.js

## 🚀 Características

- ✅ Consultar todos los productos
- ✅ Consultar un producto específico por ID
- ✅ Crear nuevos productos
- ✅ Eliminar productos existentes
- ✅ Interfaz de línea de comandos intuitiva
- ✅ Manejo de errores robusto
- ✅ Uso de ESModules (ES6+)

## 📋 Requisitos

- Node.js (versión 14 o superior)
- npm

## 🛠️ Instalación

1. Clona o descarga el proyecto
2. Navega al directorio del proyecto
3. Instala las dependencias (si las hay):
   ```bash
   npm install
   ```

## 🎯 Uso

### Comandos Disponibles

#### 1. Consultar Todos los Productos
```bash
npm run start GET products
```

#### 2. Consultar un Producto Específico
```bash
npm run start GET products/1
```

#### 3. Crear un Nuevo Producto
```bash
npm run start POST products "T-Shirt Rex" 300 "remeras"
```

#### 4. Eliminar un Producto
```bash
npm run start DELETE products/1
```

### Ejemplos de Uso

```bash
# Ver todos los productos
npm run start GET products

# Ver producto con ID 15
npm run start GET products/15

# Crear un nuevo producto
npm run start POST products "Camiseta Deportiva" 25.99 "ropa"

# Eliminar producto con ID 7
npm run start DELETE products/7
```

## 🏗️ Estructura del Proyecto

```
techlab-proyecto/
├── src/
│   └── ProductManager.js    # Clase principal para gestión de productos
├── index.js                 # Punto de entrada del programa
├── package.json            # Configuración del proyecto
└── README.md              # Documentación
```

## 🔧 Tecnologías Utilizadas

- **Node.js** - Runtime de JavaScript
- **ESModules** - Sistema de módulos moderno
- **Fetch API** - Para peticiones HTTP
- **FakeStore API** - API externa para datos de productos

## 📚 API Utilizada

Este proyecto utiliza la [FakeStore API](https://fakestoreapi.com/), que proporciona:
- Endpoint para obtener todos los productos
- Endpoint para obtener un producto específico
- Endpoint para crear nuevos productos
- Endpoint para eliminar productos

## 🎨 Características del Código

- **Manejo de Errores**: Implementación robusta de manejo de errores
- **Validación de Datos**: Validación de parámetros de entrada
- **Código Limpio**: Estructura modular y fácil de mantener
- **Documentación**: Comentarios detallados en el código
- **Interfaz Amigable**: Mensajes claros y emojis para mejor UX

## 🚀 Desarrollo

Para ejecutar el proyecto en modo desarrollo:

```bash
npm run start
```

Sin argumentos, el programa mostrará la ayuda con todos los comandos disponibles.

## 📝 Notas Técnicas

- Los productos creados se almacenan en la API FakeStore (API de prueba)
- Los IDs de productos son asignados automáticamente por la API
- El sistema maneja errores de red y respuestas HTTP incorrectas
- Compatible con Node.js moderno usando ESModules
- La API FakeStore es de solo lectura para consultas, los productos creados no persisten

## 🎯 Objetivos del Proyecto

Este proyecto fue desarrollado para cumplir con los requerimientos específicos del desafío técnico de Talento Tech, demostrando:

- ✅ Configuración profesional de proyectos Node.js
- ✅ Implementación de operaciones CRUD completas
- ✅ Manejo de argumentos de línea de comandos
- ✅ Interacción con APIs REST externas
- ✅ Manejo robusto de errores
- ✅ Código limpio y bien documentado
- ✅ Uso de tecnologías modernas (ESModules, Fetch API)

---

**Desarrollado por Ignacio Guridi para Talento Tech** 🌟  
*Desafío Técnico - Sistema de Gestión de Productos*

