# ⚡ Inicio Rápido - Subir EcoTech Monitor a Internet

## 🎯 Objetivo
Tener tu aplicación funcionando en Internet en **menos de 15 minutos** con un dominio gratuito.

---

## 📋 Opción Más Rápida: Render.com

### 1️⃣ Preparar (2 minutos)
```bash
# Verifica que tienes Git instalado
git --version

# Si no lo tienes, instálalo:
# Windows: https://git-scm.com/download/win
# Mac: brew install git
# Linux: sudo apt-get install git
```

### 2️⃣ Crear cuenta en GitHub (3 minutos)
1. Ve a [https://github.com](https://github.com) → Sign up
2. Verifica tu email
3. Crea un repositorio nuevo llamado `ecotech-monitor` (público)

### 3️⃣ Subir código (3 minutos)
```bash
# En la carpeta de tu proyecto:
git init
git add .
git commit -m "Deploy EcoTech Monitor"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/ecotech-monitor.git
git push -u origin main
```

### 4️⃣ Crear cuenta en Render (2 minutos)
1. Ve a [https://render.com](https://render.com)
2. Haz clic en **"Get Started for Free"**
3. Regístrate con tu cuenta de GitHub (más rápido)

### 5️⃣ Desplegar (5 minutos)
1. En Render, clic en **"New +"** → **"Web Service"**
2. Conecta tu repositorio `ecotech-monitor`
3. Configuración:
   - **Name**: `ecotech-monitor` (o el nombre que quieras)
   - **Region**: Selecciona el más cercano
   - **Branch**: `main`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `gunicorn app:app`
4. En **Instance Type**, selecciona **"Free"**
5. Clic en **"Create Web Service"**
6. Espera 5-10 minutos mientras se construye

### ✅ ¡Listo!
Tu URL será algo como: `https://ecotech-monitor-xxxx.onrender.com`

---

## 🎨 Personalizar tu URL

Por defecto obtendrás: `https://tu-app.onrender.com`

Para cambiarlo:
1. En Render → Settings → Name
2. Cambia el nombre (ej: `mi-ecotech`)
3. Tu nueva URL: `https://mi-ecotech.onrender.com`

---

## 🔧 Verificar que funciona

1. Abre tu URL en el navegador
2. Deberías ver el mensaje de bienvenida
3. Haz clic en "Agregar Primer Dispositivo"
4. Registra un dispositivo de prueba
5. Ve al Dashboard y verifica las métricas

---

## ⚠️ Importante - Plan Gratuito

- ✅ Hosting completamente gratis
- ⚠️ La app se "duerme" después de 15 minutos sin uso
- ⏱️ Primera carga después de inactividad: 30-50 segundos
- 📊 Límite: 750 horas/mes (suficiente para proyectos personales)

---

## 🆘 ¿Problemas?

### No tengo Git instalado
- Windows: Descarga de [git-scm.com](https://git-scm.com)
- Sigue el instalador con opciones por defecto

### Error: "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/TU-USUARIO/ecotech-monitor.git
git push -u origin main
```

### Error: "Permission denied" en GitHub
Necesitas un token de acceso:
1. GitHub → Settings → Developer settings
2. Personal access tokens → Tokens (classic)
3. Generate new token → Marca "repo"
4. Copia el token y úsalo como contraseña

### La app no carga en Render
1. Ve a Render → Logs
2. Busca errores en rojo
3. Verifica que `requirements.txt` y `Procfile` existan
4. Si ves "Address already in use", es normal, Render lo maneja

---

## 📚 Más opciones de hosting

Si Render no te funciona o quieres alternativas:
- [DEPLOYMENT.md](DEPLOYMENT.md) - Guía completa con 4 opciones
- PythonAnywhere (más estable, sin "sleep")
- Railway (muy rápido)

---

## 🎉 Comparte tu proyecto

Una vez que funcione, puedes:
- Compartir el link con amigos/profesores
- Agregar la URL a tu CV
- Ponerla en tu perfil de GitHub

**Ejemplo de descripción para tu repositorio:**

```
🌱 EcoTech Monitor - Sistema web de monitoreo y ahorro de energía eléctrica

✨ Características:
- Dashboard interactivo con métricas en tiempo real
- Cálculo de consumo y costos con tarifa CFE
- Recomendaciones personalizadas de ahorro
- Reportes exportables a PDF
- Alineado con ODS 7

🔗 Demo en vivo: https://tu-url.onrender.com
```
