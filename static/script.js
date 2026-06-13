// Variables globales
let consumoData = null;

// Cargar datos de consumo
async function cargarConsumo() {
    try {
        const response = await fetch('/api/consumo');
        consumoData = await response.json();
        return consumoData;
    } catch (error) {
        console.error('Error al cargar consumo:', error);
        return null;
    }
}

// Dashboard
if (document.getElementById('consumoChart')) {
    cargarDashboard();
}

async function cargarDashboard() {
    const data = await cargarConsumo();
    if (!data) return;
    
    // Verificar si hay dispositivos registrados
    if (data.dispositivos.length === 0) {
        const dashboardContent = document.getElementById('dashboardContent');
        dashboardContent.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📱</div>
                <h2>¡Bienvenido a EcoTech Monitor!</h2>
                <p>Para comenzar a monitorear tu consumo energético, necesitas registrar tus dispositivos.</p>
                <a href="/agregar" class="btn-primary" style="display: inline-block; text-decoration: none; margin-top: 1rem;">
                    Agregar Primer Dispositivo
                </a>
            </div>
        `;
        return;
    }
    
    // Actualizar métricas
    document.getElementById('consumoDiario').textContent = data.consumo_diario;
    document.getElementById('consumoMensual').textContent = data.consumo_mensual;
    document.getElementById('costoMensual').textContent = data.costo_mensual.toFixed(2);
    document.getElementById('porcentajeLimite').textContent = data.porcentaje_limite.toFixed(1);
    
    // Actualizar barra de progreso
    const progressFill = document.getElementById('progressFill');
    progressFill.style.width = Math.min(data.porcentaje_limite, 100) + '%';
    progressFill.textContent = data.porcentaje_limite.toFixed(1) + '%';
    
    // Cambiar color según el porcentaje
    progressFill.className = 'progress-fill';
    if (data.porcentaje_limite >= 90) {
        progressFill.classList.add('danger');
    } else if (data.porcentaje_limite >= 80) {
        progressFill.classList.add('warning');
    }
    
    // Mostrar alertas
    const alertContainer = document.getElementById('alertContainer');
    alertContainer.innerHTML = '';
    
    if (data.porcentaje_limite >= 90) {
        alertContainer.innerHTML = `
            <div class="alert alert-danger">
                ⚠️ ¡Alerta Crítica! Has superado el 90% de tu límite mensual. Considera reducir el consumo de dispositivos de alto consumo.
            </div>
        `;
    } else if (data.porcentaje_limite >= 80) {
        alertContainer.innerHTML = `
            <div class="alert alert-warning">
                ⚠️ Advertencia: Has alcanzado el 80% de tu límite mensual. Monitorea tu consumo para evitar sobrecostos.
            </div>
        `;
    } else {
        alertContainer.innerHTML = `
            <div class="alert alert-info">
                ✓ Tu consumo está dentro del rango normal. ¡Sigue así!
            </div>
        `;
    }
    
    // Crear gráfica semanal
    const ctx = document.getElementById('consumoChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'],
            datasets: [{
                label: 'Consumo Diario (kWh)',
                data: data.consumo_semanal,
                backgroundColor: 'rgba(27, 122, 62, 0.8)',
                borderColor: 'rgba(27, 122, 62, 1)',
                borderWidth: 2,
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return value + ' kWh';
                        }
                    }
                }
            }
        }
    });
}

// Dispositivos
if (document.getElementById('dispositivosContainer')) {
    cargarDispositivos();
}

async function cargarDispositivos() {
    const data = await cargarConsumo();
    if (!data) return;
    
    const container = document.getElementById('dispositivosContainer');
    
    if (data.dispositivos.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 3rem;">
                <p style="color: #666; font-size: 1.1rem; margin-bottom: 1rem;">
                    No tienes dispositivos registrados aún.
                </p>
                <a href="/agregar" class="btn-primary" style="display: inline-block; text-decoration: none;">
                    Agregar Dispositivo
                </a>
            </div>
        `;
        return;
    }
    
    const maxConsumo = Math.max(...data.dispositivos.map(d => d.kwh_mensual));
    
    container.innerHTML = data.dispositivos.map(d => {
        const porcentaje = (d.kwh_mensual / maxConsumo) * 100;
        return `
            <div class="dispositivo-item">
                <div>
                    <div class="dispositivo-nombre">${d.nombre}</div>
                    <div class="dispositivo-categoria">${d.categoria}</div>
                </div>
                <div>${d.watts}W</div>
                <div>${d.horas_dia}h/día</div>
                <div>
                    <strong>${d.kwh_mensual} kWh</strong><br>
                    <small>$${d.costo_mensual.toFixed(2)} MXN</small>
                </div>
                <div>
                    <div class="consumo-bar-container">
                        <div class="consumo-bar" style="width: ${porcentaje}%"></div>
                    </div>
                </div>
                <button class="btn-eliminar" onclick="eliminarDispositivo(${d.id})">Eliminar</button>
            </div>
        `;
    }).join('');
}

