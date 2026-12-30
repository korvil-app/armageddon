// Armagedom — segurança: nenhuma chave no código, permissões só com toque (parte do Chat Ao Vivo, sem API)
window.KORVIL_CHAT_PARTS=window.KORVIL_CHAT_PARTS||{};
window.KORVIL_CHAT_PARTS['Armagedom']={nome:'Armagedom',funcao:'segurança: nenhuma chave no código, permissões só com toque',
conferir(t){return /sk-|api[_-]?key\s*[:=]/i.test(t)?'Não vou guardar nem mostrar chave aqui. Chave fica só no cofre do aparelho.':null}
};
