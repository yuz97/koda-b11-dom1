const form = $("#form");
const container = $("<div></div>");
const dataSuhu = [];

form.on("submit", function (e) {
  e.preventDefault();

  const celcius = new FormData(e.target);

  const displaySuhu = $(".display-suhu");
  dataSuhu.push(
    Object.fromEntries(
      Array.from(celcius.entries(), ([key, val]) => [key, Number(val)]),
    ),
  );

  $(container[0]).text("");

  dataSuhu.forEach(function (item) {
    const val = Object.values(item)[0];
    // if (!Number.isNaN(val)) {
    const F = (9 / 5) * val + 32;
    const K = val + 273.15;
    const R = (4 / 5) * val;
    const kelvin = $(displaySuhu).text(`kelvin = ${K}`);
    const fahrenheit = $(displaySuhu).text(`fahrenheit = ${F}`);
    const reamur = $(displaySuhu).text(`reamur = ${R}`);

    const div = $("<div></div>");
    console.log($(div).val(kelvin));

    $(container[0]).append(div[0]);
    // } else {
    //   alert("your input isn't a number,please try again");
    // }
  });

  $(displaySuhu).text("");
  $(container[0]).appendTo("body");
});
