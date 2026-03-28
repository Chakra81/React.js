import React, { Component } from "react";

class Contact extends Component {
  render() {
    return (
      <div>
        {/* <h2>Contact Component</h2> */}
        <h1>{this.props.msg}</h1>
      </div>
    );
  }
}

export default Contact;
