// resources.js - resources table built from an array, with search and filters (M3)

// 1) The data: an array of objects (one object per resource)
const RESOURCES = [
  { title: "MDN Web Docs", course: "Web Development", type: "Documentation", price: "Free", url: "https://developer.mozilla.org" },
  { title: "W3Schools tutorials", course: "Web Development", type: "Website", price: "Free", url: "https://www.w3schools.com" },
  { title: "freeCodeCamp", course: "Web Development", type: "Course", price: "Free", url: "https://www.freecodecamp.org" },
  { title: "Eloquent JavaScript (online book)", course: "Web Development", type: "Book", price: "Free", url: "https://eloquentjavascript.net" },
  { title: "Learn Java (dev.java)", course: "Java", type: "Website", price: "Free", url: "https://dev.java/learn/" },
  { title: "The Java Tutorials (Oracle)", course: "Java", type: "Documentation", price: "Free", url: "https://docs.oracle.com/javase/tutorial/" },
  { title: "Udemy programming courses (prices vary)", course: "Java", type: "Course", price: "Paid", url: "https://www.udemy.com" },
  { title: "The Python Tutorial", course: "Python", type: "Documentation", price: "Free", url: "https://docs.python.org/3/tutorial/" },
  { title: "Khan Academy Calculus 1", course: "Calculus", type: "Videos", price: "Free", url: "https://www.khanacademy.org/math/calculus-1" },
  { title: "Paul's Online Math Notes: Calculus I", course: "Calculus", type: "Website", price: "Free", url: "https://tutorial.math.lamar.edu/Classes/CalcI/CalcI.aspx" },
  { title: "Purdue Online Writing Lab", course: "English", type: "Website", price: "Free", url: "https://owl.purdue.edu" },
  { title: "Europass CV guidance", course: "CV and career", type: "Website", price: "Free", url: "https://europass.europa.eu" }
];

// 2) Pure function: does one resource match the chosen filters?
function resourceMatches(resource, filters) {
  const words = filters.search.trim().toLowerCase();
  const matchesText = resource.title.toLowerCase().indexOf(words) !== -1;
  const matchesCourse = filters.course === "all" || resource.course === filters.course;
  const matchesType = filters.type === "all" || resource.type === filters.type;
  const matchesPrice = filters.price === "all" || resource.price === filters.price;
  return matchesText && matchesCourse && matchesType && matchesPrice;
}

// 3) Page behaviour: build the table rows with the DOM
const resourceBody = document.getElementById("res-body");
if (resourceBody) {
  const searchBox = document.getElementById("res-search");
  const courseBox = document.getElementById("res-course");
  const typeBox = document.getElementById("res-type");
  const priceBox = document.getElementById("res-price");
  const countText = document.getElementById("res-count");
  const noneText = document.getElementById("res-none");

  function addCell(row, text) {
    const cell = document.createElement("td");
    cell.textContent = text;
    row.appendChild(cell);
  }

  function showResources() {
    const filters = {
      search: searchBox.value,
      course: courseBox.value,
      type: typeBox.value,
      price: priceBox.value
    };
    const found = RESOURCES.filter(function (item) {
      return resourceMatches(item, filters);
    });

    resourceBody.innerHTML = "";
    found.forEach(function (item) {
      const row = document.createElement("tr");
      addCell(row, item.title);
      addCell(row, item.course);
      addCell(row, item.type);
      addCell(row, item.price);

      const linkCell = document.createElement("td");
      const link = document.createElement("a");
      link.href = item.url;
      link.textContent = "Open resource";
      link.setAttribute("aria-label", "Open " + item.title);
      linkCell.appendChild(link);
      row.appendChild(linkCell);

      resourceBody.appendChild(row);
    });

    countText.textContent = "Showing " + found.length + " of " + RESOURCES.length + " resources";
    noneText.hidden = found.length !== 0;
  }

  searchBox.addEventListener("input", showResources);
  courseBox.addEventListener("change", showResources);
  typeBox.addEventListener("change", showResources);
  priceBox.addEventListener("change", showResources);

  document.getElementById("res-reset").addEventListener("click", function () {
    searchBox.value = "";
    courseBox.value = "all";
    typeBox.value = "all";
    priceBox.value = "all";
    showResources();
  });

  showResources();
}
