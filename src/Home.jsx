import React, { Component } from "react";

class Home extends Component {
  render() {
    return (
      <div>
        {/* <h2>Home Component</h2> */}
        <h1>{this.props.msg}</h1>
      </div>
    );
  }
}
export default Home;
