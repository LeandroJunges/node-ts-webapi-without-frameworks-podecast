# Podcast Manager

### Descrição
Um app ao estilo netflix, aonde possa centralizar diferentes episódios podcastas separado por categoria

### Domínio
Podcasts feitos em vídeo

### Features
- Listar os episódios podcasts em sessões de categorias
  - [saúde, fitness, mentalidade, humor]
- Filtrar episódios por nome de podcasts

## Como/How

#### Feature:
 Listar os episódios podcasts em sessões de categorias

### Como Vou implementar:
Vou retornar em uma api rest (json) o nome do podcast, nome do episódio, imagem de capa, link, category

```js
[
    {
        podecastName: "flow",
        episode: "CBUM - Flow #319",
        videoId: "5DaLlqP-8uI",
        cover: "https://i.ytimg.com/vi/5DaLlqP-8uI/maxresdefault.jpg",
        link: "https://www.youtube.com/watch?v=5DaLlqP-8uI&ab_channel=FlowPodcast",
        category: ["saúde", "fitness"]
    },
    {
        podecastName: "flow",
        episode: "RUBENS BARRICHELLO - Flow #339",
        videoId: "4KDGTdiOV4I",
        cover: "https://i.ytimg.com/vi/4KDGTdiOV4I/maxresdefault.jpg",
        link: "https://www.youtube.com/watch?v=4KDGTdiOV4I&ab_channel=FlowPodcast",
        category: ["esporte", "corrida"]
    },

]

```

