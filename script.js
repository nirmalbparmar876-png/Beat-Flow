// Smart Music: Music Playlist with Shuffle and History


// Song list
const songs = [
{id:1, title:"Born To Shine", artist:"Diljit Dosanjh", file:"assets/songs/Born To Shine.mp3", cover:"assets/covers/Born To Shine.jpg"},
{id:2, title:"Chand Sifarish", artist:"Kailash Kher & Shaan", file:"assets/songs/Chand Sifarish.mp3", cover:"assets/covers/Chand Sifarish.jpg"},
{id:3, title:"Kabira", artist:"Arijit Singh & Harshdeep Kaur", file:"assets/songs/Kabira.mp3", cover:"assets/covers/Kabira.jpg"},
{id:4, title:"Kalank - Title Track", artist:"Arijit Singh", file:"assets/songs/Kalank - Title Track.mp3", cover:"assets/covers/Kalank - Title Track.jpg"},
{id:5, title:"Tu Hi Mera", artist:"Pritam, Shafqat Amanat Ali", file:"assets/songs/Tu Hi Mera.mp3", cover:"assets/covers/Tu Hi Mera.jpg"},
{id:6, title:"Tum Tak", artist:"A.R. Rahman, Javed Ali", file:"assets/songs/Tum Tak.mp3", cover:"assets/covers/Tum Tak.jpg"},
{id:7, title:"Ve Kamleya", artist:"Arijit Singh, Shreya Ghoshal", file:"assets/songs/Ve Kamleya.mp3", cover:"assets/covers/Ve Kamleya.jpg"},
{id:8, title:"Yeh Fitoor Mera", artist:"Arijit Singh", file:"assets/songs/Yeh Fitoor Mera.mp3", cover:"assets/covers/Yeh Fitoor Mera.jpg"},
{id:9, title:"Zaalima", artist:"Arijit Singh, Harshdeep Kaur", file:"assets/songs/Zaalima.mp3", cover:"assets/covers/Zaalima.jpg"},
{id:10, title:"Zindagi Kuch Toh Bata", artist:"Jubin Nautiyal", file:"assets/songs/Zindagi Kuch Toh Bata.mp3", cover:"assets/covers/Zindagi Kuch Toh Bata.jpg"},


{id:11, title:"Kesariya", artist:"Arijit Singh", file:"assets/songs/Kesariya.mp3", cover:"assets/covers/Kesariya.jpg"},
{id:12, title:"Apna Bana Le", artist:"Arijit Singh", file:"assets/songs/Apna Bana Le.mp3", cover:"assets/covers/Apna Bana Le.jpg"},
{id:13, title:"Raataan Lambiyan-From Shershaah", artist:"Jubin Nautiyal, Asees Kaur", file:"assets/songs/Raataan Lambiyan-From Shershaah.mp3", cover:"assets/covers/Raataan Lambiyan-From Shershaah.jpg"},
{id:14, title:"Shayad", artist:"Arijit Singh", file:"assets/songs/Shayad.mp3", cover:"assets/covers/Shayad.jpg"},
{id:15, title:"Agar Tum Saath Ho", artist:"Alka Yagnik, Arijit Singh", file:"assets/songs/Agar Tum Saath Ho.mp3", cover:"assets/covers/Agar Tum Saath Ho.jpg"},
{id:16, title:"Dil Diyan Gallan", artist:"Atif Aslam", file:"assets/songs/Dil Diyan Gallan.mp3", cover:"assets/covers/Dil Diyan Gallan.jpg"},
{id:17, title:"Hawayein (From Jab Harry Met Sejal)", artist:"Arijit Singh", file:"assets/songs/Hawayein (From Jab Harry Met Sejal).mp3", cover:"assets/covers/Hawayein (From Jab Harry Met Sejal).jpg"},
{id:18, title:"Tujhe Kitna Chahne Lage", artist:"Arijit Singh", file:"assets/songs/Tujhe Kitna.mp3", cover:"assets/covers/Tujhe Kitna Chahne Lage.jpg"},
{id:19, title:"Janam Janam", artist:"Arijit Singh", file:"assets/songs/Janam Janam.mp3", cover:"assets/covers/Janam Janam.jpg"},
{id:20, title:"Tera Ban Jaunga", artist:"Akhil Sachdeva", file:"assets/songs/Tera Ban Jaunga.mp3", cover:"assets/covers/Tera Ban Jaunga.jpg"},


{id:21, title:"Saiyaan", artist:"Kailash Kher", file:"assets/songs/Saiyaan.mp3", cover:"assets/covers/Saiyaan.jpg"},
{id:22, title:"Tere Vaaste", artist:"Varun Jain", file:"assets/songs/Tere Vaaste.mp3", cover:"assets/covers/Tere Vaaste.jpg"},
{id:23, title:"Bhool Bhulaiyaa 2 Title Track", artist:"Neeraj Shridhar", file:"assets/songs/Bhool Bhulaiyaa 2.mp3", cover:"assets/covers/Bhool Bhulaiyaa 2 Title Track.jpg"},
{id:24, title:"Nadaan Parinde", artist:"A.R. Rahman", file:"assets/songs/Nadaan Parinde.mp3", cover:"assets/covers/Nadaan Parinde.jpg"},
{id:25, title:"Kun Faya Kun", artist:"A.R. Rahman", file:"assets/songs/Kun Faya Kun.mp3", cover:"assets/covers/Kun Faya Kun.jpg"},
{id:26, title:"Mast Magan", artist:"Arijit Singh", file:"assets/songs/Mast Magan.mp3", cover:"assets/covers/Mast Magan.jpg"},
{id:27, title:"Pal", artist:"Arijit Singh", file:"assets/songs/Pal.mp3", cover:"assets/covers/Pal.jpg"},
{id:28, title:"Tera Yaar Hoon Main", artist:"Arijit Singh", file:"assets/songs/Tera Yaar Hoon Main.mp3", cover:"assets/covers/Tera Yaar Hoon Main.jpg"},
{id:29, title:"Phir Le Aya Dil", artist:"Arijit Singh", file:"assets/songs/Phir Le Aya Dil.mp3", cover:"assets/covers/Phir Le Aya Dil.jpg"},
{id:30, title:"Khairiyat", artist:"Arijit Singh", file:"assets/songs/Khairiyat.mp3", cover:"assets/covers/Khairiyat.jpg"},


{id:31, title:"Pasoori", artist:"Ali Sethi", file:"assets/songs/Pasoori.mp3", cover:"assets/covers/Pasoori.jpg"},
{id:32, title:"Excuses", artist:"AP Dhillon", file:"assets/songs/Excuses.mp3", cover:"assets/covers/Excuses.jpg"},
{id:33, title:"Brown Munde", artist:"AP Dhillon", file:"assets/songs/Brown Munde.mp3", cover:"assets/covers/Brown Munde.jpg"},
{id:34, title:"Insane", artist:"AP Dhillon", file:"assets/songs/Insane.mp3", cover:"assets/covers/Insane.jpg"},
{id:35, title:"Bijlee Bijlee", artist:"Harrdy Sandhu", file:"assets/songs/Bijlee Bijlee.mp3", cover:"assets/covers/Bijlee Bijlee.jpg"},
{id:36, title:"Kya Baat Ay", artist:"Harrdy Sandhu", file:"assets/songs/Kya Baat Ay.mp3", cover:"assets/covers/Kya Baat Ay.jpg"},
{id:37, title:"Naagin", artist:"Aastha Gill", file:"assets/songs/Naagin.mp3", cover:"assets/covers/Naagin.jpg"},
{id:38, title:"Ishare Tere", artist:"Guru Randhawa", file:"assets/songs/Ishare Tere.mp3", cover:"assets/covers/Ishare Tere.jpg"},
{id:39, title:"Lahore", artist:"Guru Randhawa", file:"assets/songs/Lahore.mp3", cover:"assets/covers/Lahore.jpg"},
{id:40, title:"High Rated Gabru", artist:"Guru Randhawa", file:"assets/songs/High Rated Gabru.mp3", cover:"assets/covers/High Rated Gabru.jpg"},
{id:41, title:"Dharkhaast", artist:"Lofi Mix", file:"assets/songs/Dharkhaast.mp3", cover:"assets/covers/Dharkhaast.jpg"},
{id:42, title:"O Bedardeya", artist:"Arijit Singh", file:"assets/songs/O Bedardeya.mp3", cover:"assets/covers/O Bedardeya.jpg"},
{id:43, title:"Jhoome Jo Pathaan", artist:"Arijit Singh", file:"assets/songs/Jhoome Jo Pathaan.mp3", cover:"assets/covers/Jhoome Jo Pathaan.jpg"},
{id:44, title:"Malang Sajna", artist:"Sachet–Parampara", file:"assets/songs/Malang Sajna.mp3", cover:"assets/covers/Malang Sajna.jpg"},
{id:45, title:"Pehli Dafa", artist:"Atif Aslam", file:"assets/songs/Pehli Dafa.mp3", cover:"assets/covers/Pehli Dafa.jpg"},
{id:46, title:"Duniyaa", artist:"Akhil, Dhvani", file:"assets/songs/Duniyaa.mp3", cover:"assets/covers/Duniyaa.jpg"},
{id:47, title:"Mann Mera", artist:"Gajendra Verma", file:"assets/songs/Mann Mera.mp3", cover:"assets/covers/Mann Mera.jpg"},
{id:48, title:"Safar", artist:"Juss", file:"assets/songs/Safar.mp3", cover:"assets/covers/Safar.jpg"},
{id:49, title:"Titliaan", artist:"Afsana Khan", file:"assets/songs/Titliaan.mp3", cover:"assets/covers/Titliaan.jpg"},
{id:50, title:"295", artist:"Sidhu Moose Wala", file:"assets/songs/295.mp3", cover:"assets/covers/295.jpg"},

{id:51, title:"Chaleya", artist:"Arijit Singh", file:"assets/songs/Chaleya.mp3", cover:"assets/covers/Chaleya.jpg"},
{id:52, title:"Heeriye", artist:"Jasleen Royal", file:"assets/songs/Heeriye.mp3", cover:"assets/covers/Heeriye.jpg"},
{id:53, title:"Mahiye Jinna Sohna", artist:"Darshan Raval", file:"assets/songs/Mahiye Jinna Sohna.mp3", cover:"assets/covers/Mahiye Jinna Sohna.jpg"},
{id:54, title:"Kahani Suno 2.0", artist:"Kaifi Khalil", file:"assets/songs/Kahani Suno.mp3", cover:"assets/covers/Kahani Suno.jpg"},
{id:55, title:"Aabaad Barbaad", artist:"Arijit Singh", file:"assets/songs/Aabaad Barbaad.mp3", cover:"assets/covers/Aabaad Barbaad.jpg"},
{id:56, title:"Humnava Mere", artist:"Jubin Nautiyal", file:"assets/songs/Humnava Mere.mp3", cover:"assets/covers/Humnava Mere.jpg"},
{id:57, title:"Mere Bina", artist:"Nikhil D'Souza", file:"assets/songs/Mere Bina.mp3", cover:"assets/covers/Mere Bina.jpg"},
{id:58, title:"Kesariya (Female Version)", artist:"Shreya Ghoshal", file:"assets/songs/Kesariya Female.mp3", cover:"assets/covers/Kesariya Female.jpg"},
{id:59, title:"Vaaste", artist:"Dhvani Bhanushali", file:"assets/songs/Vaaste.mp3", cover:"assets/covers/Vaaste.jpg"},
{id:60, title:"Love Dose", artist:"Yo Yo Honey Singh", file:"assets/songs/Love Dose.mp3", cover:"assets/covers/Love Dose.jpg"},

{id:61, title:"Mi Amor", artist:"Sharn", file:"assets/songs/Mi Amor.mp3", cover:"assets/covers/Mi Amor.jpg"},
{id:62, title:"No Love", artist:"Shubh", file:"assets/songs/No Love.mp3", cover:"assets/covers/No Love.jpg"},
{id:63, title:"Cheques", artist:"Shubh", file:"assets/songs/Cheques.mp3", cover:"assets/covers/Cheques.jpg"},
{id:64, title:"Still Rollin", artist:"Shubh", file:"assets/songs/Still Rollin.mp3", cover:"assets/covers/Still Rollin.jpg"},
{id:65, title:"Players", artist:"Badshah", file:"assets/songs/Players.mp3", cover:"assets/covers/Players.jpg"},
{id:66, title:"Kala Chashma", artist:"Amar Arshi", file:"assets/songs/Kala Chashma.mp3", cover:"assets/covers/Kala Chashma.jpg"},
{id:67, title:"Saturday Saturday", artist:"Indeep Bakshi", file:"assets/songs/Saturday Saturday.mp3", cover:"assets/covers/Saturday Saturday.jpg"},
{id:68, title:"Illegal Weapon", artist:"Jasmine Sandlas", file:"assets/songs/Illegal Weapon.mp3", cover:"assets/covers/Illegal Weapon.jpg"},
{id:69, title:"Nikle Currant", artist:"Jassi Gill", file:"assets/songs/Nikle Currant.mp3", cover:"assets/covers/Nikle Currant.jpg"},
{id:70, title:"High Heels", artist:"Honey Singh", file:"assets/songs/High Heels.mp3", cover:"assets/covers/High Heels.jpg"},

{id:71, title:"Zara Sa", artist:"KK", file:"assets/songs/Zara Sa.mp3", cover:"assets/covers/Zara Sa.jpg"},
{id:72, title:"Kya Mujhe Pyaar Hai", artist:"KK", file:"assets/songs/Kya Mujhe Pyaar Hai.mp3", cover:"assets/covers/Kya Mujhe Pyaar Hai.jpg"},
{id:73, title:"Labon Ko", artist:"KK", file:"assets/songs/Labon Ko.mp3", cover:"assets/covers/Labon Ko.jpg"},
{id:74, title:"Dil Ibadat", artist:"KK", file:"assets/songs/Dil Ibadat.mp3", cover:"assets/covers/Dil Ibadat.jpg"},
{id:75, title:"Tu Jo Mila", artist:"KK", file:"assets/songs/Tu Jo Mila.mp3", cover:"assets/covers/Tu Jo Mila.jpg"},
{id:76, title:"Tum Se Hi", artist:"Mohit Chauhan", file:"assets/songs/Tum Se Hi.mp3", cover:"assets/covers/Tum Se Hi.jpg"},
{id:77, title:"Iktara", artist:"Amitabh Bhattacharya", file:"assets/songs/Iktara.mp3", cover:"assets/covers/Iktara.jpg"},
{id:78, title:"zulfein", artist:" Mehul Mahesh", file:"assets/songs/zulfein.mp3", cover:"assets/covers/zulfein.jpg"},
{id:79, title:"Give Me Some Sunshine", artist:"Suraj Jagan", file:"assets/songs/Give Me Some Sunshine.mp3", cover:"assets/covers/Give Me Some Sunshine.jpg"},
{id:80, title:"Dil Chahta Hai", artist:"Shankar–Ehsaan–Loy", file:"assets/songs/Dil Chahta Hai.mp3", cover:"assets/covers/Dil Chahta Hai.jpg"},

{id:81, title:"Phir Bhi Tumko Chaahunga", artist:"Arijit Singh", file:"assets/songs/Phir Bhi Tumko.mp3", cover:"assets/covers/Phir Bhi Tumko.jpg"},
{id:82, title:"Hamari Adhuri Kahani", artist:"Arijit Singh", file:"assets/songs/Hamari Adhuri Kahani.mp3", cover:"assets/covers/Hamari Adhuri Kahani.jpg"},
{id:83, title:"Nazm Nazm", artist:"Arko", file:"assets/songs/Nazm Nazm.mp3", cover:"assets/covers/Nazm Nazm.jpg"},
{id:84, title:"Roke Na Ruke Naina", artist:"Arijit Singh", file:"assets/songs/Roke Na Ruke.mp3", cover:"assets/covers/Roke Na Ruke.jpg"},
{id:85, title:"Kaun Tujhe", artist:"Palak Muchhal", file:"assets/songs/Kaun Tujhe.mp3", cover:"assets/covers/Kaun Tujhe.jpg"},
{id:86, title:"Pachtaoge", artist:"Arijit Singh", file:"assets/songs/Pachtaoge.mp3", cover:"assets/covers/Pachtaoge.jpg"},
{id:87, title:"Dilbar", artist:"Pritam", file:"assets/songs/Dilbar.mp3", cover:"assets/covers/Dilbar.jpg"},
{id:88, title:"Baarish", artist:"Atif Aslam", file:"assets/songs/Baarish.mp3", cover:"assets/covers/Baarish.jpg"},
{id:89, title:"Hasi", artist:"Ami Mishra", file:"assets/songs/Hasi.mp3", cover:"assets/covers/Hasi.jpg"},
{id:90, title:"Jeene Laga Hoon", artist:"Atif Aslam", file:"assets/songs/Jeene Laga Hoon.mp3", cover:"assets/covers/Jeene Laga Hoon.jpg"},

{id:91, title:"Saiyaan Ji", artist:"Yo Yo Honey Singh", file:"assets/songs/Saiyaan Ji.mp3", cover:"assets/covers/Saiyaan Ji.jpg"},
{id:92, title:"Blue Eyes", artist:"Yo Yo Honey Singh", file:"assets/songs/Blue Eyes.mp3", cover:"assets/covers/Blue Eyes.jpg"},
{id:93, title:"Dope Shope", artist:"Honey Singh", file:"assets/songs/Dope Shope.mp3", cover:"assets/covers/Dope Shope.jpg"},
{id:94, title:"Desi Kalakaar", artist:"Honey Singh", file:"assets/songs/Desi Kalakaar.mp3", cover:"assets/covers/Desi Kalakaar.jpg"},
{id:95, title:"Angreji Beat", artist:"Honey Singh", file:"assets/songs/Angreji Beat.mp3", cover:"assets/covers/Angreji Beat.jpg"},
{id:96, title:"Amplifier", artist:"Imran Khan", file:"assets/songs/Amplifier.mp3", cover:"assets/covers/Amplifier.jpg"},
{id:97, title:"Satisfya", artist:"Imran Khan", file:"assets/songs/Satisfya.mp3", cover:"assets/covers/Satisfya.jpg"},
{id:98, title:"On My Way", artist:"Alan Walker", file:"assets/songs/On My Way.mp3", cover:"assets/covers/On My Way.jpg"},
{id:99, title:"Faded", artist:"Alan Walker", file:"assets/songs/Faded.mp3", cover:"assets/covers/Faded.jpg"},
{id:100, title:"Heat Waves", artist:"Glass Animals", file:"assets/songs/Heat Waves.mp3", cover:"assets/covers/Heat Waves.jpg"},

// ... continue similarly up to 100 real songs
];
let current = -1;
let history = [];
let repeat = false;

