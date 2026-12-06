const btnDark = document.getElementById("btnDark");
const btnLight = document.getElementById("btnLight");

btnDark.addEventListener("click", () => {
  document.body.classList.add("dark");
});

btnLight.addEventListener("click", () => {
  document.body.classList.remove("dark");
});

btnLight.addEventListener("mouseover", () => {
  btnLight.classList.add("tidak-bisa");

  setTimeout(() => {
    btnLight.classList.remove("tidak-bisa");
  }, 1000);
});
