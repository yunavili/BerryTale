import json
import os

from flask import Flask, Response, redirect, request, send_from_directory, session

app = Flask(__name__, static_folder=None)

app.secret_key = "berrytale"

data_file = "data/scores.json"

#pages
@app.route('/')
def home():
    return redirect('/static/html/start.html')

@app.route('/static/<path:filename>')
def run_file(filename):
    return send_from_directory('static', filename)

#name
@app.route('/api/player-name', methods=["GET", "POST"])
def api_player_name():
    
    if request.method == "POST":
        name = request.form.get("player-name", "").strip()

        if name == '':
            return {'message': 'invalid player-name'}, 400
    
        session['player'] = name
        session['current_game_berries'] = 0
        return redirect('/static/html/story.html')

    return {"name": session.get('player')}

#score storage
def read_scores():
    try:
        with open(data_file, 'r', encoding='utf-8') as file:
            return json.load(file)
    except (FileNotFoundError, json.JSONDecodeError):
        return []

def save_score(name, berries):
    scores = read_scores()
    scores.append({"name": name, "berries": berries})
    # create the data folder if it does not exist yet
    # (the server must work from a clean clone, e.g. on Render)
    os.makedirs("data", exist_ok=True)
    with open(data_file, 'w', encoding="utf-8") as file:
        json.dump(scores, file, indent=4)

def berries_count(row):
    return row["berries"]

def get_sorted_scores():
    scores = read_scores()
    scores.sort(key=berries_count, reverse=True)
    return scores

#api-endpoints

@app.route('/api/leaderboard')
def api_leaderboard():
    top5 = get_sorted_scores()[:5]
    return top5

@app.route('/api/player-result')
def api_player_result():

    scores = get_sorted_scores()
    rank = 0
    for row in scores:  
        rank += 1
        if row['name'] == session.get("player") and row['berries'] == session.get("current_game_berries"):
            return {"name": session.get("player"), "rank": rank, "berries": session.get("current_game_berries", 0)}
    return Response(response=json.dumps(None), mimetype="application/json")

@app.route('/api/game-result')
def api_game_result():

    return {
        "name": session.get("player"),
        "berries": session.get("current_game_berries", 0)
    }

@app.route('/api/score', methods=['POST'])
def api_score(): # save the player's score from levels and return redirect URL to the endscreen
    data = request.get_json(silent=True)
    if data is None:
        return{"message": "Invalid JSON"}, 400

    if session.get('player') is None:
        return {'message': 'No player name'}, 400

    berries = data.get("berries")
    if berries is None:
        return {'message': 'Missing berries'}, 400

    try:
         berries = float(berries)
    except (TypeError, ValueError):
        return {'message': 'Invalid berries'}, 400
    
    if berries < 0:
        return {'message': 'Berries cannot be negative'}, 400

    save_score(session.get("player"), berries)
    session['current_game_berries'] = berries
    
    return {'message': 'score saved', "redirect":"/static/html/endscreen.html"}


@app.errorhandler(404)
def page_not_found(e):
    return{'message': 'not found'}, 404


if __name__ == '__main__':
    app.run(use_reloader=True, host='127.0.0.1', port=3000)
    