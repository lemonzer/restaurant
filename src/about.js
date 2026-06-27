// about.js
import kitchenImage from "./images/kitchen.jpg";
export const about = (() => {
  const content = document.getElementById("content")

  const heading = document.createElement("h1");
  heading.textContent = "About";
  content.append(heading);

  const intro = document.createElement("p");
  intro.textContent = "Hot Dog Huts have been in business serving our community since 1990.";
  content.append(intro);


  const kitchen = document.createElement("img");
  kitchen.src = kitchenImage;
  kitchen.classList.add("restaurant");
  intro.after(kitchen);
  
  
});