const progressContainer = document.getElementById('progress-container');
const progressBar = document.getElementById('progress-bar');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');
const audio = document.getElementById('audio');

// Renamed 'cover' to 'coverElement' for clarity in JS, but keeping the ID 'cover' in HTML
const coverElement = document.getElementById('cover'); 
const nowTitle = document.getElementById('nowTitle');
const nowArtist = document.getElementById('nowArtist');
const playlistEl = document.getElementById('playlist');
const historyEl = document.getElementById('history');
const playBtn = document.getElementById('play');
const shuffleBtn = document.getElementById('shuffle');
const repeatBtn = document.getElementById('repeat');




// ---------------- RENDER PLAYLIST ----------------
function renderPlaylist() {
  playlistEl.innerHTML = "";
  songs.forEach((song, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div class="song-cover"><img src="${song.cover}" alt="${song.title}"></div>
      <div class="song-meta">
        <strong>${song.title}</strong>
        <span>${song.artist}</span>
      </div>
      <div class="play-actions">
        <button onclick="playSong(${index})">Play</button>
      </div>`;
    playlistEl.appendChild(li);
  });
}
renderPlaylist();

// ---------------- PLAY SONG ----------------
function playSong(index) {
  const song = songs[index];
  current = index;
  audio.src = song.file;
  audio.play();
  coverElement.innerHTML = `<img src="${song.cover}" alt="${song.title}" class="main-cover">`;

  nowTitle.innerText = song.title;
  nowArtist.innerText = song.artist;
  playBtn.textContent = "Pause";
  addToHistory(song);
}

// ---------------- HISTORY ----------------
function addToHistory(song) {
  history.unshift(song);
  if (history.length > 10) history.pop();
  // We call renderHistory only when the tab is clicked, not every time a song plays.
  // renderHistory(); 
}

// Updated renderHistory to include images and handle "No songs" state
function renderHistory() {
  historyEl.innerHTML = "";
  if (history.length === 0) {
    historyEl.innerHTML = "<li>No songs played yet.</li>";
    return;
  }

  // Iterate over history array to create list items with covers
  history.forEach((song) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <img src="${song.cover}" alt="${song.title}" style="width:40px;height:40px;border-radius:8px;margin-right:10px;vertical-align:middle;">
      <strong>${song.title}</strong> – ${song.artist}
    `;
    historyEl.appendChild(li);
  });
}

