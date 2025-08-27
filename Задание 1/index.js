const cardEl = document.querySelector('.registration__card-present');
const btnCardEl = document.querySelector('.registration__btn-card');
const titleCardEl = document.querySelector('.registration__tittle-card');
const imgCardEl = document.querySelector('.registration__img-card');

const giftArr = [
  {
    title: "Скидка 20% на первую покупку в нашем магазине!",
    icon: "images/present.png"
  },
  {
    title: "Скидка 10% на всё!",
    icon: "images/present.png"
  },
  {
    title: "Подарок при первой покупке в нашем магазине!",
    icon: "images/present-new.png"
  },
  {
    title: "Бесплатная доставка для вас!",
    icon: "images/present.png"
  },
  {
    title: "Сегодня день больших скидок!",
    icon: "images/present-new.png"
  }
]

setTimeout(() => {
  renderRandomGift() 
}, 3000);   

function renderRandomGift() {
   cardEl.style.display = 'flex';
  const randomGift = randomGiftArr();
  titleCardEl.textContent = randomGift.title;
  imgCardEl.src = randomGift.icon;
}


function randomGiftArr() {
  const randomIndex = Math.floor(Math.random() * giftArr.length);
  return giftArr[randomIndex];
}

btnCardEl.addEventListener('click', function (e) {
  cardEl.style.display = 'none';
});

