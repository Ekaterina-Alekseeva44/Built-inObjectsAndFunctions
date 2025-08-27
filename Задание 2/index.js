const inputEL = document.querySelector('.custom-input__field');
const btnEl = document.querySelector('.form__btn');
const textPromocode = document.querySelector('.promocode__text');

const promocodeObj = {
 promocode: "PROM50",
 gift: "Скидка 50%"
}

function setCookie(name, value) { //функция для установки cookie
  document.cookie = name + "=" + encodeURIComponent(value) + "; path=/";
}

function getCookie() {  // Вспомогательная функция для получения данных из куки
 return document.cookie.split('; ').reduce((acc, item) => {
   const [name, value] = item.split('=')
   acc[name] = value
   return acc
 }, {})
}
const cookie = getCookie() // Получение данных

if (cookie.promocode && cookie.promocode === promocodeObj.promocode) { //проверяем наличия промокода cookie при загрузке страницы
  inputEL.value = cookie.promocode;
  inputEL.style.color = 'green';
  textPromocode.style.display = 'block';
}

btnEl.addEventListener('click', function (e) {
  e.preventDefault();
    if (inputEL.value === promocodeObj.promocode) {
         setCookie('promocode', inputEL.value);
        inputEL.style.color = 'green';
        textPromocode.style.display = 'block'
    }
    if (inputEL.value !== promocodeObj.promocode) {
        inputEL.value = ''
        inputEL.style.color = 'rgb(15, 15, 15)';
        textPromocode.style.display = 'none';
        setCookie('promocode', '')
    } 
});






