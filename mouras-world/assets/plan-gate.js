// Mouras-World — Plan Gate
// Carregue em qualquer página: <script src="../assets/plan-gate.js"></script>
// Uso: PlanGate.getPlano() retorna o plano atual do usuário logado.
// PlanGate.can(feature) retorna true/false se o plano permite.
// PlanGate.limit(feature) retorna o limite numérico ou null para ilimitado.
// PlanGate.showUpgrade(feature) exibe toast com CTA para upgrade.

(function(){
  var PLANOS = {
    essencial: { nome:'Essencial', preco:'Grátis',
      conectores:1, automacoes:2, criador:5, mouraBots:1,
      academia:'basico', comunidade:'leitura', laboratorio:'participar',
      afiliados:false, suporte:'comunidade', mouraAi:false },
    pro: { nome:'Pro', preco:'R$ 59,90/mês',
      conectores:3, automacoes:10, criador:50, mouraBots:5,
      academia:'completo', comunidade:'postar', laboratorio:'criar',
      afiliados:true, suporte:'email', mouraAi:true },
    max: { nome:'Max', preco:'R$ 59,90/mês',
      conectores:6, automacoes:Infinity, criador:Infinity, mouraBots:20,
      academia:'completo', comunidade:'moderar', laboratorio:'publicar',
      afiliados:true, suporte:'prioritario', mouraAi:true },
    infinity: { nome:'Infinity', preco:'R$ 1.497 único',
      conectores:Infinity, automacoes:Infinity, criador:Infinity, mouraBots:Infinity,
      academia:'mentoria', comunidade:'admin', laboratorio:'monetizar',
      afiliados:true, suporte:'dedicado', mouraAi:true }
  };

  function getPlano(){
    try {
      var u = JSON.parse(localStorage.getItem('mw_usuario_logado') || '{}');
      return u.plano || 'essencial';
    } catch(e){ return 'essencial'; }
  }

  function setPlano(plano){
    try {
      var u = JSON.parse(localStorage.getItem('mw_usuario_logado') || '{}');
      u.plano = plano;
      localStorage.setItem('mw_usuario_logado', JSON.stringify(u));
    } catch(e){}
  }

  function getLimites(){
    return PLANOS[getPlano()] || PLANOS.essencial;
  }

  function can(feature){
    var p = getLimites();
    switch(feature){
      case 'conectores': return true;
      case 'automacoes': return true;
      case 'criador': return true;
      case 'comunidade_postar': return p.comunidade !== 'leitura';
      case 'comunidade_moderar': return p.comunidade === 'moderar' || p.comunidade === 'admin';
      case 'comunidade_admin': return p.comunidade === 'admin';
      case 'laboratorio_criar': return p.laboratorio !== 'participar';
      case 'laboratorio_publicar': return p.laboratorio === 'publicar' || p.laboratorio === 'monetizar';
      case 'laboratorio_monetizar': return p.laboratorio === 'monetizar';
      case 'afiliados': return p.afiliados === true;
      case 'mouraAi': return p.mouraAi === true;
      default: return true;
    }
  }

  function limit(feature){
    var p = getLimites();
    switch(feature){
      case 'conectores': return p.conectores;
      case 'automacoes': return p.automacoes;
      case 'criador': return p.criador;
      case 'mouraBots': return p.mouraBots;
      default: return null;
    }
  }

  function showUpgrade(feature){
    var msg = 'Recurso disponível em planos superiores. Faça upgrade!';
    if(window.showToast) window.showToast(msg);
    else alert(msg);
  }

  // Expor globalmente
  window.PlanGate = {
    PLANOS: PLANOS,
    getPlano: getPlano,
    setPlano: setPlano,
    getLimites: getLimites,
    can: can,
    limit: limit,
    showUpgrade: showUpgrade
  };
})();