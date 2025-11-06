
import './App.css';

import React, { Component } from 'react'
import  NavBar from  './components/NavBar.js';
import News from './components/News.js';
import{
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";


export default class App extends Component {
   constructor() {
    super();
    this.state = {
      mode: 'light'  // by default light mode
    }
  }

  toggleMode = () => {
    if (this.state.mode === 'light') {
      this.setState({ mode: 'dark' });
      document.body.style.backgroundColor = '#121212';
      document.body.style.color = 'white';
    } else {
      this.setState({ mode: 'light' });
      document.body.style.backgroundColor = 'white';
      document.body.style.color = 'black';
    }
  }

  render() {
    return (
      <div>
        <Router>
        <NavBar mode={this.state.mode} toggleMode={this.toggleMode}/>
        <Routes>
            <Route exact path="/" element={<News key="general" pageSize={9} country="us" category="general" />} />
            <Route exact path="/business" element={<News key="business" pageSize={9} country="us" category="business" />} />
            <Route exact path="/entertainment" element={<News key="entertainment" pageSize={9} country="us" category="entertainment" />} />
            <Route exact path="/health" element={<News key="health" pageSize={9} country="us" category="health" />} />
            <Route exact path="/science" element={<News key="science" pageSize={9} country="us" category="science" />} />
            <Route exact path="/sports" element={<News key="sports" pageSize={9} country="us" category="sports" />} />
            <Route exact path="/technology" element={<News key="technology" pageSize={9} country="us" category="technology" />} />
          </Routes>
        </Router>
           
        {/* <News pageSize={5} country="us"/> */}
        
        
      </div>
    );
  }
}

