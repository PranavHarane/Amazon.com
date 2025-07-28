let currColor = document.querySelector("#current-color");
let colorOptions = document.querySelectorAll(".color-option");
let currSize = document.querySelector("#current-size");
let sizeOptions = document.querySelectorAll(".size-option");
let currStyle = document.querySelector("#current-style");
let styleOptions = document.querySelectorAll(".style-option");

let defaultColor = currColor.innerText;
colorOptions.forEach((coloroption) => {
    coloroption.addEventListener("mouseenter" , (e) => {
        currColor.innerText = coloroption.innerText;
        coloroption.style.border = "2px solid blue";
    });
    coloroption.addEventListener("mouseleave" , (e) => {
        currColor.innerText = defaultColor;
        coloroption.style.border = "2px solid grey";
    });
    coloroption.addEventListener("dblclick" , (e) => {
        currColor.innerText = coloroption.innerText;
    });
});


let defaultSize = currSize.innerText;
sizeOptions.forEach((sizeoption) => {
    sizeoption.addEventListener("mouseenter" , (e) => {
        currSize.innerText = sizeoption.innerText;
        sizeoption.style.border = "2px solid blue";
    });
    sizeoption.addEventListener("mouseleave" , (e) => {
        currSize.innerText = defaultSize;
        sizeoption.style.border = "2px dotted black";
    });
    sizeoption.addEventListener("click" , (e) => {
        currSize.innerText = sizeoption.innerText;
    });
});


let defaultStyle = currStyle.innerText;
styleOptions.forEach((styleoption) => {
    styleoption.addEventListener("mouseenter" , (e) => {
        currStyle.innerText = styleoption.innerText;
        styleoption.style.border = "2px solid blue";
    });
    styleoption.addEventListener("mouseleave" , (e) => {
        currStyle.innerText = defaultStyle;
        styleoption.style.border = "2px dotted black";
    });
    styleoption.addEventListener("click" , (e) => {
        currStyle.innerText = styleoption.innerText;
    });
});

