# 📋 Todo Task - Sistema de Gestión de Tareas

Aplicación web moderna para la gestión de tareas con autenticación de usuarios, construida con React, TypeScript y DevExtreme.

## 🚀 Estado del Proyecto

### ✅ Funcionalidades Implementadas

#### 🔐 Sistema de Autenticación
- **Registro de usuarios** con validación completa
  - Validación de campos requeridos
  - Validación de formato de email
  - Toggle para mostrar/ocultar contraseña
  - Notificaciones de éxito/error
  - Activación de cuenta vía email
  
- **Inicio de sesión** (UI completa)
  - Validación de formularios
  - Recordar sesión
  - Recuperación de contraseña
  - Manejo de tokens JWT

- **Recuperación de contraseña** (UI completa)

#### 🏗️ Arquitectura y Configuración
- **Configuración de Axios** con interceptores
  - Manejo automático de tokens JWT
  - Interceptores de request/response
  - Manejo centralizado de errores (401, 403, 404, 500)
  - Timeout configurado (10s)

- **Custom Hooks**
  - `useAuth`: Hook para servicios de autenticación
    - `registerService`: Registro de usuarios
    - `loginService`: Inicio de sesión
    - `getUserProfile`: Obtener perfil de usuario

- **Estructura de carpetas organizada**
  ```
  src/
  ├── components/
  │   └── auth/
  │       ├── SignIn.tsx
  │       ├── Register.tsx
  │       ├── Recover.tsx
  │       └── css/
  ├── config/
  │   └── axios.config.ts
  ├── hooks/
  │   └── auth.ts
  ├── page/
  │   └── LoginPage.tsx
  └── assets/
  ```

### 🎨 Características Técnicas

- ⚡ **Vite** como build tool
- ⚛️ **React 19** con TypeScript
- 📦 **DevExtreme** para componentes UI
- 🔒 **Axios** para peticiones HTTP
- ✨ **ESLint** para calidad de código
- 🎯 **TypeScript** con tipado estricto
- 📱 **Diseño responsive**

### 🔜 Próximas Funcionalidades

- [ ] Implementar lógica de inicio de sesión
- [ ] Dashboard principal
- [ ] CRUD de tareas
- [ ] Filtros y búsqueda de tareas
- [ ] Categorías y etiquetas
- [ ] Notificaciones en tiempo real
- [ ] Perfil de usuario

---

## 📦 Instalación

### Prerrequisitos

- **Node.js** >= 18.x
- **pnpm** (recomendado) o npm

### Pasos para clonar e instalar

1. **Clonar el repositorio**
   ```bash
   git clone <URL_DEL_REPOSITORIO>
   cd 01-practica
   ```

2. **Instalar dependencias**
   ```bash
   # Con pnpm (recomendado)
   pnpm install

   # O con npm
   npm install
   ```

3. **Configurar variables de entorno**
   
   Crea un archivo `.env` en la raíz del proyecto:
   ```env
   VITE_URL_BASE=http://localhost:3000/api
   ```
   
   > **Nota:** Ajusta `VITE_URL_BASE` según la URL de tu backend

4. **Iniciar el servidor de desarrollo**
   ```bash
   # Con pnpm
   pnpm dev

   # O con npm
   npm run dev
   ```

5. **Abrir en el navegador**
   ```
   http://localhost:5173
   ```

---

## 🛠️ Scripts Disponibles

```bash
# Desarrollo
pnpm dev          # Inicia el servidor de desarrollo

# Producción
pnpm build        # Compila el proyecto para producción
pnpm preview      # Previsualiza el build de producción

# Calidad de código
pnpm lint         # Ejecuta ESLint
```

---

## 📚 Tecnologías Utilizadas

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| React | 19.2.0 | Framework UI |
| TypeScript | 5.9.3 | Tipado estático |
| Vite | 7.2.4 | Build tool |
| DevExtreme | 24.1.15 | Componentes UI |
| Axios | 1.13.2 | Cliente HTTP |
| ESLint | 9.39.1 | Linter |

---

## 🏛️ Arquitectura del Proyecto

### Patrones y Convenciones

- **Componentes funcionales** con hooks
- **TypeScript estricto** sin uso de `any`
- **Separación de responsabilidades**
  - Componentes UI en `components/`
  - Lógica de negocio en `hooks/`
  - Configuraciones en `config/`
  - Páginas completas en `page/`
- **Validación de formularios** con DevExtreme Validator
- **Manejo centralizado de errores** con interceptores de Axios
- **Notificaciones** con DevExtreme notify

### Convenciones de Nomenclatura

- Archivos de configuración: `*.config.ts`
- Servicios API: `*.service.ts`
- Tipos: `*.types.ts`
- Hooks personalizados: `use*.ts`
- Componentes: PascalCase (`SignIn.tsx`)

---

## 🔐 Configuración del Backend

El proyecto espera un backend con los siguientes endpoints:

### Autenticación

```typescript
POST /auth/register
Body: { name: string, email: string, password: string }
Response: { message: string, userId: string }

POST /auth/login
Body: { email: string, password: string }
Response: { token: string, user: object }

GET /user/profile
Headers: { Authorization: "Bearer <token>" }
Response: { user: object }
```

---

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add: AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📝 Notas de Desarrollo

### Validaciones Implementadas
- ✅ Campos requeridos en todos los formularios
- ✅ Validación de formato de email
- ✅ Feedback visual con notificaciones
- ✅ Estados de carga (loading states)
- ✅ Manejo de errores con try-catch

### Mejoras de UX
- ✅ Toggle de visibilidad de contraseña
- ✅ Submit con tecla Enter
- ✅ Formularios HTML semánticos
- ✅ Mensajes personalizados del backend
- ✅ Redirección automática post-registro

---

## 📄 Licencia

© 2025 Todo Task. Todos los derechos reservados | Sinfoec.

---

## 👨‍💻 Autor

**Sergio Olivo**

---

## 📞 Soporte

Para reportar bugs o solicitar features, por favor abre un issue en el repositorio.
