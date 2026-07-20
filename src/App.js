import React from 'react';
import './App.css';
import './style.css';
import { Header, Content, Footer } from './func_components';
import Calendar from './class-components';

function App() {
  return (
    <>
      <Header />
      <p><center><Calendar /></center></p>
      <Content />
      <Footer />
    </>
  );
}

export default App;
