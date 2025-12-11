function filmes(){
    let nome = prompt("Digite o nome do filme")
    let ano = parseInt(prompt("Digite o ano de lançamento"))
    let tempo = parseInt(prompt("Digite o tempo do filme em minutos"))
    let genero = prompt("Digite o genero do filme")
    let assitiu = confirm("Você ja assistiu esse filme")

    alert("Filme:"+
        "\nNome: " + nome+
        "\nAno de lançamento: " + ano +
        "\nTempo de duração: " + tempo +
        "\nGênero: " + genero+
        "\nJá assistiu o filme: " + assitiu
    )
}

function compra(){
    let nome = prompt("Digite o nome do produto")
    let precouni = parseFloat(prompt("Digite o preço unitario"))
    let quantidade = parseInt(prompt("Digite a quantidade da compra"))
    let precototal = precouni * quantidade;
    let premium = confirm("Você assina o premium")
    if(premium===true){
        precototal = precototal * 0.9
    }

    alert("Produto: " + nome +
        "\nPreço unitario: " + precouni +
        "\nQuantidade: " + quantidade + 
        "\nPossui o premium: " + premium +
        "\nPreço total: " + precototal
    )
}

function aluno(){
    let nome = prompt("Digite o nome do aluno")
    let nota1 = parseFloat(prompt("Digite a primeira nota"))
    let nota2 = parseFloat(prompt("Digite a segunda nota"))
    let nota3 = parseFloat(prompt("Digite a terceira nota"))
    let soma = nota1 + nota2 + nota3
    let media = soma / 3
    let situacao= ""
    if( media >6.99){
        situacao = "Aprovado"
    }
    else if(media<5){
        situacao = " Reprovado"
    }
    else{
        situacao = "Recuperação"
    }
        

    alert("Nome: " + nome + 
        "\nNota 1: " + nota1 +
        "\nNota 2: " + nota2 +
        "\nNota 3: " + nota3 +
        "\nMedia: " + media +
        "\nSituação: " + situacao
    )
}

function carro(){
    let modelo = prompt("Digite o modelo do carro")
    let ano = parseInt(prompt("Digite o ano do carro"))
    let valor = parseFloat(prompt("Digite o valo do carro"))
    let parcelas = parseInt(prompt("Digite o numero de parcelas"))
    let valorparcela = valor / parcelas
    let seguro = confirm("Deseja incluir seguro:")
    if( seguro === true){
        valorparcela = valorparcela + 150
    }

    alert("Modelo: " + modelo +
        "\nAno: " + ano +
        "\nvalor: " + valor + 
        "\nNumero de parcelas: " + parcelas +
        "\nSeguro: " + seguro +
        "\nValor das parcelas: " + valorparcela
    )
}

function jogo(){
    let nome = prompt("Digite o nome do jogo")
    let horas = parseInt(prompt("Digite o numero de horas jogadas por dia"))
    let dias = parseInt(prompt("Digite o numero de dias jogados por semena"))
    let horassemana = horas * dias
    let online = confirm("O jogo é online?")

    alert("Nome: " + nome + 
        "\nDoras jogadas por dias: " + horas +
        "\nDias jogados por semana: " + dias +
        "\nOnline: " + online +
        "\nTotal de horas semanais" + horassemana
    )
}

function restaurante(){
    let nome = prompt("Digite o nome do restaurante ")
    let conta = parseFloat(prompt("Digite o valor da conta"))
    let pessoas = parseInt(prompt("Digite o numero de pessoas na mesa"))
    let taxa = confirm("Será incluso taxa de serviço")
    if(taxa===true){
        conta = conta * 1.10
    }
    let vp = conta/pessoas

    alert("Restaurante: " + nome +
        "\nValor da conta: " + conta +
        "\nNumero de pessoas: " + pessoas +
        "\nTaxa: " + taxa + 
        "\nValor por pessoa: " + vp
    )
}

function salario(){
    let nome = prompt("Digite o nome do funcionario")
    let salariobase = parseFloat(prompt("Digite o valor do sálario base"))
    let horas = parseFloat(prompt("Digite o valor de horas extras no mês"))
    let desconto = parseFloat(prompt("Digite o valor dp desconto"))
    let salario = salariobase + horas - desconto
    let imposto = ("")
    if(salario > 2999){
        imposto = "Alto"
    }
    else{
        imposto = "Padrão"
    }

    alert("Funcionario: " + nome +
        "\nSalario base: " + salariobase +
        "\nValor das horas extras: " + horas +
        "\nValor dos descontos: " + desconto +
        "\nImposto: " + imposto +
        "\nSalario: " + salario
    )
}

function banco(){
    let nome = prompt("Digite o nome do cliente")
    let saldo = parseFloat(prompt("Digite o saldo da conta"))
    let deposito = parseFloat(prompt("Digite o valor do deposito"))
    saldo = saldo + deposito
    let saque = parseFloat(prompt("Digite o valor do saque"))
    let possivel = ""
    if(saque < saldo){
        saldo = saldo - saque
        possivel = "concluido"
    }
    else{
        possivel = "Não foi possivel concluir o saque"
    }

    alert("Nome: " + nome +
        "\nDeposito: " + deposito +
        "\nSaque: " + saque +
        "\nFoi possivel fazer o saque: " + possivel + 
        "\nSaldo: " + saldo
    )
}
