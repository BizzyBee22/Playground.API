const API_URL = "https://localhost:7233/api/products";

let currentUserId = null;

function fillForm(id, name, email, age) {

  console.log("Selected ID:", id);

  document.getElementById("name").value = name;
  document.getElementById("email").value = email;
  document.getElementById("age").value = age;

  currentUserId = id; 
}

function clearForm() {
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("age").value = "";
  currentUserId = null;
}

// GET users
async function getUsers() {
  const res = await fetch(API_URL);
  const data = await res.json();

  const list = document.getElementById("users");
  list.innerHTML = "";

  data.forEach(user => {
  const li = document.createElement("li");

  li.innerHTML = `
    <strong>NAME:</strong> ${user.name}<br>
    <strong>EMAIL:</strong> ${user.email}<br>
    <strong>AGE:</strong> ${user.age}<br><br>

    <button onclick="fillForm('${user.id}', '${user.name}', '${user.email}', ${user.age})">
      Edit
    </button>

   <button onclick="deleteUser('${user.id}')">
    Delete
   </button>
  `;

  list.appendChild(li);
});


};



// POST user
async function addUser() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const age = parseInt(document.getElementById("age").value);

  await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name, email, age })
  });

  clearForm();
  getUsers(); // refresh list
}

//UPDATE user
async function updateUser() {
  if (!currentUserId) {
    alert("Please select a user first!");
    return;
  }

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const age = parseInt(document.getElementById("age").value);

  await fetch(`${API_URL}/${currentUserId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name, email, age })
  });
  

  clearForm(); // reset after update
  getUsers(); // refresh list
}

// DELETE user
async function deleteUser(id) {
  if (!confirm("Are you sure you want to delete this user?")) return;

  try {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE"
    });
    getUsers(); // refresh list after deletion
  } catch (err) {
    console.error("Error deleting user:", err);
  }
}


// Load users on page load
getUsers();
