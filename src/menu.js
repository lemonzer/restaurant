import hotdogImage from "./images/hotdog.jpg";
import friesImage from "./images/fries.jpg";
import drinksImage from "./images/drinks.jpg";

export const menu = (() => {
    const content = document.getElementById("content")

    const heading = document.createElement("h1");
    heading.textContent = "Menu";
    content.append(heading);

    const dataA = [
      { item: "Original Hot Dog", price: "$5" },
      { item: "Chili Dog", price: "$5" },
      { item: "Foot Long", price: "$7"},
    ];

    const tableA = document.createElement("table");
    const headersA = ["Item", "Price"];
    const headerRowA = document.createElement("tr");

    headersA.forEach(text => {
    const th = document.createElement("th");
    th.textContent = text;
    headerRowA.appendChild(th);
    });
    tableA.appendChild(headerRowA);

    dataA.forEach(item => {
      
      const row = document.createElement("tr");
      Object.values(item).forEach((data) => {
      const cell = document.createElement("td");
      cell.textContent = data;
      row.appendChild(cell);
      tableA.appendChild(row);
      });
      
      
    });

    content.appendChild(tableA);

    const hotdog = document.createElement("img");
      hotdog.src = hotdogImage;
      hotdog.classList.add("food")
      tableA.after(hotdog);


    const dataB = [
      { item: "Fries", price: "$3" },
      { item: "Chili Fries", price: "$4" },
      { item: "Onion Rings", price: "$5"},
    ];

    const tableB = document.createElement("table");
    const headersB = ["Item", "Price"];
    const headerRowB = document.createElement("tr");

    headersB.forEach(text => {
    const th = document.createElement("th");
    th.textContent = text;
    headerRowB.appendChild(th);
    });
    tableB.appendChild(headerRowB);

    dataB.forEach(item => {
      
      const row = document.createElement("tr");
      Object.values(item).forEach((data) => {
      const cell = document.createElement("td");
      cell.textContent = data;
      row.appendChild(cell);
      tableB.appendChild(row);
      });
      
      
    });

    content.appendChild(tableB);


    const fries = document.createElement("img");
      fries.src = friesImage;
      fries.classList.add("food")
      tableB.after(fries);


    const dataC = [
      { item: "Coke", price: "$1" },
      { item: "Lemonde", price: "$1" },
      { item: "Milk Shake", price: "$2"},
    ];

    const tableC = document.createElement("table");
    const headersC = ["Item", "Price"];
    const headerRowC = document.createElement("tr");

    headersC.forEach(text => {
    const th = document.createElement("th");
    th.textContent = text;
    headerRowC.appendChild(th);
    });
    tableC.appendChild(headerRowC);

    dataC.forEach(item => {
      
      const row = document.createElement("tr");
      Object.values(item).forEach((data) => {
      const cell = document.createElement("td");
      cell.textContent = data;
      row.appendChild(cell);
      tableC.appendChild(row);
      });
      
      
    });

    content.appendChild(tableC);


    const drinks = document.createElement("img");
      drinks.src = drinksImage;
      drinks.classList.add("food")
      tableC.after(drinks);

  });