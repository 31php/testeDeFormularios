const form = document.querySelector('#meuFormulario');
const res = window.document.querySelector('.resposta');

form.addEventListener('submit', function(evento){
    evento.preventDefault();

    res.innerText = 'evento prevenido!';
    console.log('evento prevenido!');
})