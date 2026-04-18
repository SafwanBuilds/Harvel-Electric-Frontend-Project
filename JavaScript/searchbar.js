document.addEventListener("DOMContentLoaded", () => {

  const input = document.getElementById("productSearch");
  const suggestionBox = document.getElementById("suggestionBox");

  
  const products = [
    { name: "Fans", page: "/HTML/Fans.html" },
    { name: "Ceiling Fan", page: "/HTML/Fans.html" },
    { name: "Exhaust Fan", page: "/HTML/Fans.html" },

    { name: "Water Heater", page: "/HTML/WaterHeater.html" },
    { name: "Geyser", page: "/HTML/WaterHeater.html" },

    { name: "CFL Lamp", page: "/HTML/CFL.html" },
    { name: "LED Lamp", page: "/HTML/CFL.html" }
  ];

  
  input.addEventListener("input", function () {
    const query = this.value.toLowerCase().trim();
    suggestionBox.innerHTML = "";

  
    if (query.length < 2) {
      suggestionBox.style.display = "none";
      return;
    }

    const matched = products.filter(p =>
      p.name.toLowerCase().includes(query)
    );

    if (matched.length === 0) {
      suggestionBox.style.display = "none";
      return;
    }

    matched.forEach(product => {
      const div = document.createElement("div");
      div.className = "suggestion-item";
      div.textContent = product.name;

      div.onclick = () => {
        window.location.href = product.page;
      };

      suggestionBox.appendChild(div);
    });

    suggestionBox.style.display = "block";
  });

 
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      goToPage();
    }
  });

  
  document.addEventListener("click", function (e) {
    if (!input.contains(e.target) && !suggestionBox.contains(e.target)) {
      suggestionBox.style.display = "none";
    }
  });

  
  window.goToPage = function () {
    const query = input.value.toLowerCase().trim();

    if (query.includes("fan")) {
      window.location.href = "/HTML/Fans.html";
    }
    else if (query.includes("water") || query.includes("heater") || query.includes("geyser")) {
      window.location.href = "/HTML/WaterHeater.html";
    }
    else if (query.includes("cfl") || query.includes("lamp")) {
      window.location.href = "/HTML/CFL.html";
    }
    else if (query !== "") {
      alert("Product not found!");
    }
  };

});
