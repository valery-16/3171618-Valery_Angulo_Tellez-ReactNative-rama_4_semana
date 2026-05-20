# Natura Glamping — Proyecto Semana 04

Bootcamp React Native — Semana 04 (Estado Global con Zustand)

## Objetivo

Construir una aplicación móvil con navegación Tab + Stack y manejo de estado global utilizando Zustand para guardar glampings favoritos de manera dinámica entre pantallas.

---

## Dominio

Glamping (campamento de lujo)

La aplicación permite explorar diferentes glampings en Colombia y guardar los favoritos en una pestaña independiente.

Cada glamping incluye:

- Nombre del lugar
- Ubicación
- Precio por noche
- Capacidad de personas
- Categoría del glamping
- Descripción detallada
- Emoji representativo

---

## Funcionalidades

- Navegación Tab + Stack con React Navigation
- Pantalla principal con lista de glampings
- Pantalla de detalle para cada glamping
- Guardar y quitar glampings favoritos
- Estado global compartido con Zustand
- Badge dinámico en la pestaña de guardados
- Lista de favoritos sincronizada en tiempo real
- Botón para limpiar todos los guardados
- Tarjetas reutilizables usando `Pressable`
- Diseño moderno y responsive
- Tipado estricto con TypeScript

---

## Estado Global con Zustand

Se implementó un store global utilizando Zustand para:

- Agregar glampings guardados
- Eliminar glampings guardados
- Verificar si un glamping ya está guardado
- Limpiar toda la lista de favoritos
- Compartir el estado entre pestañas sin prop drilling

---

## Navegación

### Tab Navigator

- Inicio
- Guardados

### Stack Navigator

Dentro de la pestaña Inicio:

- Lista de Glampings
- Detalle del Glamping

---

## Tecnologías utilizadas

- React Native
- Expo
- TypeScript
- Zustand
- React Navigation
- Bottom Tabs
- Native Stack Navigation
- FlatList
- Pressable
- Hooks personalizados
- Flexbox

---

## Cómo ejecutar el proyecto

```bash
pnpm install
pnpm start
```

### Opciones de ejecución

- Presionar `a` para abrir en Android
- Presionar `w` para abrir en navegador
- Escanear el código QR con Expo Go

---

## Requisitos cumplidos

- Tab Navigator funcional
- Stack Navigator anidado
- Navegación tipada con TypeScript
- Zustand implementado correctamente
- Store global sin uso de `any`
- Badge dinámico en tiempo real
- Lista de favoritos sincronizada
- Botón Guardar / Quitar
- Pantalla de detalle funcional
- Selectores específicos en Zustand
- Diseño responsive usando Flexbox
- Componentes reutilizables
- TypeScript sin errores

---


## Autor

Valery Angulo Tellez

### Ficha

3171618