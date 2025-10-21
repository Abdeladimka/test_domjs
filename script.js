let element = document.getElementById("prnc");

let h1 = document.createElement("h1");

h1.textContent = "Welcome to Glow Studio";
h1.style.background = "lightblue";
h1.style.borderBottom = "2px solid black";
element.appendChild(h1);

let h2 = document.createElement("h2");

h2.textContent = "Design that speacks";
h2.style.background = "#606c38";
h2.style.borderBottom = "2px solid black";
element.appendChild(h2);

let p = document.createElement("p");

p.textContent = "We create beautiful, colorful, and modern interfaces using only JavaScript DOM manipulation";
p.style.background = "#ccd5ae";
p.style.border = "1px solid #74776aff";
element.appendChild(p);

let image = document.createElement("img");

image.setAttribute("src", "./image.jpg");
image.style.width = "30%";

element.appendChild(image);

let h3 = document.createElement("h3");

h3.textContent = "Our projects";
h3.style.background = "beige";
h3.style.borderBottom ="1px solid #d6ccc2"
element.appendChild(h3);


let ul = document.createElement("ul");
ul.style.background = "orange";
ul.style.borderRadius = "5px"
ul.style.padding = "10px 30px 10px"

let li1 = document.createElement("li");
let li2 = document.createElement("li");
let li3 = document.createElement("li");


li1.textContent = "Project Nova";
li2.textContent = "Studio Flow";
li3.textContent = "Minimal Lab";


ul.appendChild(li1);
ul.appendChild(li2);
ul.appendChild(li3);

element.appendChild(ul);

let button = document.createElement("button");
button.textContent = "See Portfolio";
button.style.background = "#c1121f";
button.style.color = "white";
button.style.padding = "7px"
button.style.borderRadius = "7px"
element.appendChild(button);

let h5 = document.createElement("h5");
h5.textContent = "2025 AK Studio";
h5.style.background = "#fefae0"
h5.style.borderTop="2px solid #e09f3e"
element.appendChild(h5);