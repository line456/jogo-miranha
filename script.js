const background = document.querySelector (".plano_fundo");
const backgrounds = [
    "./maps/map-01.gif",
    "./maps/map-02.gif", 
    "./maps/map-03.gif"
]
const random = Math.floor(Math.random()* backgrounds.length)
background.src = backgrounds[random]

const position = {
    top: 600, 
    left: 0 
}
const Character = document.querySelector(".personagem")

function Move (top,left){
    Character.style.top = top + "px";
    Character.style.left = left + "px"

}

document.addEventListener('keydown',(event) =>{
   if(event.key == "ArrowLeft"){
      position.left -= 10
      Character.src = "./hero/walk.gif"
   }
   else if (event.key == "ArrowRight"){
       position.left += 10
       Character.src = "./hero/walk.gif"
    }

   Move(position.top,position.left)
})


