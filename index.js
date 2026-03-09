const secondHand = document.querySelector(".second-hand")
const minuteHand = document.querySelector(".minute-hand")
const hourHand = document.querySelector(".hour-hand")

function setClock(){

  const now = new Date()

  const seconds = now.getSeconds()
  const secondsDegrees = seconds * 6
  secondHand.style.transform = `rotate(${secondsDegrees}deg)`

  const minutes = now.getMinutes()
  const minutesDegrees = minutes * 6
  minuteHand.style.transform = `rotate(${minutesDegrees}deg)`

  const hours = now.getHours()
  const hoursDegrees = hours * 30
  hourHand.style.transform = `rotate(${hoursDegrees}deg)`

}

setInterval(setClock,1000)































// function playSound(event){

//   const audio = document.querySelector(`audio[data-key="${event.keyCode}"]`)
//   const key = document.querySelector(`.key[data-key="${event.keyCode}"]`)

//   if(!audio) return

//   audio.currentTime = 0
//   audio.play()

//   key.classList.add("playing")

// }

// window.addEventListener("keydown", playSound)

// function removeTransition(event){

//   if(event.propertyName !== "transform") return 
//     this.classList.remove("playing")
// }

// const keys = document.querySelectorAll(".key")
// keys.forEach(key => key.addEventListener("transitionend", removeTransition))    