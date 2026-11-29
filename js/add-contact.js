const $ = (id) => document.getElementById(id);
const formValidation = (companyName,managerName,phoneNumber,emailAddress)=> {
    if (companyName.length <= 2) {
        $('field-company').classList.add('has-error');
        $('companyName').focus();
        return 0;
    } else {
        $('field-company').classList.remove('has-error');
        // console.log('hello')
    }
    if (managerName.length <= 2) {
        $('field-manager').classList.add('has-error');
        $('managerName').focus();
        return 0;
    } else {
        $('field-manager').classList.remove('has-error');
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
}
const dataArray = JSON.parse(localStorage.getItem('contactDetails')) || [];
const addCardForm = (e) => {
    e.preventDefault();
    const companyName = $('companyName').value.trim();
    const managerName = $('managerName').value.trim();
    const phoneNumber = $('phoneNumber').value.trim();
    const emailAddress = $('emailAddress').value.trim();
    const validation = formValidation(companyName,managerName,phoneNumber,emailAddress);
    if(validation == 0){
        return;
    }
const dataObj = {
    id:Date.now(),
    companyName,
    managerName,
    phoneNumber,
    emailAddress,
    favourite:false
}
dataArray.push(dataObj);
// console.log(dataArray);
localStorage.setItem('contactDetails', JSON.stringify(dataArray));

$('contact-form').reset();

window.location.href = 'contacts.html';
};

$('contact-form').addEventListener('submit', addCardForm);