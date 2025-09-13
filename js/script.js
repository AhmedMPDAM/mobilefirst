const menu = document.querySelector('#menu-icon');
const navlist = document.querySelector('.navlist');
menu.onclick = () => navlist.classList.toggle('open');
 
const newArrivals = [
  {
    img: "img/aot.jpg",
    title: "Attack On Titans",
    price: "10 DT",
    sale: "New !!"
  },
  {
    img: "img/gf.jpg",
    title: "The Godfather",
    price: "10 DT",
    sale: "New !!"
  },
  {
    img: "img/lol.jpg",
    title: "League of Legends",
    price: "10 DT",
    sale: "New !!"
  },
  {
    img: "img/rel.jpg",
    title: "Ride the Lightening",
    price: "10 DT",
    sale: "New !!"
  },
  {
    img: "img/mk.jpg",
    title: "Make Yours",
    price: "Request Now",
    sale: "New !!"
  }
]; 
const newContent = document.getElementById("new-content");
newArrivals.forEach(item => {
  newContent.innerHTML += `
    <div class="box">
      <a href="#"><img src="${item.img}" alt="${item.title}"></a>
      <h5>${item.title}</h5><h6>${item.price}</h6>
      <div class="sale"><h4>${item.sale}</h4></div>
    </div>
  `;
});
