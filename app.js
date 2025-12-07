const starContainer = document.getElementById('star-container');
let rating = 0;
let totalStars = 5;

window.onload = () => {
    rating = localStorage.getItem('rating') || 0;
    makeHightLight(rating)
    document.getElementById('title').innerText = `Rating: ${rating} / ${totalStars}`;

}

function generateStar(stars) {
    starContainer.innerHTML = '';
    for (let i = 0; i < stars; i++) {
        let star = document.createElement('span')
        starContainer.appendChild(star);
        star.classList.add('star')
        star.innerText = '★';
        star.style.fontSize = '46px';
        star.style.marginRight = '8px';
        star.addEventListener('mouseover', () => {
            makeHightLight(i + 1)
        })
        star.addEventListener('mouseout', () => {
            makeHightLight(rating)
        })
        star.addEventListener('click', () => {
            rating = i + 1;
            makeHightLight(rating)
            localStorage.setItem('rating', rating);
            document.getElementById('title').innerText = `Rating: ${rating} / ${totalStars}`;
        })
    }



}
function makeHightLight(starCount) {
    const stars = document.querySelectorAll('span');
    stars.forEach((star, i) => {
        if (i < starCount) {
            star.classList.add('filled')
        } else {
            star.classList.remove('filled')
        }
    })

}

generateStar(totalStars)
