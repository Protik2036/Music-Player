const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const progress = document.getElementById("progress");
const progressContainer = document.getElementById("progressContainer");
const current = document.getElementById("current");
const duration = document.getElementById("duration");
const title = document.getElementById("title");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

let isPlaying = false;
let songIndex = 0;

// 🎵 Song Playlist
const songs = [
    { name: "Saiyaara", file: "saiyaara.mp3" },
    { name: "Alo", file: "alo.mp3" },
    { name:"Chere Jeyona", file:"Chere Jeyona.mp3"}
];

// Load Song
function loadSong(song) {
    title.textContent = song.name;
    audio.src = song.file;
}

// Initial Load
loadSong(songs[songIndex]);

// Play Song
function playSong() {
    audio.play();
    playBtn.textContent = "⏸";
    isPlaying = true;
}

// Pause Song
function pauseSong() {
    audio.pause();
    playBtn.textContent = "▶";
    isPlaying = false;
}

// Play Button Click
playBtn.addEventListener("click", () => {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
});

// Next Song
function nextSong() {
    songIndex++;
    if (songIndex > songs.length - 1) {
        songIndex = 0;
    }
    loadSong(songs[songIndex]);
    playSong();
}

// Previous Song
function prevSong() {
    songIndex--;
    if (songIndex < 0) {
        songIndex = songs.length - 1;
    }
    loadSong(songs[songIndex]);
    playSong();
}

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

// Auto Next When Song Ends
audio.addEventListener("ended", nextSong);

// Update Progress
audio.addEventListener("timeupdate", () => {
    const { currentTime, duration: dur } = audio;

    if (dur) {
        const progressPercent = (currentTime / dur) * 100;
        progress.style.width = progressPercent + "%";

        let currentMinutes = Math.floor(currentTime / 60);
        let currentSeconds = Math.floor(currentTime % 60);
        if (currentSeconds < 10) currentSeconds = "0" + currentSeconds;
        current.textContent = `${currentMinutes}:${currentSeconds}`;

        let durationMinutes = Math.floor(dur / 60);
        let durationSeconds = Math.floor(dur % 60);
        if (durationSeconds < 10) durationSeconds = "0" + durationSeconds;
        duration.textContent = `${durationMinutes}:${durationSeconds}`;
    }
});

// Click to Seek
progressContainer.addEventListener("click", (e) => {
    const width = progressContainer.clientWidth;
    const clickX = e.offsetX;
    const dur = audio.duration;
    audio.currentTime = (clickX / width) * dur;
});
