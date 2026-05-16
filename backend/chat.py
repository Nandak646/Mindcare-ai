@app.route("/history", methods=["GET"])
def history():
    cursor.execute("SELECT message, sentiment FROM moods")
    rows = cursor.fetchall()

    history_data = []

    for row in rows:
        history_data.append({
            "message": row[0],
            "emotion": row[1]
        })

    return jsonify(history_data)