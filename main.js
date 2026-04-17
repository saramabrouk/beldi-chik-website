document.addEventListener('DOMContentLoaded', function () {
    const form = document.querySelector('form');
    const firstNameInput = form.querySelector('input[name="First name"]');
    const lastNameInput = form.querySelector('input[name="Last name"]');
    const emailInput = form.querySelector('input[name="Email"]');
    const subjectInput = form.querySelector('input[name="Subject"]');
    const submitButton = form.querySelector('.submit-button');
    
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        if(!firstNameInput.value || !lastNameInput.value || !emailInput.value || !subjectInput ){
            alert('Please fill out all fields');
            return;
        }
        alert('Thank you for contacting us');
        
        firstNameInput.value = '';
        lastNameInput.value = '';
        emailInput.value = '';
        subjectInput = '';
    });
});
const products = [
    {id: '1', name: 'Takchita', price: 400, image: 'image/Takchita.jpeg'},
    {id: '2', name: 'Caftan', price: 250, image: 'image/Caftan.jpeg'},
    {id: '3', name:'Selham', price: 150, image:'image/Moroccan Selham.jpg'},
    {id: '4', name: 'Jabador', price: 200, image: 'image/Moroccan Jabador.jpg'},
];