async function eliminarDispositivo(id) {
    if (!confirm('¿Estás seguro de eliminar este dispositivo?')) return;
    
    try {
        await fetch(`/api/eliminar/${id}`, { method: 'DELETE' });
        cargarDispositivos();
    } catch (error) {
        console.error('Error al eliminar:', error);
    }
}

// Formulario Agregar
const formAgregar = document.getElementById('formAgregar');
if (formAgregar) {
    const watts = document.getElementById('watts');
    const horasDia = document.getElementById('horas_dia');
    const diasSemana = document.getElementById('dias_semana');
    
    function calcularEstimado() {
        const w = parseFloat(watts.value) || 0;
        const h = parseFloat(horasDia.value) || 0;
        const d = parseInt(diasSemana.value) || 0;
        
        const kwhMensual = (w * h * d * 4) / 1000;
        const costoMensual = kwhMensual * 3.689;
        
        document.getElementById('estimadoKwh').textContent = kwhMensual.toFixed(2);
        document.getElementById('estimadoCosto').textContent = costoMensual.toFixed(2);
    }
    
    watts.addEventListener('input', calcularEstimado);
    horasDia.addEventListener('input', calcularEstimado);
    diasSemana.addEventListener('input', calcularEstimado);
    
    formAgregar.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const nombre = document.getElementById('nombre').value.trim();
        const categoria = document.getElementById('categoria').value;
        
        if (!nombre || watts.value <= 0 || horasDia.value <= 0 || diasSemana.value <= 0) {
            alert('Por favor completa todos los campos correctamente');
            return;
        }
        
        const data = {
            nombre,
            watts: parseFloat(watts.value),
            horas_dia: parseFloat(horasDia.value),
            dias_semana: parseInt(diasSemana.value),
            categoria
        };
        
        try {
            const response = await fetch('/agregar', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            
            if (response.ok) {
                alert('Dispositivo agregado exitosamente');
                formAgregar.reset();
                calcularEstimado();
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Error al agregar dispositivo');
        }
    });
}

// Reporte
if (document.getElementById('reporteContainer')) {
    cargarReporte();
}

