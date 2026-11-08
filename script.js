const pokemon1Input = document.getElementById('pokemon1');
const pokemon2Input = document.getElementById('pokemon2');
const errorMsg = document.getElementById('error');
const battleLog = document.getElementById('battleLog');
const clearAll = document.getElementById('clear');
const form = document.getElementById('battleForm');
const output = document.getElementById('output');

//Handle submissions 
form.addEventListener('submit',(event)=>{
    event.preventDefault();

    const text = pokemon1Input.value.trim().toLowerCase();
    const text2 = pokemon2Input.value.trim().toLowerCase();
    //validate
    if (!text){
        errorMsg.textContent = 'Enter a Pokemon';
        return;
 
    }
    if (!text2){
        errorMsg.textContent = 'Must enter a second Pokemon ';
        return;
    }
   if (text === text2){
        errorMsg.textContent = "Cannot enter the same pokemon"
        return;
   }
    errorMsg.textContent= '';
    form.reset()


//fetch Pokemon 1 and 2
   Promise.all([
    fetch(`https://pokeapi.co/api/v2/pokemon/${text}`),
    fetch(`https://pokeapi.co/api/v2/pokemon/${text2}`)
    ])
    .then(responses => {
        if (!responses[0].ok){
            errorMsg.textContent= 'First Pokemon not found';
            return;
        }

        if (!responses[1].ok){
            errorMsg.textContent='Second Pokemon not found';
            return;
        }
        return Promise.all([
            responses[0].json(),
            responses[1].json()
        ]);
    })

    .then(data => {
        if (data){
            console.log(data[0].name);
            console.log(data[1].name);

            console.log(data[0].sprites.front_default);
            console.log(data[1].sprites.front_default);

            console.log(data[0].types);
            console.log(data[1].types);

            console.log(data[0].stats);
            console.log(data[1].stats);
        }
    })

    .catch(error => {
        errorMsg.textContent='PokeAPI could not be reached',
        console.log(error);
    })

});



//Create a card to test and append to a addEventListener
function battlecard(text){
    const taskDiv = document.createElement('div');
    taskDiv.className = 'task';

    const label = document.createElement('span')
    label.textContent = text;
    
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = "Delete";
    taskDiv.appendChild(label);
    taskDiv.appendChild(deleteBtn);
    taskButton.appendChild(taskDiv);
}
//remove a Pokemon when Delete button is clicked (event delegation)
button.addEventListener('click',(event)=>{
    if (event.target.tagName === 'button'){
        event.target.preventElement.remove();
    }

});

//add event listener to button
button.addEventListener('click',function(event){
    output.textContent = 'All Cleared!';
    console.log('Button clicked');

});