import React, { Component } from "react";

class About extends Component {
  render() {
    return (
      <div>
        {/* <h2>About Component</h2> */}
        <h1>{this.props.msg}</h1>
      </div>
    );
  }
}

export default About;

