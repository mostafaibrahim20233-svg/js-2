var quotes = [
    {
        quote :' “When your servant brings your food to you, if you do not ask him to join you, then at least ask him to take one or two handfuls, for he has suffered from its heat (while cooking it) and has taken pains to cook it nicely” -Prophet Mohammad',
    },
    {
        quote : '“What destroyed the nations preceding you, was that if a noble amongst them stole, they would forgive him, and if a poor person amongst them stole, they would inflict legal punishment on him. By God, if Fatima, the daughter of Muhammad stole, I would cut off her hand” -Prophet Mohammad',
    },
    {
        quote : '“The most honorable amongst the people are the most righteous amongst you” -Prophet Mohammad',
    },
    {
        quote : '“All mankind is from Adam and Eve, a white has no superiority over black nor a black has any superiorit over white except by piety and good action” -Prophet Mohammad',
    },
    {
        quote: '“Removing harmful things from the road is an act of charity” ― Prophet Mohammad'
    },
    {
        quote: '“Give food to the hungry, Pay a visit to the sick and Set free the one in captivity” ― Prophet Mohammad'
    }
]


var clickButton = document.getElementById('click');
var quoteOutput = document.getElementById('demo');
var count = quotes.length;
var lastIndex = -1;

function generateRandom(){
    var availableCount = count - 1
    var tempIndex = Math.floor(Math.random() * availableCount); 
    var randomIndex = tempIndex;
    if (tempIndex >= lastIndex && lastIndex !== -1) {
        randomIndex += 1;
    }
    lastIndex = randomIndex;

    var selectedQuote = quotes[randomIndex];
    quoteOutput.textContent = selectedQuote.quote;
    
    
}

if(clickButton){
    clickButton.addEventListener('click', generateRandom);
}