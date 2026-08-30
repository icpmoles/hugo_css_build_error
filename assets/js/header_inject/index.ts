import hugo from './resources/dark_hugo.png'
import evil_hugo from './resources/evil_hugo.png'

let image = new Image
image.src = hugo
document.body.appendChild(image)

let evil = new Image
evil.src = evil_hugo
evil.style.visibility = "hidden"
document.body.appendChild(evil)
