import {menu, player, computer, result} from './functions.js'


function main(){
    while(true){
        menu()
        let choicePlayer = player()
        let choiceComputer = computer()
        console.log(`Você escolheu: ${choicePlayer}!
                     O computador escolheu: ${choiceComputer}!`)
        console.log(result(choicePlayer,choiceComputer))
        break
    }
}

main()