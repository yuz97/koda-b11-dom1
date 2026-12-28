const form = document.getElementById("form");
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const { value: celcius } = e.target.celcius;

  const F = (9 / 5) * celcius + 32;
  const R = (4 / 5) * celcius;
  const K = celcius + 273.15;

  const displaySuhu = document.getElementsByClassName("display-suhu")[0];

  const kelvin = (displaySuhu.textContent = `Kelvin = ${K} `);

  const fahrenheit = (displaySuhu.textContent = `Fahrenheit = ${F}  `);

  const reamur = (displaySuhu.textContent = `Reamur =  ${R}  `);

  const div = document.createElement("div");

  div.append(kelvin, fahrenheit, reamur);
  displaySuhu.textContent = "";

  document.body.prepend(div);
});
