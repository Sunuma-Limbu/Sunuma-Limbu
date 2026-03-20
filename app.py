from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
from datetime import datetime

app = Flask(__name__)
CORS(app)

# create DB
conn = sqlite3.connect("bills.db")
cursor = conn.cursor()
cursor.execute("""
CREATE TABLE IF NOT EXISTS bills (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    grand_total REAL,
    vat REAL,
    tip REAL,
    final_total REAL,
    time TEXT
)
""")
conn.commit()
conn.close()

# POST
@app.route("/api/bills", methods=["POST"])
def save_bill():
    data = request.json
    print("DATA RECEIVED:", data)

    conn = sqlite3.connect("bills.db")
    cursor = conn.cursor()

    now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    cursor.execute("""
    INSERT INTO bills (grand_total, vat, tip, final_total, time)
    VALUES (?, ?, ?, ?, ?)
    """, (
        data["grandTotal"],
        data["vat"],
        data["tip"],
        data["finalTotal"],
        now
    ))

    conn.commit()
    conn.close()

    return jsonify({"message": "Saved!"})


# GET
@app.route("/api/bills", methods=["GET"])
def get_bills():
    conn = sqlite3.connect("bills.db")
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM bills")
    data = cursor.fetchall()

    conn.close()

    return jsonify(data)


# HTML table
@app.route("/bills")
def show_bills():
    conn = sqlite3.connect("bills.db")
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM bills")
    rows = cursor.fetchall()

    conn.close()

    html = "<h2>All Bills</h2><table border='1'>"
    html += "<tr><th>ID</th><th>Total</th><th>VAT</th><th>Tip</th><th>Final</th><th>Time</th></tr>"

    for r in rows:
        html += f"<tr><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td><td>{r[4]}</td><td>{r[5]}</td></tr>"

    html += "</table>"

    return html


if __name__ == "__main__":
    app.run(debug=True)