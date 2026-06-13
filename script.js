// Mock Data for Audiobooks
const defaultBooks = [
    {
        title: "Koinot sirlari",
        author: "Stiven Xoking",
        cover: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=500&q=80",
        audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    },
    {
        title: "Samaradorlik",
        author: "Alisher Isaev",
        cover: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=500&q=80",
        audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
    },
    {
        title: "Tarix guvoh",
        author: "O'tkir Hoshimov",
        cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500&q=80",
        audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
    },
    {
        title: "Boy ota, kambag'al ota",
        author: "Robert Kiyosaki",
        cover: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=500&q=80",
        audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
    },
    {
        title: "Atomic Habits",
        author: "James Clear",
        cover: "https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?w=500&q=80",
        audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
    }
];

const bookGrid = document.getElementById('book-grid');
const audioEl = document.getElementById('audio-element');
const btnPlay = document.getElementById('btn-play');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const progressBar = document.getElementById('progress-bar');
const progress = document.getElementById('progress');
const timeCurrent = document.getElementById('time-current');
const timeTotal = document.getElementById('time-total');
const volumeSlider = document.getElementById('volume-slider');

const playerCover = document.getElementById('player-cover');
const playerTitle = document.getElementById('player-title');
const playerAuthor = document.getElementById('player-author');

let currentBookIndex = -1;
let isPlaying = false;
let appBooks = []; // Will hold books loaded from DB

async function initApp() {
    const existingBooks = await getAllBooks();
    if (existingBooks.length === 0) {
        // Insert default books into DB
        for (let b of defaultBooks) {
            await addBook(b);
        }
    }
    
    appBooks = await getAllBooks();
    renderBooks();
}

function renderBooks() {
    bookGrid.innerHTML = '';
    appBooks.forEach((book, index) => {
        let coverUrl = 'https://via.placeholder.com/60';
        if (book.coverBlob) {
            coverUrl = URL.createObjectURL(book.coverBlob);
        } else if (book.cover) {
            coverUrl = book.cover;
        }

        const card = document.createElement('div');
        card.classList.add('book-card');
        card.innerHTML = `
            <div class="cover-wrapper">
                <img src="${coverUrl}" alt="${book.title}">
                <div class="play-hover">
                    <i class="fas fa-play"></i>
                </div>
            </div>
            <div class="book-title">${book.title}</div>
            <div class="book-author">${book.author}</div>
        `;
        card.addEventListener('click', () => loadAndPlayBook(index));
        bookGrid.appendChild(card);
    });
}

function loadAndPlayBook(index) {
    currentBookIndex = index;
    const book = appBooks[index];
    
    let coverUrl = 'https://via.placeholder.com/60';
    if (book.coverBlob) {
        coverUrl = URL.createObjectURL(book.coverBlob);
    } else if (book.cover) {
        coverUrl = book.cover;
    }

    let audioUrl = '';
    if (book.audioBlob) {
        audioUrl = URL.createObjectURL(book.audioBlob);
    } else if (book.audioSrc) {
        audioUrl = book.audioSrc;
    }

    playerCover.src = coverUrl;
    playerCover.classList.remove('hidden');
    playerTitle.textContent = book.title;
    playerAuthor.textContent = book.author;
    
    audioEl.src = audioUrl;
    playAudio();
}

function playAudio() {
    audioEl.play();
    isPlaying = true;
    btnPlay.innerHTML = '<i class="fas fa-pause"></i>';
}

function pauseAudio() {
    audioEl.pause();
    isPlaying = false;
    btnPlay.innerHTML = '<i class="fas fa-play"></i>';
}

btnPlay.addEventListener('click', () => {
    if (currentBookIndex === -1) {
        // If nothing selected, play first
        if(appBooks.length > 0) loadAndPlayBook(0);
        return;
    }
    
    if (isPlaying) pauseAudio();
    else playAudio();
});

btnNext.addEventListener('click', () => {
    if (currentBookIndex < appBooks.length - 1) {
        loadAndPlayBook(currentBookIndex + 1);
    } else {
        loadAndPlayBook(0);
    }
});

btnPrev.addEventListener('click', () => {
    if (currentBookIndex > 0) {
        loadAndPlayBook(currentBookIndex - 1);
    } else {
        loadAndPlayBook(appBooks.length - 1);
    }
});

// Update Progress
audioEl.addEventListener('timeupdate', updateProgress);

function updateProgress(e) {
    const { duration, currentTime } = e.srcElement;
    
    // Update progress bar width
    if (duration) {
        const progressPercent = (currentTime / duration) * 100;
        progress.style.width = `${progressPercent}%`;
    }

    // Update time text
    timeCurrent.textContent = formatTime(currentTime);
    if(duration) {
        timeTotal.textContent = formatTime(duration);
    }
}

// Click on progress bar
progressBar.addEventListener('click', setProgress);

function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audioEl.duration;

    if (duration) {
        audioEl.currentTime = (clickX / width) * duration;
    }
}

// Volume
volumeSlider.addEventListener('input', (e) => {
    audioEl.volume = e.target.value;
});

// Audio ended -> next track
audioEl.addEventListener('ended', () => {
    btnNext.click();
});

// Format time
function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

// Start
initApp();
