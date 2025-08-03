// Crea un oggetto persona con le seguenti caratteristiche:
// nome
// cognome
// eta'
// un metodo che permetta di salutare


let persona = {
  'name' : 'Liudmyla',
  'surname' : 'Voinalovych',
  'eta' : 35,
  'saluta' : function(){
    console.log(`ciao piacere mi chiamo ${this.name}`);
  }
  
  
}
console.log(persona);

persona.saluta();



