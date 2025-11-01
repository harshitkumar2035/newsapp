import React, { Component } from 'react'

export class NewsItem extends Component {
  render() {
    let { title, description, imageUrl, newsUrl } = this.props;

    return (
      <div className="my-3">
        <div className="card shadow-sm border-0" style={{ width: "18rem", borderRadius: "12px" }}>
          
          {/* ✅ Fallback image added */}
          <img
            src={imageUrl ? imageUrl : "https://via.placeholder.com/300x200?text=No+Image"}
            className="card-img-top"
            alt="news"
            style={{ height: "180px", objectFit: "cover", borderTopLeftRadius: "12px", borderTopRightRadius: "12px" }}
          />
          
          <div className="card-body">
            <h5 className="card-title">{title ? title : "No Title Available"}</h5>
            <p className="card-text">{description ? description : "No Description Available"}</p>
            <a
              href={newsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-sm btn-primary"
            >
              Read More
            </a>
          </div>
        </div>
      </div>
    )
  }
}

export default NewsItem;
 