import sqlite3
from flask import g

DATABASE = 'ecotech.db'

def get_db():
    db = getattr(g, '_database', None)
    if db is None:
        db = g._database = sqlite3.connect(DATABASE)
        db.row_factory = sqlite3.Row
    return db

def init_db():
    conn = sqlite3.connect(DATABASE)
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS dispositivos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL,
            watts REAL NOT NULL,
            horas_dia REAL NOT NULL,
            dias_semana INTEGER NOT NULL,
            categoria TEXT NOT NULL
        )
    ''')
    
    conn.commit()
    conn.close()

from flask import Flask
app = Flask(__name__)

@app.teardown_appcontext
def close_connection(exception):
    db = getattr(g, '_database', None)
    if db is not None:
        db.close()
