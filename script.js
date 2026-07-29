const API="http://localhost:3000";

// Register
async function register(){

const username=document.getElementById("username").value;
const email=document.getElementById("email").value;
const password=document.getElementById("password").value;

const res=await fetch(API+"/auth/register",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
username,
email,
password
})
});

const data=await res.json();

alert(data.message);

if(res.ok){
window.location="login.html";
}

}

// Login
async function login(){

const email=document.getElementById("loginEmail").value;
const password=document.getElementById("loginPassword").value;

const res=await fetch(API+"/auth/login",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
email,
password
})
});

const data=await res.json();

alert(data.message);

if(res.ok){
window.location="dashboard.html";
}

}

// Create Post
async function createPost(){

const content=document.getElementById("content").value;

await fetch(API+"/posts",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
content
})
});

loadPosts();

}

// Load Posts
async function loadPosts(){

const res=await fetch(API+"/posts");

const posts=await res.json();

const postDiv=document.getElementById("posts");

if(!postDiv) return;

postDiv.innerHTML="";

posts.forEach(post=>{

postDiv.innerHTML+=`
<div class="post">
${post.content}
</div>
`;

});

}

if(window.location.pathname.includes("dashboard.html")){
loadPosts();
}