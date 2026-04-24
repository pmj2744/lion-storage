function saveLocal() {
  localStorage.setItem("name", "박민지");
  localStorage.setItem("part", "Frontend");
  message.textContent = "localStorage 저장 완료!";
}

function saveSession() {
  sessionStorage.setItem("name", "박민지");
  sessionStorage.setItem("part", "Frontend");
  message.textContent = "sessionStorage 저장 완료!";
}