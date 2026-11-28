import React, { Component } from "react";
import Card from "./Card";

export default class Home extends Component {
  constructor(props) {
    super(props);

    this.state = {
      count: 0,
    };
  }

  increase = () => {
    this.setState({
      count: this.state.count + 1,
    });
  };

  decrease = () => {
    this.setState({
      count: this.state.count - 1,
    });
  };

  render() {
    return (
      <>
        <header>
          <h1> home page</h1>

          <h2>{this.state.count}</h2>
          <button onClick={this.increase}>increase</button>
          <button onClick={this.decrease}>decrease</button>
        </header>
        <main>
          <Card itemName={"mobile"} price={30000} rating={4.4} />

          <Card itemName={"laptop"} price={50000} rating={4.1} />

          <Card itemName={"camera"} price={10000} rating={4.7} />
        </main>
      </>
    );
  }
}
