CREATE TABLE IF NOT EXISTS movies (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    thumbnail_url TEXT,
    video_url TEXT,
    category TEXT
);

-- Seed data
INSERT INTO movies (title, description, thumbnail_url, video_url, category) 
VALUES ('Stranger Things', 'A group of kids discover a dark mystery.', 'https://images.ctfassets.net/4cd45et68cgf/22z3y2uLAs2kwca0u0o0o0/619210aba618a666986e665da4c58f0e/AD_360_Netflix_Stranger_Things_3_Key_Art_Vertical_Final.jpg', 'https://www.youtube.com/embed/b9EkMc79ZSU', 'Trending');