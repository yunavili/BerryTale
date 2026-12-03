import json
import os

from flask import Flask, Response, redirect, request, send_from_directory

app = Flask(__name__, static_folder=None)
data_file = "data/scores.json"

current_player = {"name": None}

@app.route('static/<path:filename>')
def run_file(filename):
    return send_from_directory('static', filename)

@app.route('/')
def home():
    return send_from_directory('static', 'start.html')

@app.route('/api/player-name')
def api_player_name():
    return {"name": current_player}

@app.route("/set_player_name")
def set_player_name():
    global current_player
    name = request.args.get("playerName", "")
    name = name.strip()
