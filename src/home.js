// home.js
import restaurantImage from "./images/restaurant.jpg";
export const home = (() => {
  const content = document.getElementById("content")

  const heading = document.createElement("h1");
  heading.textContent = "Welcome!";
  content.append(heading);

  const intro = document.createElement("p");
  intro.textContent = "It's tasty, quick, and easy!";
  content.append(intro);

  const hoursHeading = document.createElement("h3");
  hoursHeading.textContent = "Business Hours";
  content.append(hoursHeading);

  const hoursList = document.createElement("ul");
  let hoursData = [
            'Monday-Friday 9:00am to 10:00pm',
            'Saturday 9:00am to 9:00pm',
            'Sunday Closed'
          ];
  hoursData.forEach((item) => {
    let li = document.createElement("li");
    li.innerText = item;
    hoursList.appendChild(li);
  })      
  content.append(hoursList);

   const locationHeading = document.createElement("h3");
  locationHeading.textContent = "Location";
  content.append(locationHeading);

  const address = document.createElement("p");
  address.textContent = "141 Lower St. Manhatten New York, 29812";
  content.append(address);

  const restaurant = document.createElement("img");
  restaurant.src = restaurantImage;
  restaurant.classList.add("restaurant");
  address.after(restaurant);
  
  
});

