const form = $("#form");
const container = $("<div></div>");
const dataSuhu = [];
const displaySuhu = $(".display-suhu");

form.on("submit", function (e) {
  e.preventDefault();

  const celcius = new FormData(e.target);

  dataSuhu.push(
    Object.fromEntries(
      Array.from(celcius.entries(), ([key, val]) => [
        key,
        val.trim() === "" ? NaN : Number(val),
      ]),
    ),
  );

  $(container[0]).text("");

  dataSuhu.forEach(function (item) {
    const val = Object.values(item)[0];
    if (!Number.isNaN(val)) {
      const F = (9 / 5) * val + 32;
      const K = val + 273.15;
      const R = (4 / 5) * val;

      const div = $("<div></div>");
      $(div[0]).append(`kelvin = ${K} `);
      $(div[0]).append(`fahrenheit = ${F} `);
      $(div[0]).append(`reamur = ${R} `);

      $(container[0]).append(div[0]);
    } else {
      alert("your input isn't a number,please try again");
    }
  });

  $(displaySuhu).append(container[0]);
});
$("body").prepend(displaySuhu);
