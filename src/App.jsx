import './App.css';
import Resources from './components/Resources'

const App = () => {

  return (
    <div className="App">
      <img className="banner" src='./src/images/theme.jpg' alt="Education Board Banner" />
      <div className="content">
        <h1> Education Board </h1>
        <h2> Find free software engineering related resources below! </h2>
        <Resources />
      </div>
    </div>
  )
}

export default App
