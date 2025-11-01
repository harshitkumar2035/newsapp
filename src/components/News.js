import React, { Component } from 'react'
import NewsItem from './NewsItem';

export class News extends Component {

  articles = [
    {
      "source": { "id": "business-insider", "name": "Business Insider" },
      "author": "Theron Mohamed",
      "title": "'Big Short' investor Michael Burry is back with a bubble warning after 2 years of silence",
      "description": "In his first X post since 2023, Michael Burry of \"The Big Short\" fame wrote that during some bubbles, the \"only winning move is not to play.\"",
      "url": "https://www.businessinsider.com/big-short-michael-burry-bubble-warning-x-account-scion-crash-2025-10",
      "urlToImage": "https://i.insider.com/5fc7ee97037cbd00186136a4?width=1200&format=jpeg",
      "publishedAt": "2025-10-31T05:44:11Z",
      "content": "Michael Burry..."
    },
    {
      "source": { "id": null, "name": "Kotaku" },
      "author": "Kotaku Deals",
      "title": "Anker’s Open-Ear Headphones Slash 53% Off, Now Nearly Free for Early Black Friday",
      "description": "These Anker open-ear earbuds drop to just $23...",
      "url": "https://kotaku.com/ankers-open-ear-headphones-slash-53-off-now-nearly-free-for-early-black-friday-2000640322",
      "urlToImage": "https://kotaku.com/app/uploads/2025/10/anker-open-ear-earbuds.jpg",
      "publishedAt": "2025-10-31T01:25:18Z",
      "content": "Spending $250 on AirPods Pro..."
    },
    {
      "source": {"id": null,"name": "Hipertextual"},
      "author": "Luis Miranda",
      "title": "Apple se prepara para añadir otras IA a Apple Intelligence",
      "description": "Apple está considerando añadir otros modelos de lenguaje para impulsar la nueva Siri con Apple Intelligence.",
      "url": "https://hipertextual.com/apple/apple-intelligence-integrara-ia-gemini-perplexity-siri/",
      "urlToImage": "https://imgs.hipertextual.com/wp-content/uploads/2025/08/siri-iphone.jpg",
      "publishedAt": "2025-10-31T00:17:32Z",
      "content": "Apple está considerando añadir otros modelos..."
    },
    {
      "source": {"id": null,"name": "Hipertextual"},
      "author": "Rubén Chicharro",
      "title": "Cambio histórico en WhatsApp: llega al Apple Watch una novedad que llevamos años esperando",
      "description": "WhatsApp está trabajando en múltiples cambios que llegarán muy pronto a la app de iOS y Android.",
      "url": "https://hipertextual.com/apple/whatsapp-llega-al-apple-watch-como-descargar-la-app/",
      "urlToImage": "https://imgs.hipertextual.com/wp-content/uploads/2025/10/whatsapp-apple-watch.jpg",
      "publishedAt": "2025-10-31T08:28:45Z",
      "content": "WhatsApp está trabajando en múltiples cambios..."
    },
  ]

  constructor() {
    super();
    console.log("Hello I am a constructor from News component");
    
    this.state = {
      articles: this.articles,
      loading: false
    };
  }

  // ✅ Correct lifecycle method name
  async componentDidMount() {
    console.log("cdm");
    let url = "https://newsapi.org/v2/top-headlines?country=us&apiKey=7deab98ee1ab48ea87a83d500503f841";
    let data = await fetch(url);
    let parsedData = await data.json();
    console.log(parsedData);
    this.setState({ articles: parsedData.articles });
  }

  render() {
    console.log("render")
    return (
      <div className="container my-3">
        <h2 className="text-center mb-4">NewsMonkey - Top Headlines</h2>
        <div className="row">
          {this.state.articles.map((element) => {
            return (
              <div className="col-md-4" key={element.url}>
                <NewsItem
                  title={element.title ? element.title.slice(0, 45) : ""}
                  description={element.description ? element.description.slice(0, 88) : ""}
                  imageUrl={element.urlToImage}
                  newsUrl={element.url}
                />
              </div>
            )
          })}
        </div>
      </div>
    )
  }
}

export default News;
