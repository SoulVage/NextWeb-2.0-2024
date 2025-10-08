        const langBtn = document.getElementsByClassName("switch_lang")[0];
        let LangOpen = false; 
        
        langBtn.addEventListener("click", () => {
            const langOptions = document.getElementsByClassName("lang_options")[0]; 
        
            if (!LangOpen) {
                langOptions.style.visibility = "visible";
                langOptions.style.opacity = "1";
                langOptions.style.bottom = "-190px"; 
            } else {
                langOptions.style.visibility = "hidden";
                langOptions.style.opacity = "0";
                langOptions.style.bottom = "-175px"; 
            }
        
            LangOpen = !LangOpen; 
        });
        