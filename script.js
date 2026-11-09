const pokemon1Input = document.getElementById('pokemon1');
const pokemon2Input = document.getElementById('pokemon2');
const errorMsg = document.getElementById('errorMsg');
const battleLog = document.getElementById('battleLog');
const clearAll = document.getElementById('clear');
const form = document.getElementById('battleForm');
const output = document.getElementById('output');
let battleCount = 0;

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
        const missing =!responses[0].ok;
        const missing2 =!responses[1].ok;

        if (missing && missing2){
            errorMsg.textContent = 'Both Pokemon are missing';
            return;
        }
        
        if (missing){
            errorMsg.textContent= `${text} Pokemon not found`;
            return;
        }

        if (missing2){
            errorMsg.textContent= `${text2} Pokemon not found`;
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
                total_stats += stats[i].base_stat;
            }
            console.log(total_stats);

            const stats2 = data[1].stats;
            let total_stats2 = 0;
            for (let i = 0; i < stats2.length; i++){
            total_stats2 += stats2[i].base_stat;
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
            battleCard(data, total_stats, total_stats2);

        }
    })

    .catch(error => {
        errorMsg.textContent='PokeAPI could not be reached';
        console.log(error);
    })
});



//Create a card to test and append to a addEventListener
function battleCard(data,total_stats,total_stats2){
    const battleDiv = document.createElement('div');
    battleDiv.className = 'battle';
    const pokemonDiv = document.createElement('div');
    pokemonDiv.className = 'pokemon';
    const pokemon2Div = document.createElement('div');
    pokemon2Div.className = 'pokemon';
    const pokemonPair = document.createElement('div');
    pokemonPair.className = 'pokemon-pair';

    const pokeName = document.createElement('span');
    pokeName.className = 'pokemon-name';
    const pokeName2 = document.createElement('span');
    pokeName2.className = 'pokemon-name';

    const pokeSprite = document.createElement('img');
    const pokeSprite2 = document.createElement('img');
    
    const pokeTypes = document.createElement('span');
    const pokeTypes2 = document.createElement('span');
    pokeTypes.className = 'pokemon-types';
    pokeTypes.className = 'pokemon-types'

    const pokeStats = document.createElement('span');
    const pokeStats2 = document.createElement('span');
    pokeStats.className = 'pokemon-stats';
    pokeStats2.className = 'pokemon-stats';
    const result = document.createElement('p');
    result.className = 'result';
    const rmButton = document.createElement('button');
    rmButton.className = 'rmButton'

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

// pokemon names
    pokeName.textContent = data[0].name;
    pokeName2.textContent = data[1].name;

// pokemon sprites
    pokeSprite.setAttribute('src', data[0].sprites.front_default);
    pokeSprite.setAttribute('alt', `${data[0].name} sprite`);

    pokeSprite2.setAttribute('src', data[1].sprites.front_default);
    pokeSprite2.setAttribute('alt', `${data[1].name} sprite`);    

//pokemon types
    pokeTypes.textContent = types.join(', ');
    pokeTypes2.textContent = types2.join(', ');

//pokemon stats
    pokeStats.textContent = `Total stats: ${total_stats}`;
    pokeStats2.textContent = `Total stats: ${total_stats2}`;

// who wins and change winner name to green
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
//remove button
    rmButton.textContent = "Remove";

        
//append names to battleDiv or pokemonDiv then battleDiv


    battleDiv.appendChild(result);
    pokemonDiv.appendChild(pokeName);
    pokemonDiv.appendChild(pokeSprite);
    pokemonDiv.appendChild(pokeTypes);
    pokemonDiv.appendChild(pokeStats);


    pokemon2Div.appendChild(pokeName2);
    pokemon2Div.appendChild(pokeSprite2);
    pokemon2Div.appendChild(pokeTypes2);
    pokemon2Div.appendChild(pokeStats2);
    pokemonPair.appendChild(pokemonDiv)
    pokemonPair.appendChild(pokemon2Div)

    battleDiv.appendChild(pokemonPair);

    battleDiv.appendChild(rmButton);



//remove a Pokemon when Delete button is clicked (event delegation)
    rmButton.addEventListener('click',()=>{
        battleDiv.remove();
        battleCount --;
        output.textContent = `${battleCount} battles`;
    });

// append to battleLog
    battleLog.appendChild(battleDiv);
    battleCount ++;
    output.textContent = `${battleCount} battles`;



};

// clear all button ;resets battle log battleCount and errorMsg
clearAll.addEventListener('click',() =>{
    battleLog.textContent = '';
    battleCount = 0;
    output.textContent = `${battleCount} battles`;
    errorMsg.textContent = '';
});

