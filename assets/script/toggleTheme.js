const dark = document.getElementsByClassName("moon")[0];
const light = document.getElementsByClassName("sun")[0];
const toggleBtn = document.getElementsByClassName("toggle_theme")[0];

let isDarkMode = false; 

toggleBtn.addEventListener("click", () => {
  if (isDarkMode) {

    light.style.visibility = "visible";
    light.style.opacity = "1";
    dark.style.visibility = "hidden";
    dark.style.opacity = "0";
    document.body.classList.remove("light");
  } else {

    light.style.visibility = "hidden";
    light.style.opacity = "0";
    dark.style.visibility = "visible";
    dark.style.opacity = "1";
    document.body.classList.add("light"); 
  }
  isDarkMode = !isDarkMode; 
});