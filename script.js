
    document.getElementById("lightBtn").onclick = function () {
      alert("Sizning saytingiz LightMode ga o'zgardi!");
      document.body.style.backgroundColor = "#e0d3c5";
      document.body.style.color = "black";

      document.getElementById("header").style.backgroundColor = "#e0d3c5";
      document.getElementById("logo").style.color = "black";
      document.getElementById("nav").style.color = "black";
    };

 
    document.getElementById("darkBtn").onclick = function () {
      alert("Sizning saytingiz DarkMode ga o'zgardi!");
      document.body.style.backgroundColor = "black";
      document.body.style.color = "white";

      document.getElementById("header").style.backgroundColor = "black";
      document.getElementById("logo").style.color = "white";
      document.getElementById("nav").style.color = "white";
    };