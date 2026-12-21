
var PERGUNTAS = {
  loja: [
    ["Qual é o prazo de entrega?", "O prazo varia conforme a sua cidade e é calculado no fechamento do pedido. Em geral, entregamos entre 2 e 7 dias úteis, com código de rastreio enviado para o seu e-mail."],
    ["Quais são as formas de pagamento?", "Aceitamos Pix, cartão de crédito em até 12x e boleto bancário. No Pix, você ainda ganha 5% de desconto aplicado automaticamente."],
    ["Posso trocar ou devolver um produto?", "Sim. Você tem até 30 dias após o recebimento para solicitar a troca ou devolução, sem custo, desde que o produto esteja sem uso e na embalagem original."]
  ],
  servicos: [
    ["Como faço para agendar um horário?", "Você pode agendar pelo WhatsApp ou pelo formulário desta página. Respondemos em horário comercial e confirmamos o melhor dia e horário para você."],
    ["O orçamento é gratuito?", "Sim, o primeiro orçamento é totalmente gratuito e sem compromisso. Você recebe o valor fechado antes de decidir qualquer coisa."],
    ["Vocês atendem a domicílio?", "Atendemos a domicílio em toda a região. A taxa de deslocamento, quando houver, é informada já no orçamento, sem surpresas."]
  ],
  suporte: [
    ["O serviço tem garantia?", "Sim, todos os serviços têm garantia por escrito. Se algo não ficar como combinado dentro do prazo de garantia, voltamos e corrigimos sem custo."],
    ["Como falo com o suporte?", "Nosso suporte funciona de segunda a sábado, das 8h às 18h, pelo WhatsApp e pelo e-mail. O tempo médio de primeira resposta é de 1 hora."],
    ["Posso cancelar quando quiser?", "Pode. Não trabalhamos com multa de cancelamento: basta avisar com 7 dias de antecedência e encerramos sem burocracia."]
  ],
  geral: [
    ["Como funciona o primeiro passo?", "Você entra em contato, conta o que precisa e recebe uma proposta clara com prazo e valor. Só depois da sua aprovação é que começamos."],
    ["Preciso fazer cadastro para começar?", "Não. Para pedir um orçamento você só precisa do nome e de um contato. O cadastro completo só é feito se você fechar o serviço."],
    ["Existe desconto para pagamento à vista?", "Sim. Pagando à vista no Pix você tem desconto especial, e para serviços recorrentes montamos pacotes mensais com valor reduzido."]
  ]
};

