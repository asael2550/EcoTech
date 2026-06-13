# EcoTech Monitor 🌱⚡

Sistema de monitoreo y ahorro de energía eléctrica con análisis de consumo, proyecciones de costo y recomendaciones personalizadas.

[![Python](https://img.shields.io/badge/Python-3.11-blue.svg)](https://www.python.org/)
[![Flask](https://img.shields.io/badge/Flask-3.0-green.svg)](https://flask.palletsprojects.com/)
[![License](https://img.shields.io/badge/License-Educational-orange.svg)](LICENSE)

## 🌐 [Ver Demo en Vivo](https://tu-app.onrender.com) | 📖 [Guía de Despliegue](QUICK_START.md)

---

## 🎯 Características

- **Dashboard Interactivo**: Visualización en tiempo real del consumo energético
- **Gestión de Dispositivos**: Registro y monitoreo de aparatos eléctricos
- **Análisis Predictivo**: Cálculo de consumo mensual y costos con tarifa CFE
- **Sistema de Alertas**: Notificaciones al superar el 80% del límite mensual
- **Reportes Personalizados**: Recomendaciones de ahorro y exportación a PDF
- **Impacto Ambiental**: Cálculo de CO₂ equivalente

## 📁 Estructura del Proyecto

```
ecotech-monitor/
├── app.py                  # Backend Flask
├── database.py             # Configuración SQLite
├── ecotech.db             # Base de datos (se crea automáticamente)
├── static/
│   ├── style.css          # Estilos CSS
│   └── script.js          # JavaScript frontend
└── templates/
    ├── index.html         # Dashboard
    ├── dispositivos.html  # Lista de dispositivos
    ├── agregar.html       # Formulario agregar dispositivo
    └── reporte.html       # Reporte de ahorro
```

## 🚀 Instalación

### Requisitos Previos

- Python 3.7+
- pip (gestor de paquetes de Python)

### Pasos de Instalación

1. **Instalar Flask**:
```bash
pip install flask
```

2. **Si ya ejecutaste la aplicación antes, elimina la base de datos antigua**:
```bash
# En Windows
del ecotech.db

# En Linux/Mac
rm ecotech.db
```

3. **Ejecutar la aplicación**:
```bash
python app.py
```

4. **Abrir en el navegador**:
```
http://localhost:5000
```

## 💡 Uso

### Dashboard
- Visualiza el consumo diario y mensual
- Gráfica de consumo semanal con Chart.js
- Barra de progreso del límite mensual (250 kWh)
- Sistema de alertas automáticas

### Gestión de Dispositivos
- Lista todos los dispositivos registrados
- Muestra consumo individual en kWh y costo
- Barras visuales proporcionales al consumo
- Eliminar dispositivos con un clic

### Agregar Dispositivo
- Formulario con validación en tiempo real
- Cálculo automático de consumo y costo estimado
- Categorías: Electrodoméstico, Climatización, Electrónica, etc.
- Fórmula: `(watts × horas_dia × dias_semana × 4) / 1000 = kWh mensual`

### Reporte de Ahorro
- Métricas de consumo actual y proyecciones
- Cálculo de CO₂ equivalente (kWh × 0.432 kg)
- Recomendaciones personalizadas basadas en consumo
- Exportación a PDF con jsPDF
- Badge ODS 7 - Energía Asequible y No Contaminante

## 📊 Fórmulas Utilizadas

- **Consumo Mensual**: `(Watts × Horas/día × Días/semana × 4 semanas) / 1000`
- **Costo Mensual**: `kWh × $3.689 MXN` (tarifa CFE)
- **CO₂ Equivalente**: `kWh × 0.432 kg`
- **Porcentaje del Límite**: `(Consumo / 250 kWh) × 100`

## 🎨 Tecnologías

**Backend**:
- Flask (Python)
- SQLite3
- API REST

**Frontend**:
- HTML5
- CSS3 (Grid, Flexbox)
- JavaScript puro (ES6+)
- Chart.js (gráficas)
- jsPDF (exportación PDF)

## 🌍 Objetivos de Desarrollo Sostenible

Esta aplicación contribuye al **ODS 7: Energía Asequible y No Contaminante** de las Naciones Unidas, promoviendo el uso eficiente de la energía eléctrica y la reducción de emisiones de CO₂.

## 🌐 Desplegar en Internet (Dominio Gratis)

### 🚀 Inicio Rápido (15 minutos)
Lee [QUICK_START.md](QUICK_START.md) para subir tu aplicación a Internet paso a paso.

**Resumen:**
1. Sube código a GitHub → [Guía](GITHUB_SETUP.md)
2. Despliega en Render.com → [Instrucciones completas](DEPLOYMENT.md)
3. ¡Obtén tu URL gratis! (ej: `https://tu-app.onrender.com`)

### 📚 Guías Disponibles
- **[QUICK_START.md](QUICK_START.md)** - Guía rápida de 15 minutos ⚡
- **[GITHUB_SETUP.md](GITHUB_SETUP.md)** - Subir a GitHub paso a paso 📦
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Guía completa con 4 opciones de hosting 🌐

### 🎯 Opciones de Hosting Gratuito
| Plataforma | URL Gratis | Facilidad |
|------------|------------|-----------|
| Render.com ⭐ | `nombre.onrender.com` | ⭐⭐⭐⭐⭐ |
| PythonAnywhere | `usuario.pythonanywhere.com` | ⭐⭐⭐⭐ |
| Railway.app | `nombre.up.railway.app` | ⭐⭐⭐⭐⭐ |

---

## 📝 Licencia

Proyecto educativo - EcoTech Monitor 2024
