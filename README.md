# DOM Manipulation (Document Object Model)

## DOM terdiri dari

1. document.getElementById() => mengambil properti ID dalam tag html untuk implementasi tidak usah ikut tanda '#'

```HTML
 <div id="suhu-kelvin"></div>

```

```javascript
const suhuKelvin = (document.getElementById("suhu-kelvin").textContent = res);
```

2. document.getElementsByClassName() => mengambil properti class dalam tag html untuk implementasi tidak usah ikut tanda '.' dan diikuti index mulai dari [0]

```HTML
 <div class="reamur"></div>

```

```javascript
const C = (document.getElementsByClassName("celcius")[0].innerHTML =
  `suhu Celcius ${celcius}`);
```

3. document.getElementsByTagName() => mengambil properti tag HTML ("div","p","span","h1-h6",dll) dan diikuti dari dengan index mulai dari [0]

```HTML
 <div>Fahrenheit</div>
```

```javascript
const suhuFahrenheit = (document.getElementsByTagName("div")[2].textContent =
  res);
```

4. document.querySelectorAll() => mengambil semua properti contoh div yang banyak
   maka semua element akan diambil,tapi utk ID diikuti (#),jika Class (.) dan bisa juga diikuti dengan index jika ingin spesifik pada element tertentu

```HTML
 <div class="celcius"></div>
 <div id="suhu-kelvin"></div>
 <div>Fahrenheit</div>
 <div class="reamur"></div>
```

```javascript
const suhuReamur = (document.querySelectorAll("div")[3].textContent = res);
```

![suhu](suhu.jpg)