var MODELOS = [
  {id:"cartao-limpo", nome:"Cartão Limpo", cat:"Clássicos", tipo:"cartao", cor:"#6d28d9", cor2:"#db2777", set:"loja", icone:"+", desc:"Cartões brancos com sombra suave e sinal de mais que gira. O clássico que combina com qualquer site."},
  {id:"linhas-minimalistas", nome:"Linhas Minimalistas", cat:"Clássicos", tipo:"linha", cor:"#0f766e", cor2:"#0d9488", set:"geral", icone:"+", desc:"Sem caixas: só linhas finas separando as perguntas. Elegante para sites institucionais e portfólios."},
  {id:"contorno-arredondado", nome:"Contorno Arredondado", cat:"Clássicos", tipo:"contorno", cor:"#2563eb", cor2:"#06b6d4", set:"servicos", icone:"⌄", desc:"Borda colorida e cantos bem arredondados, com setinha que vira ao abrir."},
  {id:"sem-javascript", nome:"Sem JavaScript", cat:"Clássicos", tipo:"details", cor:"#16a34a", cor2:"#65a30d", set:"suporte", icone:"+", desc:"Usa as tags details e summary do HTML. Funciona só com HTML + CSS, sem nenhum script."},
  {id:"numerado-moderno", nome:"Numerado Moderno", cat:"Modernos", tipo:"numero", cor:"#4f46e5", cor2:"#7c3aed", set:"geral", icone:"⌄", desc:"Cada pergunta com seu número em destaque. Ótimo para explicar etapas e processos."},
  {id:"barra-lateral", nome:"Barra Lateral", cat:"Modernos", tipo:"lateral", cor:"#ea580c", cor2:"#f59e0b", set:"servicos", icone:"+", desc:"Uma barrinha colorida na esquerda que cresce quando a resposta abre."},
  {id:"suave-pastel", nome:"Suave Pastel", cat:"Modernos", tipo:"suave", cor:"#db2777", cor2:"#f472b6", set:"loja", icone:"+", desc:"Fundo rosado bem clarinho derivado da cor principal. Leve e amigável."},
  {id:"icone-circulo", nome:"Ícone em Círculo", cat:"Modernos", tipo:"circulo", cor:"#0891b2", cor2:"#06b6d4", set:"suporte", icone:"+", desc:"O sinal de mais dentro de um círculo colorido que gira e vira um X ao abrir."},
  {id:"degrade-violeta", nome:"Degradê Violeta", cat:"Coloridos", tipo:"degrade", cor:"#7c3aed", cor2:"#db2777", set:"loja", icone:"+", desc:"Ao abrir, a pergunta ganha fundo em degradê violeta e rosa com texto branco."},
  {id:"degrade-oceano", nome:"Degradê Oceano", cat:"Coloridos", tipo:"degrade", cor:"#0369a1", cor2:"#0d9488", set:"servicos", icone:"⌄", desc:"Degradê do azul para o verde-água. Perfeito para clínicas, turismo e tecnologia."},
  {id:"pastel-menta", nome:"Pastel Menta", cat:"Coloridos", tipo:"suave", cor:"#059669", cor2:"#34d399", set:"geral", icone:"+", desc:"Tom de menta suave que transmite calma — ótimo para saúde e bem-estar."},
  {id:"coral-vibrante", nome:"Coral Vibrante", cat:"Coloridos", tipo:"lateral", cor:"#e11d48", cor2:"#fb7185", set:"loja", icone:"+", desc:"Barra lateral coral bem viva para lojas e marcas jovens e ousadas."},
  {id:"dark-neon", nome:"Dark Neon", cat:"Escuros & Premium", tipo:"escuro", cor:"#22d3ee", cor2:"#818cf8", set:"suporte", icone:"+", desc:"Fundo escuro com brilho neon na borda da pergunta aberta. Cara de site tech.", escura:true},
  {id:"dark-dourado", nome:"Dark Dourado", cat:"Escuros & Premium", tipo:"escuro", cor:"#d4af37", cor2:"#f59e0b", set:"servicos", icone:"⌄", desc:"Preto com dourado: o visual premium de barbearias, advocacia e marcas de luxo.", escura:true},
  {id:"vidro-escuro", nome:"Vidro Escuro", cat:"Escuros & Premium", tipo:"vidro", cor:"#a78bfa", cor2:"#f472b6", set:"geral", icone:"+", desc:"Efeito de vidro fosco sobre fundo escuro, com desfoque atrás dos cartões.", escura:true},
  {id:"preto-e-branco", nome:"Preto & Branco", cat:"Escuros & Premium", tipo:"linha", cor:"#f8fafc", cor2:"#94a3b8", set:"loja", icone:"+", desc:"Minimalismo puro sobre fundo preto, sem cor nenhuma. Sofisticação máxima.", escura:true, escuro:true},
  {id:"loja-details", nome:"FAQ de Loja sem Script", cat:"Coloridos", tipo:"details", cor:"#9333ea", cor2:"#c026d3", set:"loja", icone:"⌄", desc:"Versão colorida do modelo sem JavaScript, pronta para página de loja virtual."},
  {id:"numerado-dourado", nome:"Numerado Dourado", cat:"Escuros & Premium", tipo:"numero", cor:"#d4af37", cor2:"#b45309", set:"geral", icone:"+", desc:"Números dourados sobre cartões escuros — processo premium passo a passo.", escura:true, escuro:true}
];

function classe(m){ return "faq-" + m.id; }

