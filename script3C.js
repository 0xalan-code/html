function parouimpar() {
let numero; 
numero = document.getElementById("parouimpar").value;
console.log(numero);
if (numero % 2 == 0) {
   document.getElementById("vectra").innerText = 2/4*5+10;
   document.getElementById("twister").innerHTML = '<img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRMskYyhOULY14dAwg9tRtuMaIAHxGcw0v5g&s">';
}else {
     document.getElementById("vectra").innerText = "O numero é impar";
     document.getElementById("foto").src = "https://media.licdn.com/dms/image/v2/C4E0BAQHAk4J2Lerjrw/company-logo_200_200/company-logo_200_200/0/1630598399492/mpar_logo?e=2147483647&v=beta&t=SyIMZRK6qyDbKVoSG81LomKHLU6SM4NVnT32_dtDOUA";
}
}