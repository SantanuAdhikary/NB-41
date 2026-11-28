import { Component } from "react";
import { Link } from "react-router-dom";

class Navbar extends Component {
  render() {
    return (
      <nav>
        <h2>myApp</h2>

        <ul>
            <Link to="/">signup</Link>
            <Link to="/login">login</Link>
            <Link to="/home">home</Link>
        </ul>
        <button>more info</button>
      </nav>
    );
  }
}

export default Navbar