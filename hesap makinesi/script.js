const display = document.getElementById("display");/*ekranı js'te kontrol eder */

function appendValue(value) { /*butonaa vasılınca çalışır*/
  if (display.value === "Hata") { 
    display.value = "";/*önce hata varsa temizler */
  }
  display.value += value;/*sonra yeni değeri ekrana ekler*/
}

function clearDisplay() { /*c butonu (ekran temizleme)*/
  display.value = "";
}

function calculate() { /*eşittir basılınca çalışır */
  try {
    display.value = Function("return " + display.value)(); /*matematik işlmeini hesaplar */
  } catch { /*eğer hatalı işlem varsa hata yazar*/
    display.value = "Hata";
  }
}
