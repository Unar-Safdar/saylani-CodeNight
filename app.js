var students = JSON.parse(window.localStorage.getItem("data")) || [];

function signup() {
  var firstName = document.getElementById("fName").value;
  var lastName = document.getElementById("lName").value;
  

  var email = document.getElementById("email").value;
  var password = document.getElementById("password").value;

  var stdData = {
    firstName: firstName,
    lastName: lastName,
    
    email,
    password,
  };

  students.push(stdData);

  var dataGet = JSON.parse(window.localStorage.getItem("data")) || [];

  for (var i = 0; i < dataGet.length; i++) {
    if (dataGet[i].email === email) {
      alert("Email already exists");
      window.location.href = "SignIn.html";
      return;
    }
    
  }
  alert("Signup successful");

  window.localStorage.setItem("data", JSON.stringify(students));
  window.location.href = "SignIn.html";
}

function login() {
  var loginEmail = document.getElementById("loginEmail").value;
  var loginPassword = document.getElementById("loginPassword").value;
  var getData = window.localStorage.getItem("data");

  getData = JSON.parse(getData) || [];
  let found = false

  for (var i = 0; i < getData.length; i++) {
    if (getData[i].email === loginEmail && getData[i].password === loginPassword) {
      alert("Wellcome to the professional world");
      window.location.href = "Home.html";
      found = true;
      return;

    } 
    
  }
   if(!found){
      alert("email or password is not correct");
    }

}





let posts = JSON.parse(localStorage.getItem("posts")) || [];


function savePosts(){
   localStorage.setItem("posts", JSON.stringify(posts));
   }


function addPost(){
  let text = document.getElementById("postText").value;
  let imgURL = document.getElementById("postImgURL").value;
  let imgFile = document.getElementById("postImgFile").files[0];

  if(text.trim()===""){
     alert("Write something first!");
      return;
     }

  let finalImg = "";
  if(imgFile){
     finalImg = URL.createObjectURL(imgFile); 
    }
  else if(imgURL.trim()!==""){
     finalImg = imgURL;
     }

  let newPost = { 
    id:Date.now(), text:text, img:finalImg, likes:0
   };
  posts.unshift(newPost);
  savePosts();

  document.getElementById("postText").value="";
  document.getElementById("postImgURL").value="";
  document.getElementById("postImgFile").value="";

  displayPosts();
}

// DISPLAY POSTS
function displayPosts(){
  let box = document.getElementById("postContainer");
  box.innerHTML="";

  let sortType = document.getElementById("sortSelect").value;
  let filterType = document.getElementById("filterSelect").value;

  let displayArr = [...posts];
  if(filterType==="liked"){
     displayArr = displayArr.filter(p=>p.likes>0);
     }
  if(sortType==="newest"){
     displayArr.sort((a,b)=>b.id-a.id);
     }
  else if(sortType==="oldest"){ 
    displayArr.sort((a,b)=>a.id-b.id);
   }
  else if(sortType==="likes"){ 
    displayArr.sort((a,b)=>b.likes-a.likes);
   }

  displayArr.forEach(p=>{
    box.innerHTML += `
      <div class="card p-3 post-card">
        ${p.img?`<img src="${p.img}" class="img-fluid rounded mb-2">`:""}
        <p class="fs-5">${p.text}</p>
        <div class="d-flex justify-content-between">
          <div>
            <i class="bi bi-heart like-btn ${p.likes>0?"liked":""}" onclick="likePost(${p.id})"></i>
            <span>${p.likes}</span>
          </div>
          <div>
            <button class="btn btn-warning btn-sm" onclick="editPost(${p.id})">✏ Edit</button>
            <button class="btn btn-danger btn-sm" onclick="deletePost(${p.id})">🗑 Delete</button>
          </div>
        </div>
      </div>
    `;
  });
}


function likePost(id){
  let p = posts.find(x=>x.id===id);
  if(!p) return;
  if(p.likes===0){
    p.likes=1;
  } else {
    p.likes=0;
  } 
  savePosts();
  displayPosts();
}


function editPost(id){
  let p = posts.find(x=>x.id===id);
  if(!p) return;
  let newText = prompt("Edit post:", p.text);
  if(!newText || newText.trim()==="") return;
  p.text=newText;
  savePosts();
  displayPosts();
}


function deletePost(id){
  posts = posts.filter(x=>x.id!==id);
  savePosts();
  displayPosts();
}


function showSearchPopup(){
  let text = document.getElementById("searchInput").value.toLowerCase();
  let popup = document.getElementById("searchPopup");
  if(text===""){ popup.style.display="none"; return; }
  popup.style.display="block";
  popup.innerHTML="";
  posts.forEach(p=>{
    if(p.text.toLowerCase().includes(text)){
      popup.innerHTML += `<div class="p-2 border-bottom" onclick="scrollToPost(${p.id})">${p.text.substring(0,30)}...</div>`;
    }
  });
}

function scrollToPost(id){
  let el = document.querySelector(`.post-card:nth-child(${posts.findIndex(p=>p.id===id)+2})`);
  if(el) el.scrollIntoView({behavior:"smooth", block:"center"});
}


function toggleMode(){
   document.body.classList.toggle("dark");
   }


function logout(){
 
  alert("You are logged out!");
  
  
  window.location.href = "SignIn.html";
}