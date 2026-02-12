// Menu do jogo
export function menu(){
    console.log(
`${"=".repeat(60)}
    Bem vindo ao jogo Pedra, Papel e Tesoura.
    Vamos Jogar !
    Escolha uma das opcoes abaixo:
    1. Pedra
    2. Papel
    3. Tesoura.
    4. Sair.
${"=".repeat(60)}
    `)
}

// Definindo escolha do player
export function player(){
    let choice = 1

    switch(choice){
        case 3:
            return "Tesoura"
        case 2:
            return "Papel"
        case 1:
            return "Pedra"
    }
}

// Definindo escolha do computador
export function computer(){
    const options = ["Pedra", "Papel", "Tesoura"]
    let choice = Math.floor(Math.random() * options.length)
    return options[choice]
}

// Lógica do jogo
export function result(player, computer){
    if (player === computer){
        return "Empate!"
    }else if( (player === 'Pedra' && computer === 'Tesoura') || 
              (player === 'Papel' && computer === 'Pedra') ||
              (player === 'Tesoura' && computer === 'Papel')
            ){
                return 'Você Ganhou!'
    }else{
        return 'Você Perdeu!'
    }
}