// Programa: construir nomes em dois formatos usando Factory Method
// Formato A: "nome sobrenome"  -> exemplo: "Maria Silva"
// Formato B: "sobrenome, nome" -> exemplo: "Silva, Maria"

class Nome {
    constructor(nome, sobrenome){
        this.nome = nome;
        this.sobrenome = sobrenome;
    }
}

// Criador abstrato (Application) que armazena nomes e delega criação
class NomeApp {
    constructor(){
        this.lista = [];
    }

    // factory method (delegado às subclasses)
    criarNome(raw){
        throw new Error('criarNome deve ser implementado pela subclasse');
    }

    // adiciona um raw e guarda o objeto Nome criado
    adicionar(raw){
        const n = this.criarNome(raw);
        if(n instanceof Nome) this.lista.push(n);
        else console.warn(`Entrada ignorada: "${raw}"`);
    }

    imprimirTodos(){
        for(const n of this.lista){
            console.log(`${n.nome} ${n.sobrenome}`);
        }
    }
}

// Aplicação para formato "nome sobrenome"
class AppNomeSobrenome extends NomeApp {
    criarNome(raw){
        const s = raw.trim();
        if(!s) return null;
        const parts = s.split(/\s+/);
        if(parts.length < 2) return null; // precisa de pelo menos dois tokens
        const sobrenome = parts[parts.length - 1];
        const nome = parts.slice(0, parts.length - 1).join(' ');
        return new Nome(nome, sobrenome);
    }
}

// Aplicação para formato "sobrenome, nome"
class AppSobrenomeVirgulaNome extends NomeApp {
    criarNome(raw){
        const s = raw.trim();
        const idx = s.indexOf(',');
        if(idx === -1) return null;
        const sobrenome = s.slice(0, idx).trim();
        const nome = s.slice(idx + 1).trim();
        if(!nome || !sobrenome) return null;
        return new Nome(nome, sobrenome);
    }
}

function main(){
    const args = process.argv.slice(2);
    if(args.length === 0){
        console.log('Uso: node FactoryMethod01.js "nome sobrenome" "sobrenome, nome" ...');
        console.log('Exemplo:');
        console.log('  node FactoryMethod01.js "Maria Silva" "Souza, Joao" "Ana Beatriz" "Oliveira, Carlos"');
        return;
    }

    const appA = new AppNomeSobrenome();
    const appB = new AppSobrenomeVirgulaNome();

    for(const raw of args){
        if(raw.includes(',')){
            appB.adicionar(raw);
        } else if(/\s+/.test(raw)){
            appA.adicionar(raw);
        } else {
            console.warn(`Formato desconhecido, ignorado: "${raw}"`);
        }
    }

    console.log('\nNomes (formato "nome sobrenome")');
    appA.imprimirTodos();
    console.log('\nNomes (formato "sobrenome, nome")');
    appB.imprimirTodos();
}

if(require.main === module) main();