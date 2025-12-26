from flask import Flask, jsonify, request, send_from_directory
import sqlite3
import os

app = Flask(__name__, static_folder="../forntend")

DATABASE = 'movies.db'

def get_db_connection():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn

# Serve frontend files
@app.route('/')
def index():
    return send_from_directory(app.static_folder, 'index.html')

@app.route('/<path:path>')
def serve_static(path):
    return send_from_directory(app.static_folder, path)

# API: Get all movies
@app.route('/api/movies', methods=['GET'])
def get_movies():
    conn = get_db_connection()
    movies = conn.execute('SELECT * FROM movies').fetchall()
    conn.close()
    return jsonify([dict(ix) for ix in movies])

# API: Get single movie
@app.route('/api/movies/<int:movie_id>', methods=['GET'])
def get_movie(movie_id):
    conn = get_db_connection()
    movie = conn.execute('SELECT * FROM movies WHERE id = ?', (movie_id,)).fetchone()
    conn.close()
    return jsonify(dict(movie)) if movie else ({'error': 'Not found'}, 404)

# API: Add movie (Admin)
@app.route('/api/movies', methods=['POST'])
def add_movie():
    data = request.json
    conn = get_db_connection()
    conn.execute('INSERT INTO movies (title, description, thumbnail_url, video_url, category) VALUES (?, ?, ?, ?, ?)',
                 (data['title'], data['description'], data['thumbnail_url'], data['video_url'], data['category']))
    conn.commit()
    conn.close()
    return jsonify({'status': 'success'}), 201

if __name__ == '__main__':
    # Initialize DB if not exists
    if not os.path.exists(DATABASE):
        conn = sqlite3.connect(DATABASE)
        with open('models.sql') as f:
            conn.executescript(f.read())
        conn.close()
    app.run(debug=True, port=5000)