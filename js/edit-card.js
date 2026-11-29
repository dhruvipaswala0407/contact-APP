//fetch url
let url = new URLSearchParams(window.location.search);
let conatct_id = Number(url.get("id"));
// console.log(conatct_id);
const $ = (id) => document.getElementById(id);
//fetch all recode
let contacts = JSON.parse(localStorage.getItem("contactDetails")) || [];
// console.log(contacts);

//fine index
let index = contacts.findIndex((item) => {
  return item.id == conatct_id;
});
//  console.log(index);

const captionName = document.querySelector("#edit-caption p strong");
captionName.textContent = contacts[index].companyName;


//validation
const formValidation = (companyName, managerName, phoneNumber, emailAddress) => {
  if (companyName.length <= 2) {
    $("field-company").classList.add("has-error");
    $("companyName").focus();
    return 0;
  } else {
    $("field-company").classList.remove("has-error");
    // console.log('hello')
  }
  if (managerName.length <= 2) {
    $("field-manager").classList.add("has-error");
    $("managerName").focus();
    return 0;
  } else {
    $("field-manager").classList.remove("has-error");
  }
  if (phoneNumber.length !== 10 || isNaN(phoneNumber)) {
    $('field-phone').classList.add('has-error');
    $('phoneNumber').focus();
    return 0;
  } else {
    $('field-phone').classList.remove('has-error');
  }
  if (!emailAddress.includes('@') || !emailAddress.includes('.')) {
    $('field-email').classList.add('has-error');
    $('emailAddress').focus();
    return 0;
  } else {
    $('field-email').classList.remove('has-error');
  }
};

//form select
const form = $("edit-form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  //select filde
  const companyName = $("companyName").value.trim();
  const managerName = $("managerName").value.trim();
  const phoneNumber = $("phoneNumber").value.trim();
  const emailAddress = $("emailAddress").value.trim();

  //find value in index
  companyName.value = contacts[index].companyName;
  managerName.value = contacts[index].managerName;
  phoneNumber.value = contacts[index].phoneNumber;
  emailAddress.value = contacts[index].emailAddress;

  const validation = formValidation(companyName, managerName, phoneNumber, emailAddress)
  if (validation == 0) {
    return;
  }

  const data_Obj = {
    id: conatct_id,
    companyName: companyName,
    managerName: managerName,
    phoneNumber: phoneNumber,
    emailAddress: emailAddress,
    favourite: contacts[index].favourite
  }
  //update orignal
  contacts[index] = data_Obj;
  localStorage.setItem("contactDetails", JSON.stringify(contacts));
  //update favourite 
  let favArray = JSON.parse(localStorage.getItem("favouriteDetails")) || [];
  let favIndex = favArray.findIndex((item) => item.id == conatct_id);
  if (favIndex !== -1) {
    favArray[favIndex] = data_Obj;
    localStorage.setItem("favouriteDetails", JSON.stringify(favArray));
  }
  //page change
  window.location.href = 'contacts.html'
});
