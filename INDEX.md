# 📚 Guia Completo - Todo List em React

Bem-vindo! Este é um projeto educacional de **Lista de Tarefas em React** com documentação completa sobre **Props**, **States** e **Componentes**.

---

## 📖 Leitura Recomendada

### 🟢 **Para Iniciantes**

1. **[GUIA_TODO_LIST.md](./GUIA_TODO_LIST.md)** ← **COMECE AQUI!**
   - Visão geral do projeto
   - Funcionalidades
   - Como usar
   
2. **[EXEMPLOS_PRATICOS.md](./EXEMPLOS_PRATICOS.md)**
   - Exemplos reais de código
   - Passo a passo de cada ação
   - "Por que as coisas funcionam?"

3. **[PROPS_vs_STATES.md](./PROPS_vs_STATES.md)**
   - Diferenças entre Props e State
   - Quando usar cada um
   - Boas práticas

### 🟡 **Para Intermediários**

4. **[COMPONENTES_DOCUMENTACAO.md](./COMPONENTES_DOCUMENTACAO.md)**
   - Estrutura interna de cada componente
   - Props detalhadas
   - Fluxo de dados

5. **[ARQUITETURA.md](./ARQUITETURA.md)**
   - Diagrama de componentes
   - Fluxo completo de dados
   - Responsabilidades
   - Checklist de boas práticas

### 🔴 **Para Avançados**

6. **[README.md](./README.md)**
   - Instruções de setup
   - Tecnologias usadas
   - Melhorias futuras

---

## 🗂️ Estrutura de Diretórios

```
exemplo/
├── src/
│   ├── components/
│   │   ├── TodoForm.jsx       (Formulário)
│   │   ├── TodoList.jsx       (Lista)
│   │   ├── TodoItem.jsx       (Item)
│   │   └── index.js           (Exportações)
│   │
│   ├── App.jsx                (Componente Raiz)
│   ├── App.css                (Estilos)
│   ├── main.jsx               (Entry Point)
│   └── index.css              (Estilos Globais)
│
├── package.json               (Dependências)
├── vite.config.js             (Config Vite)
│
└── 📚 DOCUMENTAÇÃO:
    ├── INDEX.md               (Este arquivo!)
    ├── GUIA_TODO_LIST.md      (Guia de Uso)
    ├── EXEMPLOS_PRATICOS.md   (Exemplos)
    ├── PROPS_vs_STATES.md     (Conceitos)
    ├── COMPONENTES_DOCUMENTACAO.md (Estrutura)
    └── ARQUITETURA.md         (Diagrama)
```

---

## 🧭 Roteiros de Aprendizado

### 🎯 Roteiro 1: Entender o Projeto (30 minutos)

```
1. Leia GUIA_TODO_LIST.md
   └─ Entenda o que o projeto faz

2. Explore os arquivos da pasta src/
   └─ Veja como está organizado

3. Rode o projeto: npm run dev
   └─ Teste adicionar, editar, deletar tarefas

4. Leia COMPONENTES_DOCUMENTACAO.md
   └─ Veja como cada componente funciona
```

### 🎯 Roteiro 2: Entender Props & States (1 hora)

```
1. Comece com PROPS_vs_STATES.md
   └─ Tabela comparativa
   └─ Exemplos simples

2. Leia EXEMPLOS_PRATICOS.md
   └─ Exemplo: Adicionar tarefa
   └─ Trace o fluxo completo

3. Open App.jsx e trace:
   └─ App → TodoForm → input
   └─ TodoForm → App → setTodos
   └─ App → TodoList → todos

4. Teste: Crie um novo componente
   └─ Ex: Contador de tarefas
   └─ Receba count via props
```

### 🎯 Roteiro 3: Arquitetura & Padrões (1 hora)

```
1. Leia ARQUITETURA.md
   └─ Diagrama de componentes
   └─ Fluxo de dados visual

2. Identifique padrões:
   └─ Container (App.jsx)
   └─ Presentational (TodoList, TodoItem)
   └─ Input Component (TodoForm)

3. Implemente melhorias:
   └─ localStorage
   └─ Filtros
   └─ Categorias
```

---

## 🎨 Componentes & Responsabilidades

### App.jsx - Container (Inteligente)
```javascript
✅ Gerencia state: todos, editingTodo
✅ Define lógica: add, edit, delete, toggle
✅ Distribui props para filhos
✅ Orquestra tudo
```

### TodoForm.jsx - Input Component
```javascript
✅ Renderiza input + button
✅ Gerencia input local (state)
✅ Sincroniza com editingTodo (useEffect)
✅ Valida e envia dados (onSubmit)
```

### TodoList.jsx - Presentational
```javascript
✅ Renderiza lista de tarefas
✅ Renderiza mensagem vazia
✅ Mapeia array todos
✅ Passa callbacks para filhos
```

### TodoItem.jsx - Presentational Puro
```javascript
✅ Renderiza um item
✅ Sem estado próprio
✅ Sem lógica de negócio
✅ Apenas chama callbacks
```

