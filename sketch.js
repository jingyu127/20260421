let video;

function setup() {
  // 產生一個全螢幕的畫布
  createCanvas(windowWidth, windowHeight);
  
  // 擷取攝影機影像
  video = createCapture(VIDEO);
  
  // 隱藏預設產生的 HTML 影片元件，只在畫布上繪製
  video.hide();
}

function draw() {
  // 設定背景顏色為 e7c6ff
  background('#e7c6ff');
  
  // 計算影像顯示的尺寸 (畫布寬高的 60%)
  let vW = width * 0.6;
  let vH = height * 0.6;
  
  // 計算置中的座標位置
  let x = (width - vW) / 2;
  let y = (height - vH) / 2;
  
  // 繪製影像到畫布中間
  image(video, x, y, vW, vH);
}

// 當視窗大小改變時，自動調整畫布大小以維持全螢幕
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}