function gerarHTML(m){
  var cls = classe(m), itens = PERGUNTAS[m.set], html = "";
  if(m.tipo === "details"){
    html += '<div class="' + cls + '">\n';
    itens.forEach(function(p, i){
      html += '  <details class="faq-item"' + (i===0 ? " open" : "") + '>\n';
      html += '    <summary class="faq-pergunta">' + p[0] + ' <span class="faq-icone">' + m.icone + '</span></summary>\n';
      html += '    <div class="faq-resposta"><p>' + p[1] + '</p></div>\n';
      html += '  </details>\n';
    });
    html += '</div>';
    return html;
  }
  html += '<div class="' + cls + '">\n';
  itens.forEach(function(p, i){
    html += '  <div class="faq-item' + (i===0 ? " aberto" : "") + '">\n';
    if(m.tipo === "numero"){
      html += '    <button class="faq-pergunta" type="button" aria-expanded="' + (i===0) + '">\n';
      html += '      <span class="faq-numero">0' + (i+1) + '</span>\n';
      html += '      <span class="faq-texto">' + p[0] + '</span>\n';
      html += '      <span class="faq-icone">' + m.icone + '</span>\n';
      html += '    </button>\n';
    } else {
      html += '    <button class="faq-pergunta" type="button" aria-expanded="' + (i===0) + '">' + p[0] + ' <span class="faq-icone">' + m.icone + '</span></button>\n';
    }
    html += '    <div class="faq-resposta"><div><p>' + p[1] + '</p></div></div>\n';
    html += '  </div>\n';
  });
  html += '</div>';
  return html;
}

function animacao(cls, pad){
  return cls + " .faq-resposta {\n  display: grid;\n  grid-template-rows: 0fr;\n  transition: grid-template-rows .35s ease;\n}\n" +
         cls + " .faq-resposta > div { overflow: hidden; }\n" +
         cls + " .faq-item.aberto .faq-resposta { grid-template-rows: 1fr; }\n" +
         cls + " .faq-resposta p {\n  margin: 0;\n  padding: " + pad + ";\n  line-height: 1.6;\n}\n";
}

