alert("Bem-vindo ao meu site-portifólio ;)");

async function buscarCep(){
    try{
        let cep = document.getElementById("cep").value;
        let resposta = await fetch("https://brasilapi.com.br/api/cep/v2/" + cep);
        let dados = await resposta.json();

        document.getElementById("resultadoCep").innerHTML =
        "<strong>Rua:</strong> " + dados.street + "<br>" +
        "<strong>Bairro:</strong> " + dados.neighborhood + "<br>" +
        "<strong>Cidade:</strong> " + dados.city + "<br>" +
        "<strong>Estado:</strong> " + dados.state;
    }

    catch{
        document.getElementById("resultadoCep").innerHTML =
        "CEP não encontrado.";
    }
}

async function buscarCnpj(){
    try{
        let cnpj = document.getElementById("cnpj").value;
        cnpj = cnpj.replace(".", "");
        cnpj = cnpj.replace(".", "");
        cnpj = cnpj.replace("/", "");
        cnpj = cnpj.replace("-", "");

        let resposta = await fetch("https://brasilapi.com.br/api/cnpj/v1/" + cnpj);
        let dados = await resposta.json();

        document.getElementById("resultadoCnpj").innerHTML =
        "<strong>Razão Social:</strong> " + dados.razao_social + "<br>" +
        "<strong>Nome Fantasia:</strong> " + dados.nome_fantasia + "<br>" +
        "<strong>Município:</strong> " + dados.municipio + "<br>" +
        "<strong>UF:</strong> " + dados.uf + "<br>" +
        "<strong>Situação:</strong> " + dados.descricao_situacao_cadastral;
    }

    catch{
        document.getElementById("resultadoCnpj").innerHTML =
        "CNPJ não encontrado.";
    }
}

async function buscarDdd(){
    try{
        let ddd = document.getElementById("ddd").value;
        let resposta = await fetch("https://brasilapi.com.br/api/ddd/v1/" + ddd);
        let dados = await resposta.json();
        let cidades = "";
        for(let i = 0; i < dados.cities.length; i++){
            cidades = cidades + dados.cities[i] + "<br>";
        }

        document.getElementById("resultadoDdd").innerHTML =
        "<strong>Estado:</strong> " + dados.state + "<br><br>" +
        "<strong>Cidades:</strong><br>" +
        cidades;
    }
    catch{
        document.getElementById("resultadoDdd").innerHTML =
        "DDD não encontrado.";

    }

}