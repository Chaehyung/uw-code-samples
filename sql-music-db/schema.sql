/*
Music Streaming Platform Database: schema (SQL Server / T-SQL)
INFO 330, University of Washington, Spring 2026
Co-designed by a team of 3. See README.md for who wrote what.
*/

CREATE TABLE Artist (
    artist_id INT PRIMARY KEY,
    artist_name NVARCHAR(100) NOT NULL,
    joined_date DATE,
    monthly_listeners INT DEFAULT 0
);

CREATE TABLE Album (
    album_id INT PRIMARY KEY,
    artist_id INT NOT NULL,
    title NVARCHAR(255) NOT NULL,
    release_date DATE NOT NULL,
    FOREIGN KEY (artist_id) REFERENCES Artist(artist_id)
);

CREATE TABLE Track (
    track_id INT PRIMARY KEY,
    album_id INT NOT NULL,
    title NVARCHAR(255) NOT NULL,
    duration_sec INT NOT NULL CHECK (duration_sec > 0),
    genre NVARCHAR(50),
    FOREIGN KEY (album_id) REFERENCES Album(album_id)
);

CREATE TABLE App_user (
    user_id INT PRIMARY KEY,
    user_name NVARCHAR(100) NOT NULL,
    email NVARCHAR(255) NOT NULL UNIQUE
);

CREATE TABLE Recommendation (
    recommendation_id INT PRIMARY KEY,
    user_id INT NOT NULL,
    track_id INT NOT NULL,
    recommended_time DATETIME NOT NULL,
    FOREIGN KEY (user_id) REFERENCES App_user(user_id),
    FOREIGN KEY (track_id) REFERENCES Track(track_id)
);

CREATE TABLE Subscription (
    subscription_id INT PRIMARY KEY,
    user_id INT NOT NULL UNIQUE,
    tier NVARCHAR(20) NOT NULL,
    subscription_status NVARCHAR(20) NOT NULL,
    start_date DATE NOT NULL,
    monthly_price FLOAT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES App_user(user_id)
);

CREATE TABLE Playlist (
    playlist_id INT PRIMARY KEY,
    user_id INT NOT NULL,
    playlist_name NVARCHAR(100) NOT NULL,
    FOREIGN KEY (user_id) REFERENCES App_user(user_id)
);

CREATE TABLE Stream_session (
    session_id INT PRIMARY KEY,
    user_id INT NOT NULL,
    track_id INT NOT NULL,
    start_time DATETIME NOT NULL,
    pct_completed FLOAT NOT NULL CHECK (pct_completed >= 0 AND pct_completed <= 100),
    FOREIGN KEY (user_id) REFERENCES App_user(user_id),
    FOREIGN KEY (track_id) REFERENCES Track(track_id)
);

CREATE TABLE Playlist_Track (
    playlist_id INT NOT NULL,
    track_id INT NOT NULL,
    PRIMARY KEY (playlist_id, track_id),
    FOREIGN KEY (playlist_id) REFERENCES Playlist(playlist_id),
    FOREIGN KEY (track_id) REFERENCES Track(track_id)
);

CREATE TABLE Saved_Album (
    user_id INT NOT NULL,
    album_id INT NOT NULL,
    saved_at DATE NOT NULL,
    PRIMARY KEY (user_id, album_id),
    FOREIGN KEY (user_id) REFERENCES App_user(user_id),
    FOREIGN KEY (album_id) REFERENCES Album(album_id)
);

CREATE TABLE User_Follows_Artist (
    user_id INT NOT NULL,
    artist_id INT NOT NULL,
    followed_at DATE,
    PRIMARY KEY (user_id, artist_id),
    FOREIGN KEY (user_id) REFERENCES App_user(user_id),
    FOREIGN KEY (artist_id) REFERENCES Artist(artist_id)
);