function gerarCSS(m, cor, cor2){
  cor = cor || m.cor; cor2 = cor2 || m.cor2;
  var c = "." + classe(m);
  var giro = (m.icone === "+") ? "rotate(45deg)" : "rotate(180deg)";
  var base = c + " {\n  --faq-cor: " + cor + ";\n  --faq-cor2: " + cor2 + ";\n  font-family: Arial, sans-serif;\n  max-width: 720px;\n  margin: 0 auto;\n";
  var css = "";
  if(m.tipo === "cartao" || m.tipo === "circulo"){
    css = base + "  display: grid;\n  gap: 12px;\n}\n" +
      c + " .faq-item {\n  background: #fff;\n  border: 1px solid #e5e7eb;\n  border-radius: 14px;\n  box-shadow: 0 4px 16px rgba(0,0,0,.06);\n  overflow: hidden;\n}\n" +
      c + " .faq-pergunta {\n  width: 100%;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n  background: none;\n  border: 0;\n  padding: 18px 20px;\n  font-size: 16px;\n  font-weight: bold;\n  color: #1f2430;\n  text-align: left;\n  cursor: pointer;\n}\n";
    if(m.tipo === "circulo"){
      css += c + " .faq-icone {\n  flex: none;\n  width: 30px;\n  height: 30px;\n  display: grid;\n  place-items: center;\n  border-radius: 50%;\n  background: var(--faq-cor);\n  color: #fff;\n  font-size: 18px;\n  transition: transform .3s ease;\n}\n";
    } else {
      css += c + " .faq-icone {\n  flex: none;\n  font-size: 22px;\n  color: var(--faq-cor);\n  transition: transform .3s ease;\n}\n";
    }
    css += c + " .faq-item.aberto .faq-icone { transform: " + giro + "; }\n" + animacao(c, "0 20px 18px") +
      c + " .faq-resposta p { color: #555b6e; }\n";
  }
  else if(m.tipo === "linha"){
    var corTexto = m.escuro ? "#f8fafc" : "#1f2430";
    var corResp = m.escuro ? "#cbd5e1" : "#555b6e";
    var corLinha = m.escuro ? "rgba(255,255,255,.22)" : "#e2e4ee";
    css = base + "}\n" +
      c + " .faq-item { border-bottom: 1px solid " + corLinha + "; }\n" +
      c + " .faq-item:first-child { border-top: 1px solid " + corLinha + "; }\n" +
      c + " .faq-pergunta {\n  width: 100%;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n  background: none;\n  border: 0;\n  padding: 20px 4px;\n  font-size: 17px;\n  font-weight: bold;\n  color: " + corTexto + ";\n  text-align: left;\n  cursor: pointer;\n}\n" +
      c + " .faq-pergunta:hover { color: var(--faq-cor); }\n" +
      c + " .faq-icone {\n  flex: none;\n  font-size: 22px;\n  color: var(--faq-cor);\n  transition: transform .3s ease;\n}\n" +
      c + " .faq-item.aberto .faq-icone { transform: " + giro + "; }\n" + animacao(c, "0 4px 20px") +
      c + " .faq-resposta p { color: " + corResp + "; }\n";
  }
  else if(m.tipo === "contorno"){
    css = base + "  display: grid;\n  gap: 12px;\n}\n" +
      c + " .faq-item {\n  border: 2px solid color-mix(in srgb, var(--faq-cor) 35%, white);\n  border-radius: 22px;\n  overflow: hidden;\n  transition: border-color .3s ease;\n}\n" +
      c + " .faq-item.aberto { border-color: var(--faq-cor); }\n" +
      c + " .faq-pergunta {\n  width: 100%;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n  background: none;\n  border: 0;\n  padding: 17px 22px;\n  font-size: 16px;\n  font-weight: bold;\n  color: #1f2430;\n  text-align: left;\n  cursor: pointer;\n}\n" +
      c + " .faq-icone {\n  flex: none;\n  font-size: 20px;\n  color: var(--faq-cor);\n  transition: transform .3s ease;\n}\n" +
      c + " .faq-item.aberto .faq-icone { transform: " + giro + "; }\n" + animacao(c, "0 22px 18px") +
      c + " .faq-resposta p { color: #555b6e; }\n";
  }
  else if(m.tipo === "numero"){
    var fundo = m.escuro ? "#17171f" : "#fff";
    var texto = m.escuro ? "#f5f0e1" : "#1f2430";
    var resp = m.escuro ? "#cfc9b8" : "#555b6e";
    var borda = m.escuro ? "#33301f" : "#e5e7eb";
    css = base + "  display: grid;\n  gap: 12px;\n}\n" +
      c + " .faq-item {\n  background: " + fundo + ";\n  border: 1px solid " + borda + ";\n  border-radius: 16px;\n  overflow: hidden;\n}\n" +
      c + " .faq-pergunta {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  background: none;\n  border: 0;\n  padding: 18px 20px;\n  font-size: 16px;\n  font-weight: bold;\n  color: " + texto + ";\n  text-align: left;\n  cursor: pointer;\n}\n" +
      c + " .faq-numero {\n  flex: none;\n  font-size: 22px;\n  font-weight: bold;\n  color: var(--faq-cor);\n}\n" +
      c + " .faq-texto { flex: 1; }\n" +
      c + " .faq-icone {\n  flex: none;\n  font-size: 20px;\n  color: var(--faq-cor);\n  transition: transform .3s ease;\n}\n" +
      c + " .faq-item.aberto .faq-icone { transform: " + giro + "; }\n" + animacao(c, "0 20px 18px 58px") +
      c + " .faq-resposta p { color: " + resp + "; }\n";
  }
  else if(m.tipo === "lateral"){
    css = base + "  display: grid;\n  gap: 12px;\n}\n" +
      c + " .faq-item {\n  position: relative;\n  background: #fff;\n  border: 1px solid #e5e7eb;\n  border-radius: 12px;\n  overflow: hidden;\n}\n" +
      c + " .faq-item::before {\n  content: \"\";\n  position: absolute;\n  left: 0;\n  top: 0;\n  bottom: 0;\n  width: 5px;\n  background: var(--faq-cor);\n  transform: scaleY(.25);\n  transition: transform .35s ease;\n}\n" +
      c + " .faq-item.aberto::before { transform: scaleY(1); }\n" +
      c + " .faq-pergunta {\n  width: 100%;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n  background: none;\n  border: 0;\n  padding: 18px 20px 18px 24px;\n  font-size: 16px;\n  font-weight: bold;\n  color: #1f2430;\n  text-align: left;\n  cursor: pointer;\n}\n" +
      c + " .faq-icone {\n  flex: none;\n  font-size: 22px;\n  color: var(--faq-cor);\n  transition: transform .3s ease;\n}\n" +
      c + " .faq-item.aberto .faq-icone { transform: " + giro + "; }\n" + animacao(c, "0 20px 18px 24px") +
      c + " .faq-resposta p { color: #555b6e; }\n";
  }
  else if(m.tipo === "suave"){
    css = base + "  display: grid;\n  gap: 12px;\n}\n" +
      c + " .faq-item {\n  background: color-mix(in srgb, var(--faq-cor) 8%, white);\n  border-radius: 18px;\n  overflow: hidden;\n  transition: background .3s ease;\n}\n" +
      c + " .faq-item.aberto { background: color-mix(in srgb, var(--faq-cor) 14%, white); }\n" +
      c + " .faq-pergunta {\n  width: 100%;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n  background: none;\n  border: 0;\n  padding: 18px 22px;\n  font-size: 16px;\n  font-weight: bold;\n  color: #1f2430;\n  text-align: left;\n  cursor: pointer;\n}\n" +
      c + " .faq-icone {\n  flex: none;\n  width: 30px;\n  height: 30px;\n  display: grid;\n  place-items: center;\n  border-radius: 50%;\n  background: #fff;\n  color: var(--faq-cor);\n  font-size: 18px;\n  transition: transform .3s ease;\n}\n" +
      c + " .faq-item.aberto .faq-icone { transform: " + giro + "; }\n" + animacao(c, "0 22px 20px") +
      c + " .faq-resposta p { color: #555b6e; }\n";
  }
  else if(m.tipo === "degrade"){
    css = base + "  display: grid;\n  gap: 12px;\n}\n" +
      c + " .faq-item {\n  background: #fff;\n  border: 1px solid #e5e7eb;\n  border-radius: 16px;\n  overflow: hidden;\n  box-shadow: 0 4px 16px rgba(0,0,0,.05);\n}\n" +
      c + " .faq-pergunta {\n  width: 100%;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n  background: none;\n  border: 0;\n  padding: 18px 22px;\n  font-size: 16px;\n  font-weight: bold;\n  color: #1f2430;\n  text-align: left;\n  cursor: pointer;\n  transition: background .3s ease, color .3s ease;\n}\n" +
      c + " .faq-item.aberto .faq-pergunta {\n  background: linear-gradient(90deg, var(--faq-cor), var(--faq-cor2));\n  color: #fff;\n}\n" +
      c + " .faq-icone {\n  flex: none;\n  font-size: 22px;\n  transition: transform .3s ease;\n}\n" +
      c + " .faq-item.aberto .faq-icone { transform: " + giro + "; }\n" + animacao(c, "18px 22px 20px") +
      c + " .faq-resposta p { color: #555b6e; }\n";
  }
  else if(m.tipo === "escuro" || m.tipo === "vidro"){
    var fundoItem = m.tipo === "vidro" ? "rgba(255,255,255,.07)" : "#171a2e";
    var extraVidro = m.tipo === "vidro" ? "  backdrop-filter: blur(10px);\n" : "";
    css = base + "  display: grid;\n  gap: 12px;\n}\n" +
      c + " .faq-item {\n  background: " + fundoItem + ";\n" + extraVidro +
      "  border: 1px solid rgba(255,255,255,.14);\n  border-radius: 16px;\n  overflow: hidden;\n  transition: border-color .3s ease, box-shadow .3s ease;\n}\n" +
      c + " .faq-item.aberto {\n  border-color: var(--faq-cor);\n  box-shadow: 0 0 22px color-mix(in srgb, var(--faq-cor) 35%, transparent);\n}\n" +
      c + " .faq-pergunta {\n  width: 100%;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n  background: none;\n  border: 0;\n  padding: 18px 22px;\n  font-size: 16px;\n  font-weight: bold;\n  color: #f1f2fb;\n  text-align: left;\n  cursor: pointer;\n}\n" +
      c + " .faq-icone {\n  flex: none;\n  font-size: 22px;\n  color: var(--faq-cor);\n  transition: transform .3s ease;\n}\n" +
      c + " .faq-item.aberto .faq-icone { transform: " + giro + "; }\n" + animacao(c, "0 22px 20px") +
      c + " .faq-resposta p { color: #b9bcd4; }\n";
  }
  else if(m.tipo === "details"){
    css = base + "  display: grid;\n  gap: 12px;\n}\n" +
      c + " .faq-item {\n  background: #fff;\n  border: 1px solid #e5e7eb;\n  border-radius: 14px;\n  overflow: hidden;\n}\n" +
      c + " .faq-item[open] { border-color: var(--faq-cor); }\n" +
      c + " .faq-pergunta {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n  padding: 18px 20px;\n  font-size: 16px;\n  font-weight: bold;\n  color: #1f2430;\n  cursor: pointer;\n  list-style: none;\n}\n" +
      c + " .faq-pergunta::-webkit-details-marker { display: none; }\n" +
      c + " .faq-icone {\n  flex: none;\n  font-size: 22px;\n  color: var(--faq-cor);\n  transition: transform .3s ease;\n}\n" +
      c + " .faq-item[open] .faq-icone { transform: " + giro + "; }\n" +
      c + " .faq-resposta p {\n  margin: 0;\n  padding: 0 20px 18px;\n  line-height: 1.6;\n  color: #555b6e;\n}\n";
  }
  return css;
}

