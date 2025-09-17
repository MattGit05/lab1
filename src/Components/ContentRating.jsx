import React, { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
  constructor() {
    super();
    this.state = {
      likes: 0,
      dislikes: 0,
    };
  }

  handleLikes = () => {
    this.setState((prevState) => ({
      likes: prevState.likes + 1,
    }));
  };

  handleDislikes = () => {
    this.setState((prevState) => ({
      dislikes: prevState.dislikes + 1,
    }));
  };

  render() {
    return (
      <>
        <h1>Text Content Rating</h1>
        <div className="content-rating">
          <p>This site helps you understand more about the use of this.state</p>
          <div className="rating-buttons">
            <button className="like-button" onClick={this.handleLikes}>
              Likes {this.state.likes}
            </button>
            <button className="dislike-button" onClick={this.handleDislikes}>
              Dislikes {this.state.dislikes}
            </button>
          </div>
        </div>
      </>
    );
  }
}

export default ContentRating;