// ---------------- CONTROLS ----------------
playBtn.addEventListener("click", () => {
  if (audio.src === "" && songs.length > 0) {
    playSong(0);
  } else if (audio.paused) {
    audio.play();
    playBtn.textContent = "Pause";
  } else {
    audio.pause();
    playBtn.textContent = "Play";
  }
});

document.getElementById("next").addEventListener("click", nextSong);
document.getElementById("prev").addEventListener("click", prevSong);
shuffleBtn.addEventListener("click", shufflePlay);
repeatBtn.addEventListener("click", () => {
  repeat = !repeat;
  repeatBtn.style.background = repeat ? "rgba(255,255,255,0.2)" : "var(--glass)";
});

audio.addEventListener("ended", () => {
  if (repeat) playSong(current);
  else nextSong();
});

// Update the progress bar and time display as the song plays
audio.addEventListener('timeupdate', updateProgress);

// Allows user to click on the bar to seek
progressContainer.addEventListener('click', setProgress);

function nextSong() {
  if (current < songs.length - 1) playSong(current + 1);
  else playSong(0);
}
function prevSong() {
  if (current > 0) playSong(current - 1);
  else playSong(songs.length - 1);
}
function shufflePlay() {
  const randomIndex = Math.floor(Math.random() * songs.length);
  playSong(randomIndex);
}
// Helper function to format seconds into m:ss format
function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
}

