from flask import Flask, render_template, request
import random

app = Flask(__name__)

@app.route("/", methods=["GET", "POST"])
def index():
    if request.method == "POST":
        location = request.form["location"]

        # Simulate random environmental conditions
        rainfall = random.randint(0, 300)      # mm
        temperature = random.randint(15, 40)   # °C

        # Simple rule-based logic for demo
        if rainfall > 200 or (rainfall > 150 and temperature < 25):
            risk = "High"
        elif rainfall > 100:
            risk = "Medium"
        else:
            risk = "Low"

        return render_template("index.html", location=location, rainfall=rainfall,
                               temperature=temperature, risk=risk)

    return render_template("index.html")

if __name__ == "__main__":
    app.run(debug=True)
