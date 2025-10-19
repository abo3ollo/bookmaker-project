// اخد قيمه العناصر

var bookmarkNameInput = document.getElementById("bookmarkName");
var bookmarkURLInput = document.getElementById("bookmarkURL");
var submitBtn = document.getElementById("submitBtn");

var regex = {
  bookmarkName: {
    value: /^[A-Z][a-z]{3,15}$/,
    isValid: false,
  },
  bookmarkURL: {
    value: /^(https?:\/\/)?www\.([a-zA-Z0-9-]+\.)*[a-zA-Z0-9-]+\.(com|org|net|io)$/,
    isValid: false,
  }
}
var urls = [];

if (localStorage.getItem("MyUrl") !== null) {
  urls = JSON.parse(localStorage.getItem("MyUrl"));
  displayUrl();
}
// add function

function sumbitUrl() {
  var compo = {
    name: bookmarkNameInput.value,
    url: bookmarkURLInput.value,
  };

  urls.push(compo);
  displayUrl();
  localStorage.setItem("MyUrl", JSON.stringify(urls));
  clearForm();
    
}

// ***************************** ///
// display fuction
function displayUrl() {
  var cartona = "";
  for (let i = 0; i < urls.length; i++) {
    cartona += `<tr>
                        <th scope="row">${i + 1}</th>
                        <td>${urls[i].name}</td>
                        <td><button onclick="visitUrl(${i})" class="btn btn-success  "><i class="fa-solid fa-eye"></i> Visit</button></td>
                        <td><button  onclick="deleteUrl(${i})" class="btn btn-danger  "><i class="fa-solid fa-trash"></i> Delete</button></td>
                        
                    </tr>`;
  }
  document.getElementById("myTable").innerHTML = cartona;
  clearForm();
}

// delete btn
function deleteUrl(index) {
  urls.splice(index, 1);
  displayUrl();
  localStorage.setItem("MyUrl", JSON.stringify(urls));
}

// visit btn
function visitUrl(index) {
    var visUrl = urls[index].url;
    
    // Add protocol if missing
    if (!visUrl.startsWith('http://') ) {
        visUrl = 'https://' + visUrl;
    }
    
    window.open(visUrl, '_blank');
}

// validation

function validateForm(element) {

  
  

    if (element.value === "") {
      element.classList.remove("is-invalid");
      element.classList.remove("is-valid");
    }

  if (regex[element.id].value.test(element.value)) {
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    regex[element.id].isValid = true;

    element.nextElementSibling.classList.replace("d-block", "d-none");
  } else {
    element.classList.add("is-invalid");
    element.classList.remove("is-valid");
    regex[element.id].isValid = false;

    element.nextElementSibling.classList.replace("d-none", "d-block");
  }
  
  toggleBtn();


    
}


function toggleBtn() {
    if (regex.bookmarkName.isValid && regex.bookmarkURL.isValid) {
      submitBtn.disabled = false;
    } else {
      submitBtn.disabled = true;
    }
    
}

// clear form
function clearForm() {
  bookmarkNameInput.value = "";
  bookmarkURLInput.value = "";

  bookmarkNameInput.classList.remove("is-valid");
  bookmarkURLInput.classList.remove("is-valid");
}
