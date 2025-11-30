let spriteSheet;
let animation = [];
const frameWidth = 44.58; // 根據 535px / 12 張圖計算
const frameHeight = 40;
const numFrames = 12;

let song;
let amp;
let animationFrame = 0; // 用來取代 frameCount 控制動畫

function preload() {
  // 預先載入圖片精靈檔案，請確保 'all.png' 檔案與 index.html 在同一個資料夾
  spriteSheet = loadImage('all.png');
  // 預先載入音樂檔案，請將 'music.mp3' 換成您的檔案名稱
  song = loadSound('music.mp3');
}

function setup() {
  // 建立一個填滿整個視窗的畫布
  createCanvas(windowWidth, windowHeight);

  // 從圖片精靈中切割出每一格動畫
  for (let i = 0; i < numFrames; i++) {
    let frame = spriteSheet.get(i * frameWidth, 0, frameWidth, frameHeight);
    animation.push(frame);
  }

  // 建立一個振幅分析器
  amp = new p5.Amplitude();
}

function draw() {
  // 設定背景顏色
  background('#f5ebe0');
  
  let frameIncrement;

  if (song.isPlaying()) {
    // 獲取當前的音量（振幅），範圍在 0 到 1 之間
    let level = amp.getLevel();

    // 將振幅大小對應到動畫的前進速度
    // 音量越大(level 越大)，frameIncrement 越大，動畫前進越快
    frameIncrement = map(level, 0, 0.5, 0.05, 0.5);
  } else {
    // 當音樂未播放時，給予一個固定的動畫速度
    frameIncrement = 0.05; // 將此數值調低，使動畫變慢
    
    // 顯示提示文字在動畫下方
    textAlign(CENTER, CENTER);
    textSize(20);
    text('點擊畫面播放音樂', width / 2, height / 2 + 100);
  }

  // 根據速度更新動畫影格
  animationFrame += frameIncrement;

  // 計算當前要顯示的動畫格
  let currentFrameIndex = floor(animationFrame) % animation.length;

  // 將放大後的動畫繪製在畫布正中央
  image(animation[currentFrameIndex], width / 2 - (frameWidth * 3) / 2, height / 2 - (frameHeight * 3) / 2, frameWidth * 3, frameHeight * 3);
}

// 當視窗大小改變時，自動調整畫布大小
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

// 當滑鼠點擊時，開始/暫停播放音樂
function mousePressed() {
  if (song.isPlaying()) {
    song.pause();
  } else {
    song.loop();
  }
}
