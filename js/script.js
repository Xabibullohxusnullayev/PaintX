// Global variables
const canvas = document.querySelector("canvas"),
 toolBtns = document.querySelectorAll(".tool"),
 fill_color = document.querySelector("#fill-color"),
 sizeSlider = document.querySelector("#size-slider"),
 colorBtns = document.querySelectorAll(".colors .option"),
 colorPicker = document.querySelector("#color-picker"),
 clearCanvasBtn = document.querySelector(".clear-canvas"),
 saveImgBtn = document.querySelector(".save-img")

//  Variables with default values
let ctx = canvas.getContext("2d"),
    isDrawing = false,
    brushWidth = 5,
    selectedTool = "brush",
    prevMouseX, 
    prevMouseY,
    snapshot,
    selectedColor = "#000"

    // set canvas background 
    const setCanvasBg = ()=>{
        ctx.fillStyle = "#fff"
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        ctx.fillStyle = selectedColor
    }

// set canvas width/height
window.addEventListener("load", ()=>{
    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight
    setCanvasBg()
})
// start drawing
const startDraw = e=>{
    isDrawing = true
    prevMouseX = e.offsetX
    prevMouseY = e.offsetY
    ctx.beginPath()
    ctx.strokeStyle = selectedColor
    ctx.fillStyle = selectedColor
    ctx.lineWidth = brushWidth
    snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height)
    console.log(snapshot);  
    
}
// draw rectangle 
const drawRectengle = e =>{
    fill_color.checked ? 
    ctx.fillRect(e.offsetX, e.offsetY, prevMouseX - e.offsetX, prevMouseY - e.offsetY):
    ctx.strokeRect(e.offsetX, e.offsetY, prevMouseX - e.offsetX, prevMouseY - e.offsetY)
    
}
// draw circle
const drawCircle = e =>{
    ctx.beginPath()
    const radius = Math.sqrt(Math.pow(prevMouseX - e.offsetX, 2)) + Math.pow(prevMouseY - e.offsetY, 2)
    ctx.arc(prevMouseX, prevMouseY, radius, 50, 0, 2 * Math.PI)
    fill_color.checked ? ctx.fill() : ctx.stroke()
    ctx.stroke()
}
// draw triangle
const drawTriangle = e =>{
    ctx.beginPath()
    ctx.moveTo(prevMouseX, prevMouseY)
    ctx.lineTo(e.offsetX, e.offsetY)
    ctx.lineTo(prevMouseX * 2 - e.offsetX, e.offsetY)
    ctx.closePath()
    fill_color.checked ? ctx.fill() : ctx.stroke()
}
// drawing
const drawing = (e) => {
    if (!isDrawing) return
    ctx.putImageData(snapshot, 0, 0)
    switch (selectedTool) {
        case "brush":
            ctx.lineTo(e.offsetX, e.offsetY)
            ctx.stroke()
            break;
            case "rectangle":
                drawRectengle(e)
                break;
                case "circle":
                    drawCircle(e)
                    break;
                    case "triangle":
                        drawTriangle(e)
                        break;
                        case "eraser":
                            ctx.strokeStyle = "#fff"
                            ctx.lineTo(e.offsetX, e.offsetY)
                            ctx.stroke()
                            break;
        default:
            break;
    }
   
}
// tools btn and set to variables selectedTool
toolBtns.forEach(btn =>{
    btn.addEventListener("click", ()=>{
        document.querySelector(".options .active").classList.remove("active")
        btn.classList.add("active")
        selectedTool = btn.id
        console.log(btn);
    })
})
// change brush size
sizeSlider.addEventListener("change", ()=> brushWidth = sizeSlider.value)

// Set color to shapes
colorBtns.forEach(btn=>{
    btn.addEventListener("click", (event)=>{
        document.querySelector(".options .selected").classList.remove("selected")
        btn.classList.add("selected")
        const bgColor = window.getComputedStyle(btn).getPropertyValue("background-color")
        selectedColor = bgColor
    })
})
// set Color from color picker
colorPicker.addEventListener("change",()=>{
    colorPicker.parentElement.style.background = colorPicker.value
    colorPicker.parentElement.click()
})
// stop drawing
const stopDraw = ()=>{
    isDrawing =false
}

// clear canvas
clearCanvasBtn.addEventListener("click", ()=>{
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    setCanvasBg()
})

// save image
saveImgBtn.addEventListener("click", ()=>{
    const link = document.createElement("a")
    link.download = `Xabibulloh-paintX${Date.now()}.jpg`
    link.href = canvas.toDataURL()
    link.click()
})
canvas.addEventListener("mousedown", startDraw)
canvas.addEventListener("mousemove", drawing)
canvas.addEventListener("mouseup", stopDraw)