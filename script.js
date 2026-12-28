// const form = document.getElementById("form");
// form.addEventListener("submit", (e) => {
//   e.preventDefault();

//   const { value: celcius } = e.target.celcius;

//   const F = (9 / 5) * celcius + 32;
//   const R = (4 / 5) * celcius;
//   const K = celcius + 273.15;

//   const displaySuhu = document.getElementsByClassName("display-suhu")[0];

//   const kelvin = (displaySuhu.textContent = `Kelvin = ${K} `);

//   const fahrenheit = (displaySuhu.textContent = `Fahrenheit = ${F}  `);

//   const reamur = (displaySuhu.textContent = `Reamur =  ${R}  `);

//   const div = document.createElement("div");

//   div.append(kelvin, fahrenheit, reamur);
//   displaySuhu.textContent = "";

//   document.body.prepend(div);
// });

const form = document.getElementById("form");
const container = document.createElement("div");

const dataSuhu = [];
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const celcius = new FormData(e.target);
  // for (const [key, val] of celcius) {
  //   console.log(val);
  // }

  const displaySuhu = document.getElementsByClassName("display-suhu")[0];

  dataSuhu.push(
    Object.fromEntries(
      Array.from(celcius.entries(), ([key, val]) => [key, Number(val)]),
    ),
  );

  container.innerHTML = "";

  dataSuhu.forEach((item) => {
    const val = Object.values(item)[0];

    if (!Number.isNaN(val)) {
      const F = (9 / 5) * val + 32;
      const R = (4 / 5) * val;
      const K = val + 273.15;

      const kelvin = (displaySuhu.textContent = `Kelvin = ${K} `);
      const fahrenheit = (displaySuhu.textContent = `Fahrenheit = ${F}  `);
      const reamur = (displaySuhu.textContent = `Reamur =  ${R}  `);

      const div = document.createElement("div");
      div.append(kelvin, fahrenheit, reamur);
      container.append(div);
    } else {
      alert("your input isn't a number,please try again");
    }
  });

  displaySuhu.textContent = "";

  document.body.prepend(container);
});
