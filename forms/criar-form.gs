/**
 * Cria o Google Form "Briefing — Prévia do site".
 * Como usar: script.google.com > Novo projeto > colar este código > Executar `criarForm`.
 * O link do formulário e o de edição aparecem em "Registro de execução".
 *
 * Observação: Apps Script não cria perguntas de upload de arquivo.
 * Para receber fotos/logo direto no Form, adicione manualmente "Upload de arquivo"
 * nas perguntas da seção 3 (exige que a Dra. faça login no Google).
 */
var FORM_ID = '1LzmDWoZDJRRy13_yHqr30owKOAV2Jj1TLTBN6jjF1Dk';

/** Altera o form existente: apaga as perguntas atuais e recria tudo. */
function atualizarForm() {
  var form = FormApp.openById(FORM_ID);
  form.getItems().forEach(function (item) { form.deleteItem(item); });
  montar(form);
}

function criarForm() {
  montar(FormApp.create('Briefing — Prévia do site'));
}

function montar(form) {
  form.setDescription(
    'Dra., para desenvolver uma prévia do seu site e conseguir apresentar algo que realmente ' +
    'represente seu trabalho, gostaria de reunir algumas informações.\n\n' +
    'Não precisa ter tudo organizado ou possuir uma identidade visual pronta. A ideia é utilizar ' +
    'essas informações como base para desenvolver uma apresentação profissional da sua marca na internet.'
  );
  form.setProgressBar(true);
  form.setConfirmationMessage('Obrigado, Dra.! Recebi suas informações e em breve envio a prévia do site.');

  // 1. Sobre você
  form.addSectionHeaderItem().setTitle('1. Sobre você');
  form.addMultipleChoiceItem()
    .setTitle('Confirma estes dados que vimos no seu Instagram?')
    .setHelpText('Carmen Zamarian · Tricologia & Transplante Capilar · CRM-SC 44378 · Balneário Camboriú (SC)')
    .setChoiceValues(['Sim, está tudo certo', 'Quero corrigir algo (escreva abaixo)'])
    .setRequired(true);
  form.addTextItem().setTitle('Correções (nome completo, especialidade etc.)');
  form.addTextItem().setTitle('RQE (se houver)');
  form.addParagraphTextItem()
    .setTitle('Formação e experiência profissional')
    .setHelpText('Faculdade, residência/especialização, cursos, anos de atuação. Vimos a mentoria com @dr_marcelo_ravasio — vale citar no site?');

  // 2. Procedimentos
  form.addPageBreakItem().setTitle('2. Procedimentos');
  form.addCheckboxItem()
    .setTitle('Quais procedimentos realiza?')
    .setChoiceValues([
      'Transplante capilar (couro cabeludo)',
      'Transplante de barba',
      'Transplante de sobrancelha',
      'Tratamento clínico de queda capilar (tricologia)'
    ])
    .showOtherOption(true);
  form.addCheckboxItem()
    .setTitle('Quais técnicas de transplante utiliza?')
    .setChoiceValues(['FUE', 'FUT'])
    .showOtherOption(true);
  form.addParagraphTextItem()
    .setTitle('Tratamentos para queda que oferece')
    .setHelpText('Ex.: MMP, laser, PRP, medicação oral/tópica…');

  // 3. Identidade visual
  form.addPageBreakItem()
    .setTitle('3. Identidade visual')
    .setHelpText('Cole o link de uma pasta (Google Drive, WeTransfer etc.) ou diga se prefere enviar pelo WhatsApp.');
  form.addParagraphTextItem().setTitle('Fotos profissionais suas');
  form.addParagraphTextItem().setTitle('Fotos da clínica ou consultório');
  form.addParagraphTextItem().setTitle('Logotipo, caso tenha');
  form.addParagraphTextItem()
    .setTitle('Fotos de resultados de procedimentos')
    .setHelpText('Somente se possuir autorização dos pacientes para divulgação.');

  // 4. Contato
  form.addPageBreakItem().setTitle('4. Contato');
  form.addTextItem().setTitle('WhatsApp para agendamentos');
  form.addParagraphTextItem()
    .setTitle('Endereço completo da clínica em Balneário Camboriú')
    .setHelpText('Se tiver, cole também o link do Google Maps. Instagram já temos: @dra.carmenzamarian.');

  // 5. Diferenciais
  form.addPageBreakItem().setTitle('5. Diferenciais');
  form.addParagraphTextItem().setTitle('O que considera seu principal diferencial?');
  form.addParagraphTextItem().setTitle('Qual perfil de paciente costuma atender?');
  form.addParagraphTextItem()
    .setTitle('Existe alguma mensagem ou posicionamento que gostaria de transmitir aos pacientes?');

  Logger.log('Link para enviar: ' + form.getPublishedUrl());
  Logger.log('Link de edição: ' + form.getEditUrl());
}
