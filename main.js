// 顯示現在時間
function showTime() {
  var text = document.getElementById("timeText");
  text.innerHTML = "現在時間：" + Date();
}

// 隱藏學歷
function hideEdu() {
  var card = document.getElementById("eduCard");
  card.style.display = "none";
}

// 顯示學歷
function showEdu() {
  var card = document.getElementById("eduCard");
  card.style.display = "block";
}