function gerarJS(m, fecharOutros){
  if(m.tipo === "details"){
    return "// Este modelo NÃO precisa de JavaScript!\n// As tags <details> e <summary> já abrem e fecham sozinhas.\n// É só colar o HTML e o CSS no seu site.";
  }
  var cls = classe(m);
  var js = "// FAQ acordeão — abre e fecha as respostas\n" +
    "document.querySelectorAll('." + cls + " .faq-pergunta').forEach(function (botao) {\n" +
    "  botao.addEventListener('click', function () {\n" +
    "    var item = botao.parentElement;\n";
  if(fecharOutros){
    js += "    // Fecha as outras perguntas abertas\n" +
      "    document.querySelectorAll('." + cls + " .faq-item.aberto').forEach(function (outro) {\n" +
      "      if (outro !== item) {\n" +
      "        outro.classList.remove('aberto');\n" +
      "        outro.querySelector('.faq-pergunta').setAttribute('aria-expanded', 'false');\n" +
      "      }\n" +
      "    });\n";
  }
  js += "    var aberto = item.classList.toggle('aberto');\n" +
    "    botao.setAttribute('aria-expanded', aberto);\n" +
    "  });\n" +
    "});";
  return js;
}

/* Injeta o CSS de todos os modelos para as prévias ao vivo */
var estilo = document.createElement("style");
estilo.textContent = MODELOS.map(function(m){ return gerarCSS(m); }).join("\n");
document.head.appendChild(estilo);

