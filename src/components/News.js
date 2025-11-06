import React, { Component } from 'react';
import NewsItem from './NewsItem';
import Spinner from './spinner.js';







export class News extends Component {

  constructor(props) {
    super(props);
    this.state = {
      articles: [],
      loading: false,
      page: 1,
      totalResults: 0
    };
  }

  async componentDidMount() {
    this.fetchNews();
  }

  // ✅ Common Function to Fetch News
  fetchNews = async () => {
    const pageSize = 9; // Only 9 news per page
    const { page } = this.state;
    const { country, category } = this.props;
    this.setState({ loading: true });

    let url = `https://newsapi.org/v2/top-headlines?country=${country}&category=${category}&apiKey=7deab98ee1ab48ea87a83d500503f841&page=${page}&pageSize=${pageSize}`;
    let data = await fetch(url);
    let parsedData = await data.json();

    this.setState({
      articles: parsedData.articles,
      totalResults: parsedData.totalResults,
      loading: false
    });
  };

  handlePrevClick = async () => {
    await this.setState({ page: this.state.page - 1 });
    this.fetchNews();
  };

  handleNextClick = async () => {
    if (this.state.page + 1 > Math.ceil(this.state.totalResults / 9)) return;
    await this.setState({ page: this.state.page + 1 });
    this.fetchNews();
  };

  render() {
    return (
      <div className="container my-3">
       <h2 className="text-center mb-4">
  📰 NewsMonkey - Top{" "}
  {(this.props.category
    ? this.props.category.charAt(0).toUpperCase() + this.props.category.slice(1)
    : "General")} Headlines
</h2>
         {this.state.loading && <Spinner/>}

        {this.state.loading && <h5 className="text-center">Loading...</h5>}

        <div className="row">
          {!this.state.loading && this.state.articles.map((element) => (
            <div className="col-md-4" key={element.url}>
             
              <NewsItem
                title={element.title ? element.title.slice(0, 45) : ""}
                description={element.description ? element.description.slice(0, 88) : ""}
                imageUrl={element.urlToImage}
                newsUrl={element.url}
              />
              
            </div>
          ))}
        </div>

        <div className="container d-flex justify-content-between my-4">

          <button
            disabled={this.state.page <= 1}
            type="button"
            className="btn btn-dark"
            onClick={this.handlePrevClick}>
            &larr; Previous
          </button>

          <button
            disabled={this.state.page + 1 > Math.ceil(this.state.totalResults / 9)}
            type="button"
            className="btn btn-dark"
            onClick={this.handleNextClick}>

            Next &rarr;
          </button>
        </div>
      </div>
    );
  }
}

export default News;
