document.addEventListener("DOMContentLoaded", displayPosts);

function addPost(){

let title = document.getElementById("title").value;
let content = document.getElementById("content").value;

if(title === "" || content === ""){
alert("Please enter title and content");
return;
}

let posts = JSON.parse(localStorage.getItem("posts")) || [];

let newPost = {
title: title,
content: content
};

posts.push(newPost);

localStorage.setItem("posts", JSON.stringify(posts));

document.getElementById("title").value = "";
document.getElementById("content").value = "";

displayPosts();
}

function displayPosts(){

let posts = JSON.parse(localStorage.getItem("posts")) || [];

let container = document.getElementById("postContainer");

container.innerHTML = "";

posts.forEach((post,index)=>{

let postDiv = document.createElement("div");

postDiv.classList.add("post");

postDiv.innerHTML = `
<h3>${post.title}</h3>
<p>${post.content}</p>
<button class="deleteBtn" onclick="deletePost(${index})">Delete</button>
`;

container.appendChild(postDiv);

});

}

function deletePost(index){

let posts = JSON.parse(localStorage.getItem("posts")) || [];

posts.splice(index,1);

localStorage.setItem("posts", JSON.stringify(posts));

displayPosts();

}