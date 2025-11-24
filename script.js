// script.js - funcionalidades pequenas: menu toggle, IMC e simulação de envio
document.addEventListener('DOMContentLoaded', function(){
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.querySelector('.nav-list');
  if(toggle){
    toggle.addEventListener('click', function(){
      var expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!expanded));
      if(nav.style.display === 'flex') nav.style.display = 'none'; else nav.style.display = 'flex';
    });
  }

  // IMC
  document.getElementById('calc-imc').addEventListener('click', function(e){
    e.preventDefault();
    var peso = parseFloat(document.getElementById('peso').value);
    var altura = parseFloat(document.getElementById('altura').value);
    var out = document.getElementById('imc-result');
    if(!peso || !altura){
      out.textContent = 'Informe peso e altura válidos.';
      return;
    }
    var imc = peso / (altura * altura);
    out.textContent = 'Seu IMC: ' + imc.toFixed(2) + '. ' + (imc < 18.5 ? 'Magreza' : imc < 25 ? 'Normal' : imc < 30 ? 'Sobrepeso' : 'Obesidade');
  });

  // Simula envio do formulário
  var contactForm = document.getElementById('contact-form');
  contactForm.addEventListener('submit', function(e){
    e.preventDefault();
    var status = document.getElementById('contact-status');
    status.textContent = 'Enviando...';
    // Simula requisição
    setTimeout(function(){
      contactForm.reset();
      status.textContent = 'Pré-matrícula enviada com sucesso! Entraremos em contato.';
    }, 900);
  });
});
