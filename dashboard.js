var username = localStorage.getItem("name")
document.getElementById("userDisplay").innerText = username ? username : "Guest";

var posts = JSON.parse(localStorage.getItem("posts")) || [];


function loadPosts() {
  var postCard = document.getElementById("postCard");
  postCard.innerHTML = "";

  posts.forEach((post, index) => {
    postCard.innerHTML += `
      <div class="card mt-3" style="width: 18rem;" data-index="${index}">
        <div class="card-body">
          <h5 class="card-title">${post.tittle}</h5>
          <p class="card-text">${post.description}</p>
          <div class="ms-auto m-2">
            <button class="n1btn btn-success btn-sm" onclick="editPost(${index})">Edit</button>
            <button class="n2btn btn-danger btn-sm" onclick="deletePost(${index})">Delete</button>
          </div>
        </div>
      </div>
    `;
  });
}
loadPosts();

// Save posts to localStorage
function savePosts() {
  localStorage.setItem("posts", JSON.stringify(posts));
}

// Add new post
function post() {
  var tittle = document.getElementById("tittle").value.trim();
  var description = document.getElementById("description").value.trim();

  if (!tittle || !description) {
    Swal.fire({
      icon: "error",
      title: "Empty Post...",
      text: "Enter title & description",
    });
    return;
  }

  posts.push({ tittle, description });
  savePosts();
  loadPosts();

  document.getElementById("tittle").value = "";
  document.getElementById("description").value = "";
}

// post edited
function editPost(index) {
  document.getElementById("tittle").value = posts[index].tittle;
  document.getElementById("description").value = posts[index].description;
  posts.splice(index, 1);
  savePosts();
  loadPosts();
}


function deletePost(index) {
  posts.splice(index, 1);
  savePosts();
  loadPosts();
}

// Change pfp
function changePhoto(event) {
  var file = event.target.files[0];
  var reader = new FileReader();

  reader.onload = function () {
    localStorage.setItem("userImage", reader.result);
    document.getElementById("profilePic").src = reader.result;
  };

  if (file) reader.readAsDataURL(file);
}