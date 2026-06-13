from flask import Flask, render_template, request, jsonify
from database import init_db, get_db
from datetime import datetime

app = Flask(__name__)
TARIFA_CFE = 3.689  # MXN por kWh

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/dispositivos')
def dispositivos():
    db = get_db()
    devices = db.execute('SELECT * FROM dispositivos ORDER BY nombre').fetchall()
    return render_template('dispositivos.html', dispositivos=devices)

@app.route('/agregar', methods=['GET', 'POST'])
def agregar():
    if request.method == 'POST':
        data = request.get_json()
        db = get_db()
        db.execute(
            'INSERT INTO dispositivos (nombre, watts, horas_dia, dias_semana, categoria) VALUES (?, ?, ?, ?, ?)',
            (data['nombre'], data['watts'], data['horas_dia'], data['dias_semana'], data['categoria'])
        )
        db.commit()
        return jsonify({'success': True})
    return render_template('agregar.html')

@app.route('/reporte')
def reporte():
    db = get_db()
    devices = db.execute('SELECT * FROM dispositivos').fetchall()
    return render_template('reporte.html', dispositivos=devices)

@app.route('/api/consumo')
def api_consumo():
    db = get_db()
    devices = db.execute('SELECT * FROM dispositivos').fetchall()
    
    consumo_diario = 0
    consumo_mensual = 0
    dispositivos_data = []
    consumo_semanal = [0] * 7
    
    for device in devices:
        kwh_mensual = (device['watts'] * device['horas_dia'] * device['dias_semana'] * 4) / 1000
        kwh_diario = (device['watts'] * device['horas_dia']) / 1000
        costo_mensual = kwh_mensual * TARIFA_CFE
        
        consumo_diario += kwh_diario if device['dias_semana'] >= 1 else 0
        consumo_mensual += kwh_mensual
        
        dispositivos_data.append({
            'id': device['id'],
            'nombre': device['nombre'],
            'watts': device['watts'],
            'horas_dia': device['horas_dia'],
            'dias_semana': device['dias_semana'],
            'categoria': device['categoria'],
            'kwh_mensual': round(kwh_mensual, 2),
            'costo_mensual': round(costo_mensual, 2)
        })
        
        for dia in range(min(device['dias_semana'], 7)):
            consumo_semanal[dia] += kwh_diario
    
    costo_mensual = consumo_mensual * TARIFA_CFE
    limite_mensual = 250
    porcentaje_limite = (consumo_mensual / limite_mensual) * 100
    co2_evitado = consumo_mensual * 0.432
    
    return jsonify({
        'consumo_diario': round(consumo_diario, 2),
        'consumo_mensual': round(consumo_mensual, 2),
        'costo_mensual': round(costo_mensual, 2),
        'porcentaje_limite': round(porcentaje_limite, 2),
        'limite_mensual': limite_mensual,
        'dispositivos': dispositivos_data,
        'consumo_semanal': [round(x, 2) for x in consumo_semanal],
        'co2_evitado': round(co2_evitado, 2)
    })

@app.route('/api/eliminar/<int:id>', methods=['DELETE'])
def eliminar_dispositivo(id):
    db = get_db()
    db.execute('DELETE FROM dispositivos WHERE id = ?', (id,))
    db.commit()
    return jsonify({'success': True})

if __name__ == '__main__':
    init_db()
    import os
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=False)