var grade = document.getElementById("grade");
var busca = document.getElementById("busca");
var contagem = document.getElementById("contagem");
var categoriaAtiva = "Todos";
var CATEGORIAS = ["Todos", "Clássicos", "Modernos", "Coloridos", "Escuros & Premium"];

var filtrosEl = document.getElementById("filtros");
CATEGORIAS.forEach(function(cat){
  var b = document.createElement("button");
  b.type = "button"; b.className = "filtro" + (cat === "Todos" ? " ativo" : ""); b.textContent = cat;
  b.addEventListener("click", function(){
    categoriaAtiva = cat;
    filtrosEl.querySelectorAll(".filtro").forEach(function(x){ x.classList.toggle("ativo", x === b); });
    renderizar();
  });
  filtrosEl.appendChild(b);
});

function normalizar(s){ return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }

function renderizar(){
  var termo = normalizar(busca.value.trim());
  var lista = MODELOS.filter(function(m){
    var naCategoria = categoriaAtiva === "Todos" || m.cat === categoriaAtiva;
    var noTermo = !termo || normalizar(m.nome + " " + m.desc + " " + m.cat).indexOf(termo) !== -1;
    return naCategoria && noTermo;
  });
  contagem.textContent = lista.length + (lista.length === 1 ? " modelo encontrado" : " modelos encontrados") +
    (categoriaAtiva !== "Todos" ? " em " + categoriaAtiva : "") + " — clique nas perguntas para testar.";
  grade.innerHTML = "";
  if(!lista.length){
    grade.innerHTML = '<div class="vazio"><strong>Nenhum modelo encontrado.</strong><br>Tente buscar por “degradê”, “escuro” ou “numerado”.</div>';
    return;
  }
  lista.forEach(function(m){
    var card = document.createElement("article");
    card.className = "modelo";
    card.innerHTML =
      '<div class="modelo-topo"><div><h2></h2><p class="desc"></p></div><span class="etiqueta"></span></div>' +
      '<div class="previa' + (m.escura ? " escura" : "") + '">' + gerarHTML(m) + '</div>' +
      '<div class="acoes"><button type="button" class="btn-codigo">Ver código</button>' +
      '<button type="button" class="btn-copiar">Copiar tudo</button></div>';
    card.querySelector("h2").textContent = m.nome;
    card.querySelector(".desc").textContent = m.desc;
    card.querySelector(".etiqueta").textContent = m.tipo === "details" ? "Sem JS" : m.cat;
    card.querySelector(".btn-codigo").addEventListener("click", function(){ abrirModal(m); });
    card.querySelector(".btn-copiar").addEventListener("click", function(){
      copiar(tudoJunto(m), "Código do modelo “" + m.nome + "” copiado!");
    });
    grade.appendChild(card);
  });
}

