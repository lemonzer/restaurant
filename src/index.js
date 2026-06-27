import "./styles.css";
import { home } from "./home.js";
import { menu } from "./menu.js";
import { about } from "./about.js";

const buttons = document.querySelectorAll('button');



const content = document.getElementById("content");

home();

buttons.forEach(button => {
button.addEventListener("click", (event) => {
    if (event.target.id === 'menu') {
        content.replaceChildren();
        menu();
        
    } else if (event.target.id === 'about') {
        content.replaceChildren();
        about();
    } else {
        content.replaceChildren();
        home();
    }
    });
});
