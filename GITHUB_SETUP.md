# 📦 Subir EcoTech Monitor a GitHub

## Paso 1: Crear cuenta en GitHub
1. Ve a [https://github.com](https://github.com)
2. Regístrate gratis si no tienes cuenta

## Paso 2: Crear un nuevo repositorio
1. Haz clic en el botón **"+"** (arriba derecha) → **"New repository"**
2. Nombre: `ecotech-monitor`
3. Descripción: "Sistema de monitoreo y ahorro de energía eléctrica"
4. Selecciona **Public** (para usar hosting gratuito)
5. **NO** marques "Initialize with README"
6. Haz clic en **"Create repository"**

## Paso 3: Instalar Git (si no lo tienes)

### Windows:
Descarga de [https://git-scm.com/download/win](https://git-scm.com/download/win)

### Mac:
```bash
brew install git
```

### Linux:
```bash
sudo apt-get install git  # Ubuntu/Debian
sudo yum install git      # CentOS/Fedora
```

## Paso 4: Configurar Git (primera vez)
```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tuemail@ejemplo.com"
```

## Paso 5: Subir tu proyecto

Abre una terminal en la carpeta de tu proyecto y ejecuta:

```bash
# 1. Inicializar repositorio Git
git init

# 2. Agregar todos los archivos
git add .

# 3. Crear primer commit
git commit -m "Initial commit - EcoTech Monitor"

# 4. Renombrar rama a main
git branch -M main

# 5. Conectar con tu repositorio de GitHub
# Reemplaza TU-USUARIO con tu nombre de usuario de GitHub
git remote add origin https://github.com/TU-USUARIO/ecotech-monitor.git

# 6. Subir los archivos
git push -u origin main
```

### 🔑 Autenticación
Si te pide usuario/contraseña, necesitas un **Personal Access Token**:

1. Ve a GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Generate new token → Marca "repo"
3. Copia el token generado
4. Úsalo como contraseña cuando Git te lo pida

## Paso 6: Verificar
1. Recarga tu repositorio en GitHub
2. Deberías ver todos tus archivos subidos
3. ¡Listo para desplegar!

## 🚀 Siguiente: Desplegar en Render

Ve al archivo [DEPLOYMENT.md](DEPLOYMENT.md) y sigue las instrucciones de **Opción 1: Render.com**

---

## 📝 Comandos Git útiles para el futuro

```bash
# Ver estado de archivos
git status

# Agregar cambios nuevos
git add .

# Guardar cambios
git commit -m "Descripción de cambios"

# Subir cambios
git push

# Ver historial
git log --oneline
```

---

## ⚠️ Solución de Problemas

### Error: "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/TU-USUARIO/ecotech-monitor.git
```

### Error: "failed to push"
```bash
git pull origin main --rebase
git push origin main
```

### Error: "Permission denied"
Verifica tu token de acceso o configura SSH keys en GitHub.
