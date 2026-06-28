// DOM元素
const seaBg = document.getElementById("seaBg");
const creaturesLayer = document.querySelector(".sea-creatures-layer");
const audioPlayer = document.getElementById("audioPlayer");
const mainCover = document.getElementById("mainCover");
const leftSongName = document.getElementById("leftSongName");
const leftArtist = document.getElementById("leftArtist");
const rightSongName = document.getElementById("rightSongName");
const rightArtist = document.getElementById("rightArtist");
const songInfoText = document.getElementById("songInfoText");
const coverUpload = document.getElementById("coverUpload");
const musicUpload = document.getElementById("musicUpload");
const mainPlayBtn = document.getElementById("mainPlayBtn");
const floatPlayBtn = document.getElementById("floatPlayBtn");
const progressSlider = document.getElementById("progressSlider");
const currentTimeEl = document.getElementById("currentTime");
const totalTimeEl = document.getElementById("totalTime");
const loopBtn = document.getElementById("loopBtn");
const fullScreenBtn = document.getElementById("fullScreenBtn");
const floatWin = document.getElementById("floatWin");
const floatToggleBtn = document.getElementById("floatToggleBtn");
const floatFullBtn = document.getElementById("floatFullBtn");

// 循环模式：0=列表循环，1=单曲循环，2=随机
let loopMode = 0;

// ========== 生成纯CSS海洋生物，无需外部图片 ==========
function createSeaCreatures() {
    // 1. 巨型鲲
    const kun = document.createElement("div");
    kun.className = "kun";
    kun.innerHTML = `<span></span>`;
    kun.style.animation = "kun-glide 40s linear infinite";
    creaturesLayer.appendChild(kun);

    // 2. 底部珊瑚
    for(let i=0; i<8; i++) {
        const coral = document.createElement("div");
        coral.className = "coral";
        coral.innerHTML = `<span></span>`;
        coral.style.left = `${Math.random()*92}%`;
        coral.style.transform = `scale(${0.7 + Math.random()*0.6})`;
        creaturesLayer.appendChild(coral);
    }

    // 3. 鱼群（鱼头朝右，从右向左游动）
    for(let i=0; i<20; i++) {
        const fish = document.createElement("div");
        fish.className = "fish";
        fish.innerHTML = `<span></span>`;
        fish.style.top = `${Math.random()*100}%`;
        fish.style.transform = `scaleX(-1) scale(${0.6 + Math.random()*0.7})`;
        fish.style.animation = `swim-fish ${12 + Math.random()*20}s linear infinite`;
        fish.style.animationDelay = `${Math.random()*15}s`;
        creaturesLayer.appendChild(fish);
    }
}
createSeaCreatures();

// ========== 本地封面上传 ==========
coverUpload.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if(!file) return;
    const url = URL.createObjectURL(file);
    mainCover.src = url;
})

// ========== 本地MP3上传 ==========
musicUpload.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if(!file) return;
    const url = URL.createObjectURL(file);
    audioPlayer.src = url;
    const fileName = file.name.replace(/\.mp3$/i, "");
    leftSongName.innerText = fileName;
    rightSongName.innerText = fileName;
    leftArtist.innerText = "本地上传";
    rightArtist.innerText = "本地上传";
    songInfoText.innerText = "本地上传音频，无制作信息";
    audioPlayer.load();
})

// ========== 播放/暂停 ==========
function togglePlay() {
    if(audioPlayer.paused) {
        audioPlayer.play();
        mainPlayBtn.innerText = "⏸";
        floatPlayBtn.innerText = "⏸";
    } else {
        audioPlayer.pause();
        mainPlayBtn.innerText = "▶";
        floatPlayBtn.innerText = "▶";
    }
}
mainPlayBtn.addEventListener("click", togglePlay);
floatPlayBtn.addEventListener("click", togglePlay);

// ========== 时间格式化 ==========
function formatTime(sec) {
    if(isNaN(sec)) return "00:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
}
audioPlayer.addEventListener("timeupdate", () => {
    const per = (audioPlayer.currentTime / audioPlayer.duration) * 100;
    progressSlider.value = per || 0;
    currentTimeEl.innerText = formatTime(audioPlayer.currentTime);
})
audioPlayer.addEventListener("loadedmetadata", () => {
    totalTimeEl.innerText = formatTime(audioPlayer.duration);
})
progressSlider.addEventListener("input", () => {
    const targetTime = (progressSlider.value / 100) * audioPlayer.duration;
    audioPlayer.currentTime = targetTime;
})

// ========== 循环模式切换 ==========
loopBtn.addEventListener("click", () => {
    loopMode = (loopMode + 1) % 3;
    switch(loopMode) {
        case 0:
            loopBtn.innerText = "🔁";
            loopBtn.title = "列表循环";
            audioPlayer.loop = false;
            break;
        case 1:
            loopBtn.innerText = "🔂";
            loopBtn.title = "单曲循环";
            audioPlayer.loop = true;
            break;
        case 2:
            loopBtn.innerText = "🔀";
            loopBtn.title = "随机播放";
            audioPlayer.loop = false;
            break;
    }
})
audioPlayer.addEventListener("ended", () => {
    if(loopMode === 1) return;
    audioPlayer.currentTime = 0;
    audioPlayer.play();
})

// ========== 全屏 ==========
function toggleFullScreen() {
    if(!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
    } else {
        document.exitFullscreen();
    }
}
fullScreenBtn.addEventListener("click", toggleFullScreen);
floatFullBtn.addEventListener("click", toggleFullScreen);

// ========== 悬浮窗折叠 ==========
floatToggleBtn.addEventListener("click", () => {
    floatWin.classList.toggle("close");
    floatToggleBtn.innerText = floatWin.classList.contains("close") ? "展开" : "收起";
})

// 上一首/下一首（单预设仅重置播放）
document.querySelector(".btn-next").addEventListener("click", () => {
    audioPlayer.currentTime = 0;
    audioPlayer.play();
    mainPlayBtn.innerText = "⏸";
    floatPlayBtn.innerText = "⏸";
})
document.querySelector(".btn-prev").addEventListener("click", () => {
    audioPlayer.currentTime = 0;
    audioPlayer.play();
    mainPlayBtn.innerText = "⏸";
    floatPlayBtn.innerText = "⏸";
})