function tudoJunto(m, cor, cor2, fecharOutros){
  if(fecharOutros === undefined) fecharOutros = document.getElementById("fecharOutros").checked;
  return "<!-- ===== HTML ===== -->\n" + gerarHTML(m) +
    "\n\n/* ===== CSS (cole no style.css) ===== */\n" + gerarCSS(m, cor, cor2) +
    "\n// ===== JavaScript (cole no script.js) =====\n" + gerarJS(m, fecharOutros);
}

/* Comportamento das prévias (grade e modal) */
document.addEventListener("click", function(e){
  var botao = e.target.closest(".faq-pergunta");
  if(!botao || botao.tagName === "SUMMARY") return;
  var item = botao.parentElement;
  var container = item.parentElement;
  var noModal = !!botao.closest("#modalPrevia");
  var fecharOutros = noModal
    ? document.getElementById("modalFecharOutros").checked
    : document.getElementById("fecharOutros").checked;
  if(fecharOutros){
    container.querySelectorAll(".faq-item.aberto").forEach(function(outro){
      if(outro !== item){
        outro.classList.remove("aberto");
        outro.querySelector(".faq-pergunta").setAttribute("aria-expanded", "false");
      }
    });
  }
  var aberto = item.classList.toggle("aberto");
  botao.setAttribute("aria-expanded", aberto);
});

