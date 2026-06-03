function inicio(){
        var op = window.document.querySelector("#op")
        var opcao = Number(op.value)
        var t = window.document.querySelector("#n")

        switch(opcao){
            case 1:
                MenuContas()
            break
        }
}

function MenuContas(){
    var painel = window.document.querySelector("#painel")

    painel.innerHTML =`
    <div class="menucontas">
        <h1>Menu Contas</h1>
        <p>[1] Cadastrar Conta</p>
        <p>[2] Listar Contas</p>
        <p>[3] Voltar</p>
        <input type="text" name="opmcont" id="opmcont"><br>
        <input type="button" class="btn" value="Submeter" onclick="opcaoContas()">
    </div>`
}

function opcaoContas(){
    var painel = window.document.querySelector("#painel")
    var opcao = Number(document.querySelector("#opmcont").value)
    switch(opcao){
        case 1:
            criarConta()
        break

        case 2:
            listarContas()
        break

        case 3:
            voltar()
    }
}

function criarConta(){
    var painel = window.document.querySelector("#painel")
 
    painel.innerHTML = `
    <h1>Criar Conta</h1>
    <p><input type="text" name="nm" id="nm" placeholder="Digite o seu nome"></p>
    <p><input type="password" name="snha1" id="snha1" placeholder="Crie a sua senha"></p>
    <p><input type="password" name="snha" id="snha" placeholder="Confirme a sua senha"></p>
    <p><input type="button" class="btn" value="Confirmar" onclick="confirmar()"></p>`
}

function confirmar(){
    var painel = window.document.querySelector("#painel")
    var senhai = Number(document.querySelector(`#snha1`).value)
    var senha = Number(document.querySelector(`#snha`).value)

    if(senhai != senha){
        painel.innerHTML += `<p class="erroSenha" id="erroSenha">As senhas não coincidem!</p>`
    }else{
        
    }

}
