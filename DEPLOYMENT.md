# 🚀 Guía de Despliegue - EcoTech Monitor

## Opción 1: Render.com (RECOMENDADO - Más fácil)

### Paso 1: Crear cuenta en Render
1. Ve a [https://render.com](https://render.com)
2. Regístrate gratis con tu email o GitHub

### Paso 2: Subir código a GitHub
1. Crea una cuenta en [GitHub](https://github.com) si no tienes
2. Crea un nuevo repositorio llamado `ecotech-monitor`
3. En tu terminal, ejecuta:

```bash
git init
git add .
git commit -m "Initial commit - EcoTech Monitor"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/ecotech-monitor.git
git push -u origin main
```

### Paso 3: Desplegar en Render
1. En Render, haz clic en **"New +"** → **"Web Service"**
2. Conecta tu repositorio de GitHub
3. Configura:
   - **Name**: `ecotech-monitor`
   - **Environment**: `Python 3`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `gunicorn app:app`
   - **Plan**: Selecciona **Free**
4. Haz clic en **"Create Web Service"**
5. Espera 5-10 minutos mientras se despliega
6. ¡Listo! Tu URL será algo como: `https://ecotech-monitor.onrender.com`

**⚠️ Nota**: En el plan gratuito, la app se "duerme" después de 15 minutos sin uso. La primera carga después de inactividad tomará 30-50 segundos.

---

## Opción 2: PythonAnywhere

### Paso 1: Crear cuenta
1. Ve a [https://www.pythonanywhere.com](https://www.pythonanywhere.com)
2. Regístrate para una cuenta **Beginner (Free)**

### Paso 2: Subir archivos
1. En el dashboard, ve a **"Files"**
2. Crea una carpeta llamada `ecotech-monitor`
3. Sube todos los archivos del proyecto (app.py, database.py, requirements.txt, carpetas static y templates)

### Paso 3: Instalar dependencias
1. Ve a **"Consoles"** → **"Bash"**
2. Ejecuta:

```bash
cd ecotech-monitor
pip3 install --user -r requirements.txt
python3 database.py  # Inicializar la base de datos
```

### Paso 4: Configurar Web App
1. Ve a **"Web"** → **"Add a new web app"**
2. Selecciona **Flask** y Python 3.10
3. En **"Code"**, configura:
   - **Source code**: `/home/TU-USUARIO/ecotech-monitor`
   - **Working directory**: `/home/TU-USUARIO/ecotech-monitor`
4. En **"WSGI configuration file"**, edita y reemplaza con:

```python
import sys
path = '/home/TU-USUARIO/ecotech-monitor'
if path not in sys.path:
    sys.path.append(path)

from app import app as application
from database import init_db

# Inicializar base de datos
init_db()
```

5. Configura **Static files**:
   - URL: `/static/`
   - Directory: `/home/TU-USUARIO/ecotech-monitor/static/`
6. Haz clic en **"Reload"** (botón verde)
7. ¡Listo! Tu URL será: `https://TU-USUARIO.pythonanywhere.com`

---

## Opción 3: Railway.app

### Paso 1: Crear cuenta
1. Ve a [https://railway.app](https://railway.app)
2. Regístrate con GitHub

### Paso 2: Subir a GitHub
(Mismo proceso que Render - ver arriba)

### Paso 3: Desplegar
1. En Railway, haz clic en **"New Project"**
2. Selecciona **"Deploy from GitHub repo"**
3. Elige tu repositorio `ecotech-monitor`
4. Railway detectará automáticamente que es Flask
5. ¡Listo! Tu URL será algo como: `https://ecotech-monitor.up.railway.app`

**Plan gratuito**: $5 de crédito mensual (suficiente para uso moderado)

---

## Opción 4: Vercel (Requiere adaptación serverless)

**Nota**: Vercel es más para sitios estáticos. Flask requiere configuración adicional.

---

## 🎯 Resumen de Opciones Gratuitas

| Plataforma | Facilidad | Límites Gratuitos | URL |
|------------|-----------|-------------------|-----|
| **Render** ⭐ | ⭐⭐⭐⭐⭐ | App se duerme tras 15 min | `nombre.onrender.com` |
| **PythonAnywhere** | ⭐⭐⭐⭐ | 1 app web, 512MB | `usuario.pythonanywhere.com` |
| **Railway** | ⭐⭐⭐⭐⭐ | $5 crédito/mes | `nombre.up.railway.app` |

---

## 🔧 Troubleshooting

### Error: "ModuleNotFoundError"
- Asegúrate de que `requirements.txt` esté en el directorio raíz
- Verifica que se instalaron las dependencias

### Error: "Database locked"
- En producción, asegúrate de que solo una instancia acceda a la BD
- Considera migrar a PostgreSQL para producción real

### La app no carga
- Revisa los logs en el dashboard de tu hosting
- Verifica que el puerto esté configurado correctamente

---

## 📝 Dominio Personalizado

Si quieres un dominio personalizado gratis:

1. **Obtén un dominio gratis**:
   - [Freenom](https://www.freenom.com) - Dominios .tk, .ml, .ga
   - [InfinityFree](https://www.infinityfree.net) - Subdominio gratis

2. **Configura DNS**:
   - En Render/Railway: Ve a Settings → Custom Domain
   - Agrega tu dominio y sigue las instrucciones DNS

---

## ✅ Checklist Pre-Despliegue

- [ ] Archivos subidos a GitHub
- [ ] `requirements.txt` actualizado
- [ ] `Procfile` creado
- [ ] Variables de entorno configuradas (si aplica)
- [ ] Base de datos inicializada
- [ ] Probado localmente antes de desplegar

---

## 🆘 Ayuda

Si tienes problemas, revisa:
- Documentación oficial de [Render](https://render.com/docs)
- Foros de [PythonAnywhere](https://www.pythonanywhere.com/forums/)
- Discord/Documentación de [Railway](https://docs.railway.app)