/* Modal */
var modalFundo = document.getElementById("modalFundo");
var modeloAtual = null;
function abrirModal(m){
  modeloAtual = m;
  document.getElementById("modalTitulo").textContent = m.nome;
  document.getElementById("modalDesc").textContent = m.desc;
  document.getElementById("corPrincipal").value = m.cor;
  document.getElementById("corSegunda").value = m.cor2;
  document.getElementById("controleCor2").style.display = m.tipo === "degrade" ? "" : "none";
  document.getElementById("controleComportamento").style.display = m.tipo === "details" ? "none" : "";
  document.getElementById("modalFecharOutros").checked = document.getElementById("fecharOutros").checked;
  var previa = document.getElementById("modalPrevia");
  previa.className = "previa" + (m.escura ? " escura" : "");
  previa.innerHTML = gerarHTML(m);
  atualizarCodigos();
  modalFundo.classList.add("aberto");
  document.body.style.overflow = "hidden";
  document.getElementById("btnFechar").focus();
}
function fecharModal(){
  modalFundo.classList.remove("aberto");
  document.body.style.overflow = "";
}
function atualizarCodigos(){
  if(!modeloAtual) return;
  var cor = document.getElementById("corPrincipal").value;
  var cor2 = document.getElementById("corSegunda").value;
  var fechar = document.getElementById("modalFecharOutros").checked;
  document.getElementById("codigoHtml").textContent = gerarHTML(modeloAtual);
  document.getElementById("codigoCss").textContent = gerarCSS(modeloAtual, cor, cor2);
  document.getElementById("codigoJs").textContent = gerarJS(modeloAtual, fechar);
  var alvo = document.querySelector("#modalPrevia ." + classe(modeloAtual));
  if(alvo){ alvo.style.setProperty("--faq-cor", cor); alvo.style.setProperty("--faq-cor2", cor2); }
}
document.getElementById("btnFechar").addEventListener("click", fecharModal);
modalFundo.addEventListener("click", function(e){ if(e.target === modalFundo) fecharModal(); });
document.addEventListener("keydown", function(e){ if(e.key === "Escape") fecharModal(); });
["corPrincipal","corSegunda","modalFecharOutros"].forEach(function(id){
  document.getElementById(id).addEventListener("input", atualizarCodigos);
  document.getElementById(id).addEventListener("change", atualizarCodigos);
});
document.querySelectorAll("[data-copiar]").forEach(function(b){
  b.addEventListener("click", function(){
    var tipo = b.getAttribute("data-copiar");
    var texto = document.getElementById("codigo" + tipo.charAt(0).toUpperCase() + tipo.slice(1)).textContent;
    copiar(texto, tipo.toUpperCase() + " copiado! É só colar no seu projeto.");
  });
});
document.getElementById("btnCopiarTudo").addEventListener("click", function(){
  if(!modeloAtual) return;
  copiar(tudoJunto(modeloAtual,
    document.getElementById("corPrincipal").value,
    document.getElementById("corSegunda").value,
    document.getElementById("modalFecharOutros").checked),
    "Os três códigos foram copiados juntos!");
});

/* Copiar + toast */
var toastTimer;
function copiar(texto, mensagem){
  function ok(){ mostrarToast(mensagem); }
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(texto).then(ok, function(){ copiarFallback(texto); ok(); });
  } else { copiarFallback(texto); ok(); }
}
function copiarFallback(texto){
  var ta = document.createElement("textarea");
  ta.value = texto; ta.style.position = "fixed"; ta.style.opacity = "0";
  document.body.appendChild(ta); ta.select();
  try{ document.execCommand("copy"); }catch(e){}
  document.body.removeChild(ta);
}
function mostrarToast(mensagem){
  var toast = document.getElementById("toast");
  toast.textContent = mensagem;
  toast.classList.add("mostrar");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ toast.classList.remove("mostrar"); }, 2600);
}

/* Busca e tema */
busca.addEventListener("input", renderizar);
document.getElementById("btnTema").addEventListener("click", function(){
  var atual = document.documentElement.getAttribute("data-theme");
  var escuroSistema = window.matchMedia("(prefers-color-scheme: dark)").matches;
  var proximo = atual ? (atual === "dark" ? "light" : "dark") : (escuroSistema ? "light" : "dark");
  document.documentElement.setAttribute("data-theme", proximo);
});

renderizar();
