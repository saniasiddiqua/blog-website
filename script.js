const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if(menuBtn){
    menuBtn.addEventListener("click", () =>{
        navLinks.classList.toggle("show");
    });
}

const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".card");

if(searchInput){

    searchInput.addEventListener("keyup", ()=>{

        const value = searchInput.value.toLowerCase();

        cards.forEach((card)=>{

            const title = card.querySelector("h2").textContent.toLowerCase();

            if(title.includes(value)){
                card.style.display="block";
            }else{
                card.style.display="none";
            }

        });

    });

}
const themeBtn = document.getElementById("themeBtn");

if(themeBtn){

    themeBtn.addEventListener("click", ()=>{

        document.body.classList.toggle("dark");

        if(document.body.classList.contains("dark")){
            themeBtn.textContent="☀️";
        }else{
            themeBtn.textContent="🌙";
        }

    });

}