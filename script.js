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
        errorMsg.textContent = "Cannot enter the same pokemon";
        return;
   }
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


            const stats = data[0].stats;
            let total_stats = 0;
            for (let i = 0; i < stats.length; i++){
                total_stats += stats[i].base_stats;
            }
            console.log(total_stats);

            const stats2 = data[1].stats;
            let total_stats2 = 0;
            for (let i = 0; i < stats2.length; i++){
            total_stats2 += stats2[i].base_stats;
            }
            console.log(total_stats2);



            if (total_stats > total_stats2){
                console.log(`${text} WINS`);
            }
            else if (total_stats < total_stats2){
                console.log(`${text2} WINS`);
            }
            else{
                console.log("IT'S A TIE !");
            }
            battleCard(data, total_stats1, total_stats2);

        }
    })

    .catch(error => {
        errorMsg.textContent='PokeAPI could not be reached',
        console.log(error);
    })
});



//Create a card to test and append to a addEventListener
function battleCard(data,total_stats,total_stats2){
    const battleDiv = document.createElement('div');
    battleDiv.className = 'battle';

    const pokeName = document.createElement('span');
    const pokeName2 = document.createElement('span');
    const pokeSprite = document.createElement('img');
    const pokeSprite2 = document.createElement('img');
    const pokeTypes = document.createElement('span');
    const pokeTypes2 = document.createElement('span');
    const pokeStats = document.createElement('span');
    const pokeStats2 = document.createElement('span');
    const result = document.createElement('p');

    const firstTypes = data[0].types;
    let types = [];
    for (let i = 0; i < firstTypes.length; i++){
        types.push(firstTypes[i].type.name);
        }

    const secondTypes = data[1].types;
    let types2 = [];
    for (let i = 0; i < secondTypes.length; i++){
        types2.push(secondTypes[i].type.name);
        }

    pokeName.textContent = data[0].name;
    pokeName2.textContent = data[1].name;

    pokeSprite.setAttribute('src', data[0].sprites.front_default);
    pokeSprite.setAttribute('alt', `${data[0].name} sprite`);

    pokeSprite2.setAttribute('src', data[1].sprites.front_default);
    pokeSprite2.setAttribute('alt', `${data[1].name} sprite`);    

    pokeTypes.textContent = types.join(', ');
    pokeTypes2.textContent = types2.join(', ');

    pokeStats.textContent = `Total stats: ${total_stats}`;
    pokeStats2.textContent = `Total stats: ${total_stats2}`;

    if (total_stats > total_stats2){
        pokeName.style.color = 'green';
        result.textContent = `${data[0].name} WINS!`;
    }
    else if (total_stats < total_stats2){
        pokeName2.style.color = 'green';
        result.textContent = `${data[1].name} WINS!`;
    }
    else{
    result.textContent = "IT'S A TIE !";
    }
        
//append names to battleDiv
    battleDiv.appendChild(pokeName);
    battleDiv.appendChild(pokeName2);
    battleDiv.appendChild(pokeSprite);
    battleDiv.appendChild(pokeSprite2);
    battleDiv.appendChild(pokeTypes);
    battleDiv.appendChild(pokeTypes2);
    battleDiv.appendChild(pokeStats);
    battleDiv.appendChild(pokeStats2);
    battleDiv.appendChild(result)

// append to battleLog
    battleLog.appendChild(battleDiv);






    const rmButton = document.createElement('button');
    rmButton.textContent = "Remove";
    battleDiv.appendChild(pokeName);
    battleDiv.appendChild(pokeName2);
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

