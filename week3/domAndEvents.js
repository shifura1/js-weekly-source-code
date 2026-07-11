// select the element from the code
let likeButton = document.getElementById("likeBtn");
let likeCount = document.getElementById("likeCount");
let form = document.getElementById("form");
let submit = document.getElementById("submit");
//initializing the counter
let count = 0;
let isLiked = false;
//addEventListener("event",eventHandler)

likeButton.addEventListener("click", function handleClick(){
    if(!isLiked){
count++;
isLiked= true;
likeButton.classList.add("liked")
    }else{
count--;
isLiked= false;
likeButton.classList.remove("liked")
    }
    likeCount.textContent= count
    likeButton.classList.remove("liked")
})

form.addEventListener("submit", functionsubmitForm)

