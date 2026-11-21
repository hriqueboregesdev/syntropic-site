// Marcação do briefing (refeita em 19/11/2026: plano por serviço e passos que aparecem conforme o que o cliente escolhe).
// A lógica que usa estes ids fica em src/lib/briefing/formulario.js. Os preços são preenchidos pelo script a partir de
// src/lib/briefing/core.js (CONFIG), a mesma fonte do contrato.
export const HTML_FORMULARIO = `<main id="main-content" class="b-app">
  <div id="intro" class="b-intro">
    <p class="etiqueta">Briefing</p>
    <h1>Conte sobre o seu negócio.</h1>
    <p class="lead">Escreva do seu jeito, sem se preocupar em ficar bonito: essa parte é com a gente. Pode pular o que não souber.</p>
    <div class="destaque"><b>Quanto do seu tempo isso leva</b><p id="intro-tempo">Uns 10 a 15 minutos pelo celular. Fica salvo enquanto você preenche: pode parar e continuar depois. Fotos e logo você manda depois, pelo WhatsApp.</p></div>
  </div>

  <div class="progresso" id="progresso" aria-live="polite">
    <div class="txt"><span>Passo <b id="p-num">1</b> de <b id="p-tot"></b></span><span id="p-nome"></span></div>
    <div class="barra" role="progressbar" aria-label="Progresso do briefing" aria-valuemin="1" aria-valuenow="1"><i id="p-barra"></i></div>
  </div>

  <form id="f" novalidate autocomplete="on">
    <!-- plano: o que o cliente quer contratar -->
    <section class="painel" data-passo data-nome="Seu plano" aria-labelledby="t0">
      <h2 id="t0">Seu plano</h2>
      <p class="suave peq">Marque o que você quer. O valor aparece na hora e é o mesmo que vai para o contrato.</p>
      <fieldset><legend class="sr">Serviços</legend>
        <div class="opcoes">
          <label class="opcao opcao-plano"><input type="checkbox" name="plano" value="site"><span><span class="op-topo">Site <b data-preco="site"></b></span><small>O site completo da sua empresa, rápido no celular, com domínio e botão de WhatsApp.</small></span></label>
          <label class="opcao opcao-plano"><input type="checkbox" name="plano" value="google"><span><span class="op-topo">Perfil no Google <b data-preco="google"></b></span><small>O Perfil da Empresa criado ou arrumado, com fotos, horários e serviços.</small></span></label>
          <label class="opcao opcao-plano"><input type="checkbox" name="plano" value="whatsapp"><span><span class="op-topo">WhatsApp Business <b data-preco="whatsapp"></b></span><small>Perfil, boas-vindas, ausência, respostas prontas, etiquetas e catálogo com até 30 itens.</small></span></label>
        </div>
      </fieldset>
      <div class="plano-total" id="plano-total" aria-live="polite"></div>
      <div id="bloco-pagamento">
        <fieldset><legend>Como prefere pagar?</legend>
          <div class="opcoes">
            <label class="opcao"><input type="radio" name="pagamento" value="vista" checked><span>À vista, por Pix<small id="pg-vista">Na assinatura do contrato.</small></span></label>
            <label class="opcao"><input type="radio" name="pagamento" value="entrada"><span>Entrada e saldo<small id="pg-entrada">Metade na assinatura e metade antes da publicação do site.</small></span></label>
          </div>
        </fieldset>
        <label class="opcao" id="op-mensal"><input type="checkbox" name="mensal"><span><span class="op-topo">Assistência mensal <b data-preco="mensal"></b></span><small id="mensal-txt">Hospedagem, renovações, atualizações e suporte da equipe. Cancela quando quiser; o site continua seu.</small></span></label>
      </div>
      <label class="opcao"><input type="checkbox" name="sem_contrato"><span>Ainda não decidi<small>Responda só o briefing. A gente conversa e manda o contrato depois.</small></span></label>
    </section>

    <!-- sobre a empresa (todos) -->
    <section class="painel" data-passo data-nome="Sobre a empresa" aria-labelledby="t1" hidden>
      <h2 id="t1">Sobre a empresa</h2>
      <p class="suave peq">O básico para a gente entender o que você faz.</p>
      <div class="campo"><label for="empresa">Nome da empresa <span class="obrig" aria-hidden="true">*</span></label><span class="dica" id="d-empresa">Do jeito que deve aparecer para os clientes.</span><input id="empresa" name="empresa" required aria-describedby="d-empresa" autocomplete="organization"></div>
      <div class="campo"><label for="oquee">O que a empresa faz, em uma frase <span class="obrig" aria-hidden="true">*</span></label><span class="dica" id="d-oquee">Exemplo: clínica odontológica especializada em implantes.</span><input id="oquee" name="oquee" required aria-describedby="d-oquee"></div>
      <div class="campo"><label for="servicos">Seus principais serviços ou produtos</label><span class="dica" id="d-servicos">De 3 a 5, um por linha, do mais importante para o menos.</span><textarea id="servicos" name="servicos" aria-describedby="d-servicos"></textarea></div>
      <div class="campo"><label for="hero_servico">Qual serviço ou produto dá mais retorno para você?</label><span class="dica" id="d-hero">Ele ganha destaque.</span><input id="hero_servico" name="hero_servico" aria-describedby="d-hero"></div>
      <div class="campo"><label for="publico">Quem é o seu cliente ideal?</label><span class="dica" id="d-publico">Idade, cidade ou bairro, e o que ele procura quando chega até você.</span><textarea id="publico" name="publico" aria-describedby="d-publico"></textarea></div>
      <div class="campo"><label for="diferenciais">Por que escolhem você e não o concorrente?</label><span class="dica" id="d-dif">Exemplo: atendimento no mesmo dia, 20 anos de mercado, garantia.</span><textarea id="diferenciais" name="diferenciais" aria-describedby="d-dif"></textarea></div>
    </section>

    <!-- contato (todos) -->
    <section class="painel" data-passo data-nome="Contato" aria-labelledby="t2" hidden>
      <h2 id="t2">Contato</h2>
      <p class="suave peq">Como os clientes falam com você.</p>
      <div class="campo"><label for="whats">WhatsApp que recebe os clientes <span class="obrig" aria-hidden="true">*</span></label><span class="dica" id="d-whats">Com DDD.</span><input id="whats" name="whats" type="tel" inputmode="tel" data-mascara="tel" required placeholder="(35) 99999-9999" aria-describedby="d-whats" autocomplete="tel-national"></div>
      <div class="campo"><label for="endereco">Endereço do negócio</label><span class="dica" id="d-end">Só se você atende no local.</span><input id="endereco" name="endereco" aria-describedby="d-end" autocomplete="street-address"></div>
      <div class="campo"><label for="horario">Horário de funcionamento</label><span class="dica" id="d-hor">Exemplo: segunda a sexta das 8h às 18h, sábado das 8h às 12h.</span><input id="horario" name="horario" aria-describedby="d-hor"></div>
      <div class="campo"><label for="redes">Instagram e outras redes</label><span class="dica" id="d-redes">Pode colar o @ ou o link.</span><input id="redes" name="redes" aria-describedby="d-redes" autocapitalize="off"></div>
      <fieldset><legend>Você tem logo?</legend>
        <div class="opcoes">
          <label class="opcao"><input type="radio" name="logo" value="tenho, mando pelo WhatsApp" checked><span>Tenho, mando pelo WhatsApp</span></label>
          <label class="opcao"><input type="radio" name="logo" value="tenho, mando por e-mail"><span>Tenho, mando por e-mail</span></label>
          <label class="opcao"><input type="radio" name="logo" value="não tenho, pode criar um simples"><span>Não tenho, podem criar um simples</span></label>
          <label class="opcao"><input type="radio" name="logo" value="não tenho e não preciso"><span>Não tenho e não preciso</span></label>
        </div>
      </fieldset>
    </section>

    <!-- site: textos -->
    <section class="painel" data-passo data-servico="site" data-nome="Site: textos" aria-labelledby="t3" hidden>
      <h2 id="t3">Site: textos e jeito de falar</h2>
      <p class="suave peq">Se não tiver nada pronto, deixe em branco que a gente escreve.</p>
      <div class="campo"><label for="frases">Frases ou slogan que você já usa</label><textarea id="frases" name="frases"></textarea></div>
      <div class="campo"><label for="sobre_voce">Quer aparecer no site? Como você se apresenta?</label><span class="dica" id="d-sobre">Exemplo: "Somos a Clínica Sorriso, em Passos há 15 anos."</span><textarea id="sobre_voce" name="sobre_voce" aria-describedby="d-sobre"></textarea></div>
      <div class="campo"><label for="depoimentos">Elogios de clientes</label><span class="dica" id="d-dep">Cole o nome e o que a pessoa disse. Print do WhatsApp ou avaliação do Google também vale; pode mandar depois.</span><textarea id="depoimentos" name="depoimentos" aria-describedby="d-dep"></textarea></div>
      <fieldset><legend>Quer mostrar preços no site?</legend>
        <div class="opcoes">
          <label class="opcao"><input type="radio" name="precos" value="não, prefiro que chame no WhatsApp" checked><span>Não, prefiro que chamem no WhatsApp</span></label>
          <label class="opcao"><input type="radio" name="precos" value="sim, valores a partir de"><span>Sim, valores "a partir de"</span></label>
          <label class="opcao"><input type="radio" name="precos" value="sim, tabela completa"><span>Sim, tabela completa</span></label>
          <label class="opcao"><input type="radio" name="precos" value="não sei, sugira"><span>Não sei, me sugiram</span></label>
        </div>
      </fieldset>
      <fieldset><legend>Como o site deve falar com o cliente?</legend>
        <div class="opcoes">
          <label class="opcao"><input type="radio" name="tom" value="acolhedor e confiável" checked><span>Acolhedor e confiável</span></label>
          <label class="opcao"><input type="radio" name="tom" value="direto e profissional"><span>Direto e profissional</span></label>
          <label class="opcao"><input type="radio" name="tom" value="premium e sofisticado"><span>Sofisticado</span></label>
          <label class="opcao"><input type="radio" name="tom" value="descontraído, quase conversa"><span>Descontraído, quase uma conversa</span></label>
        </div>
      </fieldset>
    </section>

    <!-- site: visual -->
    <section class="painel" data-passo data-servico="site" data-nome="Site: fotos e visual" aria-labelledby="t4" hidden>
      <h2 id="t4">Site: fotos e visual</h2>
      <fieldset><legend>Quais fotos você tem e pode enviar?</legend><span class="dica">Marque tudo o que tiver. As fotos você manda depois pelo WhatsApp.</span>
        <div class="opcoes">
          <label class="opcao"><input type="checkbox" name="foto_fachada"><span>Fachada, loja ou consultório</span></label>
          <label class="opcao"><input type="checkbox" name="foto_equipe"><span>Equipe trabalhando</span></label>
          <label class="opcao"><input type="checkbox" name="foto_trabalhos"><span>Trabalhos prontos ou antes e depois</span></label>
          <label class="opcao"><input type="checkbox" name="foto_estrutura"><span>Estrutura interna ou equipamentos</span></label>
          <label class="opcao"><input type="checkbox" name="foto_nenhuma"><span>Nenhuma por enquanto<small>Usamos fotos profissionais de banco de imagens, sem custo para você.</small></span></label>
        </div>
      </fieldset>
      <div class="campo"><label for="cores">Cores que você quer no site</label><span class="dica" id="d-cores">Exemplo: azul e branco, ou "a cor do meu logo".</span><input id="cores" name="cores" aria-describedby="d-cores"></div>
      <fieldset><legend>Estilo que mais combina com você</legend>
        <div class="opcoes">
          <label class="opcao"><input type="radio" name="estilo" value="limpo e minimalista" checked><span>Limpo e simples</span></label>
          <label class="opcao"><input type="radio" name="estilo" value="sofisticado, com movimento"><span>Sofisticado, com movimento</span></label>
          <label class="opcao"><input type="radio" name="estilo" value="colorido e vibrante"><span>Colorido e alegre</span></label>
          <label class="opcao"><input type="radio" name="estilo" value="escuro e premium"><span>Escuro e elegante</span></label>
          <label class="opcao"><input type="radio" name="estilo" value="não sei, escolha o que combinar"><span>Não sei, escolham o que combinar</span></label>
        </div>
      </fieldset>
      <div class="campo"><label for="referencia">Algum site que você acha bonito?</label><span class="dica" id="d-ref">Pode ser de concorrente ou de qualquer negócio. Cole o link ou o nome.</span><input id="referencia" name="referencia" aria-describedby="d-ref" autocapitalize="off"></div>
    </section>

    <!-- google -->
    <section class="painel" data-passo data-servico="google" data-nome="Perfil no Google" aria-labelledby="t5" hidden>
      <h2 id="t5">Perfil no Google</h2>
      <p class="suave peq">Para o seu negócio aparecer certinho na busca e no mapa.</p>
      <fieldset><legend>Sua empresa já tem perfil no Google?</legend>
        <div class="opcoes">
          <label class="opcao"><input type="radio" name="g_perfil" value="tem e o cliente consegue acessar"><span>Tem, e eu consigo acessar</span></label>
          <label class="opcao"><input type="radio" name="g_perfil" value="tem, mas o cliente não consegue acessar"><span>Tem, mas não sei acessar</span></label>
          <label class="opcao"><input type="radio" name="g_perfil" value="não tem"><span>Não tem</span></label>
          <label class="opcao"><input type="radio" name="g_perfil" value="não sabe" checked><span>Não sei</span></label>
        </div>
      </fieldset>
      <div class="campo"><label for="g_link">Link do perfil</label><span class="dica" id="d-glink">Se tiver: abra o seu negócio no Google Maps, toque em Compartilhar e cole aqui.</span><input id="g_link" name="g_link" aria-describedby="d-glink" autocapitalize="off"></div>
      <div class="campo"><label for="g_categoria">Que tipo de negócio é?</label><span class="dica" id="d-gcat">Exemplo: dentista, restaurante, salão de beleza, oficina mecânica.</span><input id="g_categoria" name="g_categoria" aria-describedby="d-gcat"></div>
      <fieldset><legend>Como você atende?</legend>
        <div class="opcoes">
          <label class="opcao"><input type="radio" name="g_atendimento" value="os clientes vão até o local" checked><span>Os clientes vêm até mim</span></label>
          <label class="opcao"><input type="radio" name="g_atendimento" value="vai até os clientes"><span>Eu vou até os clientes</span></label>
          <label class="opcao"><input type="radio" name="g_atendimento" value="os dois"><span>Os dois</span></label>
        </div>
      </fieldset>
      <div class="campo"><label for="g_area">Cidades ou bairros que você atende</label><span class="dica" id="d-garea">Exemplo: Passos, São Sebastião do Paraíso e região.</span><input id="g_area" name="g_area" aria-describedby="d-garea"></div>
      <div class="campo"><label for="g_email">E-mail do Google da empresa</label><span class="dica" id="d-gmail">Se tiver um Gmail da empresa. Senha nunca: a gente combina o acesso com segurança.</span><input id="g_email" name="g_email" type="email" inputmode="email" aria-describedby="d-gmail" autocapitalize="off"></div>
    </section>

    <!-- whatsapp -->
    <section class="painel" data-passo data-servico="whatsapp" data-nome="WhatsApp Business" aria-labelledby="t6" hidden>
      <h2 id="t6">WhatsApp Business</h2>
      <p class="suave peq">Para o seu WhatsApp atender bem desde a primeira mensagem. Deixe em branco o que preferir que a gente escreva.</p>
      <div class="campo"><label for="w_numero">Número que vamos configurar</label><span class="dica" id="d-wnum">Se for o mesmo que recebe os clientes, pode deixar em branco.</span><input id="w_numero" name="w_numero" type="tel" inputmode="tel" data-mascara="tel" aria-describedby="d-wnum" autocomplete="tel-national"></div>
      <fieldset><legend>Qual aplicativo você usa hoje nesse número?</legend>
        <div class="opcoes">
          <label class="opcao"><input type="radio" name="w_app" value="já usa o WhatsApp Business"><span>Já uso o WhatsApp Business</span></label>
          <label class="opcao"><input type="radio" name="w_app" value="usa o WhatsApp comum"><span>Uso o WhatsApp comum</span></label>
          <label class="opcao"><input type="radio" name="w_app" value="não sabe" checked><span>Não sei</span></label>
        </div>
      </fieldset>
      <div class="campo"><label for="w_boas_vindas">Mensagem de boas-vindas</label><span class="dica" id="d-wbv">A primeira mensagem que o cliente recebe.</span><textarea id="w_boas_vindas" name="w_boas_vindas" aria-describedby="d-wbv"></textarea></div>
      <div class="campo"><label for="w_ausencia">Mensagem fora do horário</label><span class="dica" id="d-waus">O que o cliente recebe quando você não está atendendo.</span><textarea id="w_ausencia" name="w_ausencia" aria-describedby="d-waus"></textarea></div>
      <div class="campo"><label for="w_faq">Perguntas que sempre chegam, com a resposta</label><span class="dica" id="d-wfaq">Uma por linha. Exemplo: "Aceita cartão? Sim, débito e crédito."</span><textarea id="w_faq" name="w_faq" aria-describedby="d-wfaq"></textarea></div>
      <div class="campo"><label for="w_catalogo">Catálogo: produtos ou serviços</label><span class="dica" id="d-wcat">Um por linha: nome, preço e uma descrição curta. Até 30 itens. As fotos você manda depois.</span><textarea id="w_catalogo" name="w_catalogo" class="alto" aria-describedby="d-wcat" placeholder="Limpeza de pele, R$ 150, 1 hora, inclui hidratação"></textarea><span class="contador" id="w-contador" aria-live="polite"></span></div>
      <div class="campo"><label for="w_etiquetas">Etiquetas para organizar os clientes</label><span class="dica" id="d-weti">Exemplo: novo cliente, orçamento enviado, pago, retorno.</span><input id="w_etiquetas" name="w_etiquetas" aria-describedby="d-weti"></div>
    </section>

    <!-- o que não fazer (todos) -->
    <section class="painel" data-passo data-nome="O que não fazer" aria-labelledby="t7" hidden>
      <h2 id="t7">O que não pode ter</h2>
      <p class="suave peq">Esta parte é importante: o que você escrever aqui a gente trata como regra.</p>
      <div class="campo"><label for="nao_fazer">O que você não quer de jeito nenhum?</label><span class="dica" id="d-nao">Um por linha. Exemplo: nada de vermelho; não mostrar preço.</span><textarea id="nao_fazer" name="nao_fazer" aria-describedby="d-nao"></textarea></div>
      <div class="campo"><label for="extras">Algo mais que a gente precisa saber?</label><textarea id="extras" name="extras"></textarea></div>
    </section>

    <!-- dados (com contrato) ou resumo (sem contrato) -->
    <section class="painel" data-passo data-nome="Seus dados" aria-labelledby="t8" hidden>
      <h2 id="t8">Seus dados</h2>
      <p class="suave peq" data-so-contrato>Usados no contrato. Confira com calma: é o documento oficial.</p>
      <div class="linha2">
        <div class="campo"><label for="resp_nome">Seu nome <span class="obrig" aria-hidden="true">*</span></label><input id="resp_nome" name="resp_nome" required autocomplete="name"></div>
        <div class="campo"><label for="resp_email">Seu e-mail</label><input id="resp_email" name="resp_email" type="email" inputmode="email" autocomplete="email" autocapitalize="off"></div>
      </div>

      <div data-so-contrato>
        <fieldset><legend>O contrato será em nome de</legend>
          <div class="opcoes">
            <label class="opcao"><input type="radio" name="c_tipo" value="pf" checked><span>Pessoa física<small>No seu nome, com CPF</small></span></label>
            <label class="opcao"><input type="radio" name="c_tipo" value="pj"><span>Empresa<small>Com CNPJ</small></span></label>
          </div>
        </fieldset>
        <div class="campo"><label for="c_nome" id="l-c_nome">Nome completo <span class="obrig" aria-hidden="true">*</span></label><input id="c_nome" name="c_nome" data-req-contrato autocomplete="name"></div>
        <div class="campo"><label for="c_doc" id="l-c_doc">CPF <span class="obrig" aria-hidden="true">*</span></label><input id="c_doc" name="c_doc" data-mascara="doc" inputmode="numeric" data-req-contrato></div>
        <div class="linha2" data-so-pj hidden>
          <div class="campo"><label for="c_rep_nome">Quem assina pela empresa <span class="obrig" aria-hidden="true">*</span></label><input id="c_rep_nome" name="c_rep_nome" autocomplete="name"></div>
          <div class="campo"><label for="c_rep_cpf">CPF de quem assina <span class="obrig" aria-hidden="true">*</span></label><input id="c_rep_cpf" name="c_rep_cpf" data-mascara="doc" inputmode="numeric"></div>
        </div>
        <div class="campo"><label for="c_end">Endereço completo <span class="obrig" aria-hidden="true">*</span></label><span class="dica" id="d-cend">Rua, número, bairro e CEP.</span><input id="c_end" name="c_end" data-req-contrato aria-describedby="d-cend" autocomplete="street-address"></div>
        <div class="linha2">
          <div class="campo"><label for="c_cidade">Cidade e estado <span class="obrig" aria-hidden="true">*</span></label><input id="c_cidade" name="c_cidade" data-req-contrato placeholder="Passos/MG" autocomplete="address-level2"></div>
          <div class="campo"><label for="c_whats">WhatsApp para o contrato <span class="obrig" aria-hidden="true">*</span></label><input id="c_whats" name="c_whats" type="tel" inputmode="tel" data-mascara="tel" data-req-contrato autocomplete="tel-national"></div>
        </div>
        <label class="opcao"><input type="checkbox" name="portfolio" checked><span>Autorizo mostrar o meu projeto no portfólio da Syntropic<small>Você pode mudar de ideia depois.</small></span></label>
      </div>

      <div data-sem-contrato>
        <p class="rotulo mt">Resumo do que você respondeu</p>
        <div class="doc rolagem" id="resumo"></div>
        <p class="peq suave">Quer mudar algo? Use o botão Voltar. Nada se perde.</p>
      </div>
    </section>

    <!-- contrato -->
    <section class="painel" data-passo data-nome="Contrato" data-so-contrato aria-labelledby="t9" hidden>
      <h2 id="t9">Seu contrato</h2>
      <div class="resumo-pacote" id="pacote"></div>
      <p class="peq suave dica-rolar">Role dentro do quadro para ler o contrato inteiro.</p>
      <div class="doc rolagem" id="contrato" tabindex="0" aria-label="Texto do contrato"></div>
      <fieldset class="mt"><legend>Como você prefere assinar?</legend>
        <div class="opcoes">
          <label class="opcao"><input type="radio" name="modo" value="eletronica" checked><span>Agora, pelo celular<small>Assinatura com o dedo na tela ou foto da assinatura.</small></span></label>
          <label class="opcao"><input type="radio" name="modo" value="papel"><span>No papel<small>Você recebe as duas vias para imprimir e assinar à mão.</small></span></label>
        </div>
      </fieldset>
      <div id="bloco-ass">
        <p class="rotulo">Sua assinatura</p>
        <div class="campo" id="pad"></div>
        <label class="opcao campo"><input type="checkbox" id="aceite"><span>Li o contrato e concordo com todas as cláusulas.<small>Ficam registrados nome, documento, data, hora e endereço IP, como prova da assinatura.</small></span></label>
      </div>
    </section>

    <div class="campo mt" id="consentimento" hidden>
      <label class="opcao"><input type="checkbox" name="lgpd" id="lgpd"><span>Concordo que meus dados sejam usados somente para este projeto e para o contrato.<small>Não vendemos nem repassamos seus dados. Você pode pedir para apagar quando quiser. Lei 13.709/2018 (LGPD). <a href="/privacidade" target="_blank" rel="noopener">Política de privacidade</a>.</small></span></label>
    </div>
    <div class="sr" aria-hidden="true"><label for="site_url">Não preencha</label><input id="site_url" name="site_url" tabindex="-1" autocomplete="off"></div>
    <div id="envio-aviso" hidden></div>

    <div class="navpassos" id="nav">
      <button type="button" class="btn contorno voltar" id="voltar" hidden>Voltar</button>
      <button type="button" class="btn" id="avancar">Continuar</button>
      <button type="submit" class="btn acento" id="enviar" hidden>Enviar</button>
    </div>
    <p class="salvo" id="salvo" aria-live="polite"></p>
  </form>

  <section id="pronto" hidden tabindex="-1" aria-labelledby="t-pronto">
    <p class="etiqueta" id="pronto-etiqueta">Recebido</p>
    <h2 id="t-pronto" class="b-h1">Obrigado! Recebemos tudo.</h2>
    <p class="lead" id="pronto-txt"></p>
    <div id="pronto-aviso" hidden></div>
    <div class="painel" id="pronto-contrato" hidden>
      <h2 id="pc-tit">Sua via do contrato</h2>
      <p class="suave" id="pc-txt"></p>
      <div class="acoes">
        <a class="btn" id="pc-pdf" href="#" target="_blank" rel="noopener">Baixar minha via (PDF)</a>
        <a class="btn contorno" id="pc-zap" href="#" target="_blank" rel="noopener">Guardar no meu WhatsApp</a>
      </div>
    </div>
    <div class="painel">
      <h2 id="copia-tit">Cópia do briefing</h2>
      <p class="suave" id="copia-txt">Já chegou para a gente. Se quiser, guarde uma cópia.</p>
      <div class="acoes">
        <button type="button" class="btn contorno" id="b-baixar">Baixar uma cópia</button>
        <a class="btn contorno" id="b-zap" href="#" target="_blank" rel="noopener">Enviar pelo WhatsApp</a>
      </div>
    </div>
    <p><button type="button" class="btn texto" id="b-novo">Preencher outro briefing</button></p>
  </section>
</main>`;
export const HTML_VIA = `<main id="main-content" class="b-app b-largo">
  <p id="carregando" class="suave nao-imprimir">Carregando o contrato…</p>
  <div id="falha" class="nao-imprimir" hidden></div>
  <div class="barra-acoes" id="acoes" hidden>
    <button type="button" class="btn" id="b-print">Baixar PDF ou imprimir</button>
    <a class="btn contorno" id="b-zap" href="#" target="_blank" rel="noopener">Enviar pelo WhatsApp</a>
  </div>
  <p class="peq suave nao-imprimir barra-acoes" id="dica-pdf" hidden></p>
  <section class="painel nao-imprimir barra-acoes" id="assinar-contratada" hidden>
    <p class="etiqueta">Só para a Syntropic</p>
    <h2>Assinar a via da contratada</h2>
    <p class="peq suave">Confira o contrato abaixo antes de assinar. Ficam registrados data, hora e endereço IP.</p>
    <div class="campo" id="pad-contratada"></div>
    <label class="opcao campo"><input type="checkbox" id="aceite-contratada"><span>Conferi o contrato e concordo com todas as cláusulas, em nome da contratada.</span></label>
    <div id="ass-aviso" hidden></div>
    <button type="button" class="btn" id="b-assinar">Assinar como contratada</button>
  </section>
  <div id="folhas"></div>
</main>`;
export const HTML_VERIFICAR = `<main id="main-content" class="b-app">
  <p class="etiqueta">Verificação</p>
  <h1>Conferir um contrato</h1>
  <div id="res" class="suave">Carregando…</div>
</main>`;
