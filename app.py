import json
import os

from flask import Flask, Response, redirect, request, send_from_directory

app = Flask(__name__, static_folder=None)

data_file = "data/scores.json"

#pages
@app.route('/')
def home():
    return redirect('/static/html/start.html')

current_player = None

@app.route('/static/<path:filename>')
def run_file(filename):
    return send_from_directory('static', filename)

#name
@app.route('/URL')
def set_player_name():
    global current_player
    name = request.args.get("player-name", "").strip()

    if name == '':
        return {'message': 'invalid player-name'}
    
    current_player = name
    return redirect('/static/html/story.html')

#score storage
def read_scores():
    if not os.path.exists(data_file):
        return []

    with open(data_file, 'r', encoding='utf-8') as file:
        return json.load(file)

def save_score(name, berries):
    scores = read_scores()
    scores.append({"name": name, "berries": berries})
    # create the data folder if it does not exist yet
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

@app.route('/api/player-name')
def api_player_name():
    return {"name": current_player}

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
        if row['name'] == current_player:
            return {"name": current_player, "rank": rank, "berries": row['berries']}
    return Response(response=json.dumps(None), mimetype="application/json")

@app.route('/api/game-result')
def api_game_result():
    scores = get_sorted_scores()
    for row in scores:
        if row["name"] == current_player:
            return row
    return Response(response=json.dumps(None), mimetype="application/json")

@app.route('/api/score', methods=['POST'])
def api_score():
    data = request.get_json(silent=True)
    if data is None:
        return {"message": "Invalid JSON"}, 400

    name = data.get('name')
    if not name:
        name = current_player
        
    berries = data.get('berries')
    if not name or berries is None:
        return {'message': 'Missing name or berries'}

    berries = int(berries)
    if berries < 0:
        return {'message': 'berries cannot be negative number'}, 400

    save_score(name, berries)
    return {'message': 'saved'}

#errors

@app.errorhandler(404)
def not_found(e):
    return {'message': 'not found'}, 404

if __name__ == '__main__':
    app.run(use_reloader=True, host='127.0.0.1', port=3000)
    