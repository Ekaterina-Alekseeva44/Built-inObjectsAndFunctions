const inputEL = document.querySelector('.custom-input__field');
const btnEl = document.querySelector('.form__btn');
const textPromocode = document.querySelector('.promocode__text');

const promocodeArr = [
  {
    promocode: 'PROM10',
    gift: "Скидка 10%"
  },
  {
    promocode: 'PROM50',
    gift: "Скидка 50%"
  },
  {
    promocode: 'SSS',
    gift: "Подарок в корзине"
  }
]

function setCookie(name, value, age) { //функция для установки cookie
  document.cookie = name + "=" + encodeURIComponent(value) + "; path=/";
}

function getCookie() {  // Вспомогательная функция для получения данных из куки
  return document.cookie.split('; ').reduce((acc, item) => {
    const [name, value] = item.split('=')
    acc[name] = value
    return acc
  }, {})
}

const cookie = getCookie();
if (cookie.promocode2) {
  inputEL.value = cookie.promocode2; // Устанавливаем значение поля ввода, если промокод сохранен в cookie
  checkPromocode(cookie.promocode2); // Проверяем промокод при загрузке страницы
}

btnEl.addEventListener('click', function (e) {
  e.preventDefault();
  checkPromocode(inputEL.value)

});

function checkPromocode(promocode) {
  const matchingPromocode = promocodeArr.find(item => item.promocode === promocode)
  if (inputEL.value === matchingPromocode?.promocode) {
    setCookie('promocode2', inputEL.value, {
      'max-age': 2592000
    });
    inputEL.value = promocode

    inputEL.style.color = 'green';
    textPromocode.textContent = `Промокод применён. ${matchingPromocode.gift}`;
    textPromocode.style.display = 'block'


  } else {
    inputEL.value = ''
    inputEL.style.color = 'rgb(15, 15, 15)';
    textPromocode.style.display = 'none'
    deleteCookie('promocode2')
  }
}

function deleteCookie(name) {
  setCookie(name, "", {
    'max-age': -1
  })
}















