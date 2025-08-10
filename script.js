const imgs = document.querySelectorAll('.header-slider ul img')
const prev_btn = document.querySelector('.control_prev');
const next_btn = document.querySelector('.control_next');

let n=0;

function changeSlideForward() {
        for (let i=0; i < imgs.length; i++) {
            imgs[i].style.display= 'none';
           
        }
        imgs[n].style.display = 'block';
    
}


prev_btn.addEventListener('click', ()=> {
    if (n > 0 &&n <= imgs.length) {
        n--
    }
    else {
        n= imgs.length-1;
    }
    changeSlideForward();
})


next_btn.addEventListener('click', ()=> {
    if (n >= 0 &&n < imgs.length-1) {
        n++;
    }
    else {
        n= 0;
    }
    changeSlideForward();
})


const scrollContainer = document.querySelectorAll('.products_slider .products');

for (const item of scrollContainer) {
    item.addEventListener('wheel',(e)=> {
        e.preventDefault();
        item.scrollLeft += e.deltaY;
        
    })
}