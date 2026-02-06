const envelope = document.querySelector('.envelope');
const heartSeal = document.querySelector('.heart-seal');
let timeoutId;

// --- 音訊播放控制 ---
    // 您的音訊播放邏輯寫得很好，我們直接沿用並稍作整理
    const bgmAudio = document.getElementById('bgm');

    function playMusic() {
        // 嘗試播放音樂
        const playPromise = bgmAudio.play();

        if (playPromise !== undefined) {
            playPromise.then(() => {
                // 自動播放成功
                console.log("背景音樂已開始播放。");
            }).catch(error => {
                // 自動播放被阻擋
                console.warn("自動播放被阻擋，需要使用者互動。", error);
                // 顯示一個提示，讓使用者知道要點擊
                // 可以在網頁上新增一個更明顯的提示元素
                document.body.addEventListener('click', playMusicOnClick, { once: true });
            });
        }
    }

    function playMusicOnClick() {
        bgmAudio.play().then(() => {
            console.log("使用者點擊後，音樂已播放。");
        }).catch(error => {
            console.error("在點擊後播放音樂仍然失敗:", error);
        });
    }

    // 頁面載入後就嘗試播放音樂
    playMusic();