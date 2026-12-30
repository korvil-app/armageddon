// K-ONECTOR:motor:armagedom — carrega o motor aberto da dona sob demanda (pesos no aparelho)
export const MOTOR={"ia": "ARMAGEDOM", "key": "armagedom", "motor": "libsodium + WebAuthn", "licenca": "ISC / padrao W3C", "fonte": "jedisct1/libsodium", "uso": "cofre/seguranca/desbloqueio", "repo_dona": "armageddon", "regra": "arquivo do motor SO na dona; outras IAs so comando/link K-ONECTOR, sem duplicar arquivo inteiro", "pesos": "pesos grandes baixam uma vez no aparelho dele, nao pesam no repo"};
export async function carregarMotor(){return MOTOR}
