document.addEventListener("DOMContentLoaded" , function () {
   let numero1_txt = prompt ("Digite o numero");
   let numero1_num = parseInt (numero1_txt); 

   if (numero1_num % 2 === 0) {
        alert("numero é par");
    } else {
        alert("numero é impar");
    }

});