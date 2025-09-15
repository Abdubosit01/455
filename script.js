let div = document.querySelector('.car2')
let btn = document.querySelector('button')
fetch('https://fakestoreapi.com/products?limit=10')


.then((tez)=> tez.json())


.then((data)=>{
    console.log(data);
    
data.map((et)=>{

div.innerHTML += `
<div class="car">
<img src="${et.image}" alt="">
<h1>${et.title}</h1>
<p>${et.description}</p>
<h4>${et.price}</h4>   
<button onclick="fu()"> Sotib olish </button>

</div>




`





})





})


let fu = ()=>{
    alert('Sotib oldingiz')

}































