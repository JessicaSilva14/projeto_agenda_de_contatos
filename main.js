const form = document.getElementById('form-contato');
const corpoTabela = document.getElementById('corpo-tabela');

form.addEventListener('submit', function(e) {
    e.preventDefault(); // Impede o recarregue da página

    // Captura os valores dos inputs
    const inputNome = document.getElementById('nome-contato');
    const inputTelefone = document.getElementById('telefone-contato');

    // Cria uma nova linha na tabela
    let linha = '<tr>';
    linha += `<td>${inputNome.value}</td>`;
    linha += `<td>${inputTelefone.value}</td>`;
    linha += '</tr>';

    // Adiciona a linha ao conteúdo existente da tabela
    corpoTabela.innerHTML += linha;

    // Limpa os campos para o próximo cadastro
    inputNome.value = '';
    inputTelefone.value = '';
    inputNome.focus(); // Coloca o cursor de volta no campo Nome
});