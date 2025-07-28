
const elements = document.querySelectorAll(".input-box");

let defaultbg ;
let defaultbrd ;

elements.forEach((element) => {
    defaultbg = element.style.backgroundColor;
    defaultbrd = element.style.border;
    element.addEventListener("mouseenter" , (e)=> {
        element.style.backgroundColor = "rgb(248, 248, 248)";
        element.style.border = "3px solid rgb(149, 234, 253)";
    });
});

elements.forEach((element) => {
    element.addEventListener("mouseleave" , (e)=> {
        element.style.backgroundColor = defaultbg;
        element.style.border = defaultbrd;
    });
});