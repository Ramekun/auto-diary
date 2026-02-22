/* ===== メモ保存 ===== */
function saveMemo() {
  const memo = document.getElementById("memo").value;
  const selectedDate = document.getElementById("datePicker").value;
  if (!selectedDate) { alert("日付を選択してください"); return; }
  localStorage.setItem(selectedDate, memo);
  generateCalendar();
  alert("保存しました");
}

function loadMemo() {
  const selectedDate = document.getElementById("datePicker").value;
  document.getElementById("memo").value = localStorage.getItem(selectedDate) || "";
}

/* ===== カレンダー生成 ===== */
function generateCalendar() {
  const calendar = document.getElementById("calendar");
  calendar.innerHTML = "";
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const lastDay = new Date(year, month + 1, 0).getDate();

  for (let day = 1; day <= lastDay; day++) {
    const dateStr = `${year}-${String(month+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
    const button = document.createElement("button");
    button.textContent = day;

    if (localStorage.getItem(dateStr)) button.style.backgroundColor = "lightgreen";

    button.onclick = () => {
      document.getElementById("datePicker").value = dateStr;
      loadMemo();
    };
    calendar.appendChild(button);
  }
}

/* ===== 今日に戻る ===== */
function goToday() {
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
  document.getElementById("datePicker").value = today;
  loadMemo();
}

/* ===== 音声文字起こし ===== */
let recognition;
if ('webkitSpeechRecognition' in window) {
  recognition = new webkitSpeechRecognition();
  recognition.lang = 'ja-JP';
  recognition.continuous = true;
  recognition.interimResults = true;

  recognition.onresult = (event) => {
    let transcript = '';
    for (let i = event.resultIndex; i < event.results.length; i++) {
      transcript += event.results[i][0].transcript;
    }
    document.getElementById("memo").value = transcript;
    document.getElementById("charCount").textContent = transcript.length + "文字";
  };

  recognition.onerror = (event) => console.error(event.error);
}

document.getElementById("startSpeech").onclick = () => { if(recognition) recognition.start(); };
document.getElementById("stopSpeech").onclick = () => { if(recognition) recognition.stop(); };

/* ===== 初期化 ===== */
window.onload = () => {
  goToday();
  generateCalendar();
  document.getElementById("datePicker").addEventListener("change", loadMemo);
};