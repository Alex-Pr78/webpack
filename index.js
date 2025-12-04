import "./style.css"
import MY_IMAGE from "./JavaScript_logo.svg.png"

const title = document.createElement('h1')
title.textContent = 'Hello JavaScript!'

const img = document.createElement('img')
img.src = MY_IMAGE
document.body.append(title, img)


console.log('Hello World!');