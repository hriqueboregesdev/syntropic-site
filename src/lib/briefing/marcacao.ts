// Marcação gerada a partir das páginas testadas do briefing (syntropic-studio/ferramentas/documentos).
// A lógica que usa estes ids fica em src/lib/briefing/*.js.
export const HTML_FORMULARIO = `<main id="main-content" class="b-app">
  <div id="intro">
    <p class="etiqueta">Briefing do site</p>
    <h1>Conte sobre o seu negócio.</h1>
    <p class="lead">Escreva do seu jeito, sem se preocupar em ficar bonito: essa parte é com a gente. Pode pular o que não souber.</p>
    <div class="escuro clay"><b>Quanto do seu tempo isso leva</b><p id="intro-tempo">Uns 10 minutos pelo celular. Fotos e logo você manda depois, pelo WhatsApp.</p></div>
  </div>

  <div class="progresso" id="progresso" aria-live="polite">
    <div class="txt"><span>Passo <b id="p-num">1</b> de <b id="p-tot">6</b></span><span id="p-nome"></span></div>
    <div class="barra" role="progressbar" aria-label="Progresso do briefing" aria-valuemin="1" aria-valuenow="1"><i id="p-barra"></i></div>
  </div>

  <form id="f" novalidate autocomplete="on">
    <!-- 1 -->
    <section class="painel" data-passo data-nome="Sobre a empresa" aria-labelledby="t1">
      <h2 id="t1">Sobre a empresa</h2>
      <p class="suave peq">O básico para a gente entender o que você faz.</p>
      <div class="campo"><label for="empresa">Nome da empresa <span class="obrig" aria-hidden="true">*</span></label><span class="dica" id="d-empresa">Do jeito que deve aparecer no site.</span><input id="empresa" name="empresa" required aria-describedby="d-empresa" autocomplete="organization"></div>
      <div class="campo"><label for="oquee">O que a empresa faz, em uma frase <span class="obrig" aria-hidden="true">*</span></label><span class="dica" id="d-oquee">Exemplo: clínica odontológica especializada em implantes.</span><input id="oquee" name="oquee" required aria-describedby="d-oquee"></div>
      <div class="campo"><label for="servicos">Seus principais serviços ou produtos</label><span class="dica" id="d-servicos">De 3 a 5, um por linha, do mais importante para o menos.</span><textarea id="servicos" name="servicos" aria-describedby="d-servicos"></textarea></div>
      <div class="campo"><label for="hero_servico">Qual serviço dá mais retorno para você?</label><span class="dica" id="d-hero">O site vai dar destaque a ele.</span><input id="hero_servico" name="hero_servico" aria-describedby="d-hero"></div>
      <div class="campo"><label for="publico">Quem é o seu cliente ideal?</label><span class="dica" id="d-publico">Idade, cidade ou bairro, e o que ele procura quando chega até você.</span><textarea id="publico" name="publico" aria-describedby="d-publico"></textarea></div>
      <div class="campo"><label for="diferenciais">Por que escolhem você e não o concorrente?</label><span class="dica" id="d-dif">Exemplo: atendimento no mesmo dia, 20 anos de mercado, garantia.</span><textarea id="diferenciais" name="diferenciais" aria-describedby="d-dif"></textarea></div>
    </section>

    <!-- 2 -->
    <section class="painel" data-passo data-nome="Contato" aria-labelledby="t2" hidden>
      <h2 id="t2">Contato</h2>
      <p class="suave peq">Como os clientes vão falar com você pelo site.</p>
      <div class="campo"><label for="whats">WhatsApp que vai receber os clientes <span class="obrig" aria-hidden="true">*</span></label><span class="dica" id="d-whats">Com DDD.</span><input id="whats" name="whats" type="tel" inputmode="tel" data-mascara="tel" required placeholder="(35) 99999-9999" aria-describedby="d-whats" autocomplete="tel-national"></div>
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

    <!-- 3 -->
    <section class="painel" data-passo data-nome="Textos" aria-labelledby="t3" hidden>
      <h2 id="t3">Textos e jeito de falar</h2>
      <p class="suave peq">Se não tiver nada pronto, deixe em branco que a gente escreve.</p>
      <div class="campo"><label for="frases">Frases ou slogan que você já usa</label><textarea id="frases" name="frases"></textarea></div>
      <div class="campo"><label for="sobre_voce">Quer aparecer no site? Como você se apresenta?</label><span class="dica" id="d-sobre">Exemplo: "Sou o Dr. João, dentista há 15 anos em Passos."</span><textarea id="sobre_voce" name="sobre_voce" aria-describedby="d-sobre"></textarea></div>
      <div class="campo"><label for="depoimentos">Elogios de clientes</label><span class="dica" id="d-dep">Cole o nome e o que a pessoa disse. Print do WhatsApp ou avaliação do Google também vale, pode mandar depois.</span><textarea id="depoimentos" name="depoimentos" aria-describedby="d-dep"></textarea></div>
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

    <!-- 4 -->
    <section class="painel" data-passo data-nome="Fotos e visual" aria-labelledby="t4" hidden>
      <h2 id="t4">Fotos e visual</h2>
      <fieldset><legend>Quais fotos você tem e pode enviar?</legend><span class="dica">Marque tudo o que tiver. As fotos você manda depois pelo WhatsApp.</span>
        <div class="opcoes">
          <label class="opcao"><input type="checkbox" name="foto_fachada"><span>Fachada, loja ou consultório</span></label>
          <label class="opcao"><input type="checkbox" name="foto_equipe"><span>Equipe ou você trabalhando</span></label>
          <label class="opcao"><input type="checkbox" name="foto_trabalhos"><span>Trabalhos prontos ou antes e depois</span></label>
          <label class="opcao"><input type="checkbox" name="foto_estrutura"><span>Estrutura interna ou equipamentos</span></label>
          <label class="opcao"><input type="checkbox" name="foto_nenhuma"><span>Nenhuma por enquanto<small>A gente usa fotos profissionais de banco de imagens, sem custo para você.</small></span></label>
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

    <!-- 5 -->
    <section class="painel" data-passo data-nome="O que não fazer" aria-labelledby="t5" hidden>
      <h2 id="t5">O que não pode ter no site</h2>
      <p class="suave peq">Esta parte é importante: o que você escrever aqui a gente trata como regra.</p>
      <div class="campo"><label for="nao_fazer">O que você não quer de jeito nenhum?</label><span class="dica" id="d-nao">Um por linha. Exemplo: nada de vermelho; não mostrar preço.</span><textarea id="nao_fazer" name="nao_fazer" aria-describedby="d-nao"></textarea></div>
      <div class="campo"><label for="extras">Algo mais que a gente precisa saber?</label><textarea id="extras" name="extras"></textarea></div>
    </section>

    <!-- 6: dados (com contrato) ou envio (sem contrato) -->
    <section class="painel" data-passo data-nome="Seus dados" aria-labelledby="t6" hidden>
      <h2 id="t6">Seus dados</h2>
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
        <label class="opcao"><input type="checkbox" name="portfolio" checked><span>Autorizo mostrar o meu site no portfólio da Syntropic<small>Você pode mudar de ideia depois.</small></span></label>
      </div>

      <div data-sem-contrato>
        <p class="rotulo mt">Resumo do que você respondeu</p>
        <div class="doc rolagem" id="resumo"></div>
        <p class="peq suave">Quer mudar algo? Use o botão Voltar. Nada se perde.</p>
      </div>
    </section>

    <!-- 7: contrato (só com link de contrato) -->
    <section class="painel" data-passo data-nome="Contrato" data-so-contrato aria-labelledby="t7" hidden>
      <h2 id="t7">Seu contrato</h2>
      <div class="resumo-pacote" id="pacote"></div>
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
    <p class="etiqueta">Recebido</p>
    <h1 id="t-pronto">Obrigado! Recebemos tudo.</h1>
    <p class="lead" id="pronto-txt"></p>
    <div id="pronto-aviso" hidden></div>
    <div class="painel" id="pronto-contrato" hidden>
      <h2 id="pc-tit">Sua via do contrato</h2>
      <p class="suave" id="pc-txt"></p>
      <div class="acoes">
        <a class="btn" id="pc-pdf" href="#" target="_blank">Baixar minha via (PDF)</a>
        <a class="btn contorno" id="pc-zap" href="#" target="_blank" rel="noopener">Guardar no meu WhatsApp</a>
      </div>
    </div>
    <div class="painel">
      <h2>Cópia do briefing</h2>
      <p class="suave">Já chegou para a gente. Se quiser, guarde uma cópia.</p>
      <div class="acoes">
        <button type="button" class="btn contorno" id="b-baixar">Baixar arquivo</button>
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
  <div id="folhas"></div>
</main>`;
export const HTML_VERIFICAR = `<main id="main-content" class="b-app">
  <p class="etiqueta">Verificação</p>
  <h1>Conferir um contrato</h1>
  <div id="res" class="suave">Carregando…</div>
</main>`;