// Update the progress bar and time displays
function updateProgress() {
  const duration = audio.duration;
  const currentTime = audio.currentTime;
  if (duration) {
    const progressPercent = (currentTime / duration) * 100;
    progressBar.style.width = `${progressPercent}%`;
    currentTimeEl.textContent = formatTime(currentTime);
    // Only set duration once the metadata is loaded
    if (durationEl.textContent === '0:00') {
        durationEl.textContent = formatTime(duration);
    }
  }
}

// Seek to a new position in the song
function setProgress(e) {
  const width = this.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;
  audio.currentTime = (clickX / width) * duration;
}


// ---------------- TABS (FIXED LOGIC) ----------------
const tabButtons = document.querySelectorAll(".tab-btn");
const playlistTab = document.getElementById("playlistTab");
const historyTab = document.getElementById("historyTab");

tabButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    // 1. Update button styling
    tabButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const tab = btn.dataset.tab;

    // 2. Explicitly control tab body visibility (Fixes the history button issue)
    if (tab === "playlist") {
      playlistTab.classList.remove("hidden");
      historyTab.classList.add("hidden");
    } else if (tab === "history") {
      historyTab.classList.remove("hidden");
      playlistTab.classList.add("hidden");
      renderHistory(); // Ensure history is updated when opened
    }
  });
});