---

## 🔑 Conceitos-Chave

| Conceito | Onde Usar | Por Quê |
|----------|-----------|---------|
| **useState()** | Dados que mudam | Trigger re-render |
| **Props** | Passar dados p/ filhos | Reutilização |
| **Callbacks** | Comunicar filho→pai | Sem acesso direto |
| **useEffect()** | Sincronizar com props | Efeitos colaterais |
| **.map()** | Renderizar listas | Múltiplos elementos |
| **...spread** | Criar novo array/objeto | Não mutar direto |
| **Conditional** | Renderizar baseado em estado | Lógica visual |

---

## 💡 Dicas de Estudo

### ✅ Faça
```javascript
// ✅ Desestruture props
function TodoItem({ todo, onEdit, onDelete }) { ... }

// ✅ Use nomes claros
const handleAddOrUpdate = (data) => { ... }

// ✅ Passe callbacks para baixo
<Child onAction={(data) => setState(data)} />

// ✅ Use dependency arrays
useEffect(() => { ... }, [editingTodo])
```

### ❌ Evite
```javascript
// ❌ Mutação direta
todos.push(newTodo)  // ERRADO!
todos[0].title = "novo"  // ERRADO!

// ❌ Props dinâmicas
<Child callback={() => { ... }} />  // Performance issue

// ❌ State no filho se o pai precisa
function Parent() {
  return <Child onChange={setGlobal} />  // Melhor em App
}

// ❌ Dependency arrays incompletos
useEffect(() => { useVar }, [])  // Falta useVar!
```

---

## 🚀 Próximas Étapas

### Nível 1: Entender
- [x] Ler documentação
- [x] Explorar código
- [x] Testar funcionalidades

### Nível 2: Modificar
- [ ] Adicionar nova funcionalidade
- [ ] Alterar estilos
- [ ] Criar novo componente
- [ ] Adicionar localStorage

### Nível 3: Expandir
- [ ] Implementar filtros
- [ ] Adicionar categorias
- [ ] Context API
- [ ] useReducer

### Nível 4: Otimizar
- [ ] React.memo()
- [ ] useCallback()
- [ ] useMemo()
- [ ] Performance

---

## 🧪 Desafios Sugeridos

### Challenge 1: Adicionar Contador ⭐
Adicione um componente que mostra:
- Total de tarefas
- Tarefas concluídas
- Tarefas pendentes

**Dica:** Receba `todos` via props

---

### Challenge 2: Adicionar Filtros ⭐⭐
Implemente abas:
- Todas
- Ativas (não concluídas)
- Concluídas

**Dica:** Use novo state `filter`, filtre no map

---

### Challenge 3: Persistência ⭐⭐
Salve as tarefas em localStorage:
```javascript
// Ao adicionar: localStorage.setItem('todos', JSON.stringify(todos))
// Ao carregar: const saved = localStorage.getItem('todos')
```

---

### Challenge 4: Drag & Drop ⭐⭐⭐
Permita reordenar tarefas por drag & drop

**Dica:** Use biblioteca `react-beautiful-dnd`

---

## 📞 Suporte

- **Dúvidas sobre Props?** → [PROPS_vs_STATES.md](./PROPS_vs_STATES.md)
- **Exemplo de código?** → [EXEMPLOS_PRATICOS.md](./EXEMPLOS_PRATICOS.md)
- **Como funciona tudo?** → [ARQUITETURA.md](./ARQUITETURA.md)
- **Qual é meu componente?** → [COMPONENTES_DOCUMENTACAO.md](./COMPONENTES_DOCUMENTACAO.md)

---

## 📊 Checklist de Compreensão

Antes de sair daqui, você deveria conseguir responder:

- [ ] Qual é a diferença entre State e Props?
- [ ] Por que TodoItem não tem state?
- [ ] Como um callback comunica filho → pai?
- [ ] O que `useEffect` faz em TodoForm?
- [ ] Por que usar `[...todos, novo]` em vez de `push()`?
- [ ] Qual componente gerencia o estado global?
- [ ] Como adicionar uma tarefa passo a passo?
- [ ] Como editar uma tarefa (fluxo completo)?
- [ ] O que dependency array faz?
- [ ] Quando usar `.map()` vs `.filter()`?

---

## 🎓 Certificação Informal

Se você conseguiu responder todas as perguntas acima, **PARABÉNS!** 🎉

Você agora entende:
- ✅ Props vs States
- ✅ Componentes reutilizáveis
- ✅ Fluxo de dados em React
- ✅ Padrões Container/Presentational
- ✅ Callbacks e comunicação
- ✅ Hooks (useState, useEffect)

**Próximo passo:** Crie seu próprio projeto do zero com estes conceitos!

---

## 📄 Licença

Projeto educacional. Use livremente para aprender! 🚀

---

**Última atualização:** 15 de abril de 2026
**Versão do React:** 19.2.4
**Ambiente:** Vite + React

---

**Bom estudo! 📚✨**