async function cargarReporte() {
    const data = await cargarConsumo();
    if (!data) return;
    
    if (data.dispositivos.length === 0) {
        const reporteContainer = document.getElementById('reporteContainer');
        reporteContainer.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📊</div>
                <h2>No hay datos para generar un reporte</h2>
                <p>Registra tus dispositivos para ver estadísticas de consumo y recomendaciones personalizadas.</p>
                <a href="/agregar" class="btn-primary" style="display: inline-block; text-decoration: none; margin-top: 1rem;">
                    Agregar Dispositivo
                </a>
            </div>
        `;
        // Ocultar otras secciones
        document.querySelector('.metrics-grid').style.display = 'none';
        document.querySelectorAll('.chart-container, .recomendaciones, .btn-exportar').forEach(el => {
            if (el) el.style.display = 'none';
        });
        return;
    }
    
    document.getElementById('reporteConsumoMensual').textContent = data.consumo_mensual;
    document.getElementById('reporteCostoMensual').textContent = data.costo_mensual.toFixed(2);
    document.getElementById('reporteCO2').textContent = data.co2_evitado.toFixed(2);
    
    // Calcular ahorro potencial (10% de reducción)
    const ahorroPotencial = data.consumo_mensual * 0.1;
    const ahorroEconomico = ahorroPotencial * 3.689;
    document.getElementById('ahorroPotencial').textContent = ahorroPotencial.toFixed(2);
    document.getElementById('ahorroEconomico').textContent = ahorroEconomico.toFixed(2);
    
    // Generar recomendaciones
    const recomendacionesContainer = document.getElementById('recomendaciones');
    const recomendaciones = [];
    
    // Top 3 dispositivos de mayor consumo
    const topDispositivos = [...data.dispositivos]
        .sort((a, b) => b.kwh_mensual - a.kwh_mensual)
        .slice(0, 3);
    
    topDispositivos.forEach((d, i) => {
        recomendaciones.push(`
            <div class="recomendacion-item">
                <strong>${i + 1}. Optimiza tu ${d.nombre}</strong><br>
                Consume ${d.kwh_mensual} kWh/mes ($${d.costo_mensual.toFixed(2)} MXN). 
                ${obtenerRecomendacion(d.categoria, d.nombre)}
            </div>
        `);
    });
    
    if (data.porcentaje_limite > 80) {
        recomendaciones.push(`
            <div class="recomendacion-item">
                <strong>Alerta de Consumo Elevado</strong><br>
                Estás al ${data.porcentaje_limite.toFixed(1)}% de tu límite. Considera desconectar dispositivos en standby y usar temporizadores.
            </div>
        `);
    }
    
    recomendacionesContainer.innerHTML = recomendaciones.join('');
}

function obtenerRecomendacion(categoria, nombre) {
    const recomendaciones = {
        'Electrodoméstico': 'Mantén una temperatura adecuada y evita abrirlo frecuentemente.',
        'Climatización': 'Ajusta la temperatura a 24°C y usa modo ECO cuando sea posible.',
        'Electrónica': 'Activa el modo de ahorro de energía y apaga cuando no esté en uso.',
        'Entretenimiento': 'Desconecta completamente cuando no lo uses para evitar consumo fantasma.',
        'Iluminación': 'Considera cambiar a focos LED de bajo consumo.'
    };
    return recomendaciones[categoria] || 'Reduce las horas de uso diarias para disminuir el consumo.';
}

// Exportar PDF
function exportarPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Título
    doc.setFontSize(20);
    doc.setTextColor(27, 122, 62);
    doc.text('EcoTech Monitor - Reporte de Consumo', 20, 20);
    
    // Fecha
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Generado: ${new Date().toLocaleDateString('es-MX')}`, 20, 30);
    
    // Métricas
    doc.setFontSize(12);
    doc.setTextColor(0);
    let y = 45;
    
    doc.text(`Consumo Mensual: ${consumoData.consumo_mensual} kWh`, 20, y);
    y += 10;
    doc.text(`Costo Mensual: $${consumoData.costo_mensual.toFixed(2)} MXN`, 20, y);
    y += 10;
    doc.text(`CO₂ Equivalente: ${consumoData.co2_evitado.toFixed(2)} kg`, 20, y);
    y += 10;
    doc.text(`Porcentaje del Límite: ${consumoData.porcentaje_limite.toFixed(1)}%`, 20, y);
    y += 20;
    
    // Dispositivos
    doc.setFontSize(14);
    doc.text('Dispositivos Registrados:', 20, y);
    y += 10;
    
    doc.setFontSize(10);
    consumoData.dispositivos.forEach((d, i) => {
        if (y > 270) {
            doc.addPage();
            y = 20;
        }
        doc.text(`${i + 1}. ${d.nombre} - ${d.kwh_mensual} kWh ($${d.costo_mensual.toFixed(2)} MXN)`, 25, y);
        y += 7;
    });
    
    // ODS Badge
    y += 10;
    doc.setFontSize(9);
    doc.setTextColor(27, 122, 62);
    doc.text('🌍 ODS 7 - Energía Asequible y No Contaminante', 20, y);
    
    doc.save('reporte-ecotech.pdf');
}
