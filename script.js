const form = document.getElementById("form");
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const { value: celcius } = e.target.celcius;

  const F = (9 / 5) * celcius + 32;
  const R = (4 / 5) * celcius;
  const K = celcius + 273.15;

  const kelvin = (document.getElementsByClassName(
    "display-suhu",
  )[0].textContent = `Kelvin = ${K} `);

  const fahrenheit = (document.getElementsByClassName(
    "display-suhu",
  )[0].textContent = `Fahrenheit = ${F}  `);

  const reamur = (document.getElementsByClassName(
    "display-suhu",
  )[0].textContent = `Reamur =  ${R}  `);

  const div = document.createElement("div");

  div.append(kelvin);
  div.append(fahrenheit);
  div.append(reamur);

  document.body.prepend(div);
});
