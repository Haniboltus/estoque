## Estudo sobre useEffect

### O que é o useEffect e o que ele faz?
O `useEffect` é um hook que a gente usa no React para lidar com coisas que acontecem "por fora" da renderização pura da tela. Sabe quando você precisa buscar dados de uma API, rodar um timer ou salvar algo no banco assim que a tela abre? É ele quem cuida disso.

Pensando no ciclo de vida da tela, ele resolve a vida substituindo aquelas funções antigas de componentes de classe (tipo `componentDidMount` e `componentDidUpdate`). Ele serve basicamente para controlar o que acontece quando o componente nasce, quando ele muda e quando ele morre.

### E esse array de dependências vazio `[]`, como funciona?
Esse array no final do `useEffect` serve para dizer pro React: "ó, vigia essas variáveis aqui e roda o código de novo se alguma delas mudar". 

Se você deixar o array completamente vazio `[]`, você está dizendo que não tem nada para vigiar. Aí o React roda o código **uma vez só**, logo quando a tela carrega pela primeira vez (na montagem do componente), e depois esquece. Pode mudar o estado que for na tela que o código ali dentro não vai rodar de novo.
