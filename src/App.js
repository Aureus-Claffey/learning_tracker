import './App.css';
import { Header } from './Header';
import { Body } from './Body';
import { NavBar } from './NavBar';


function App() {
  const bodyData = {
    HeaderOne: "My Goal"
    , HeaderTwo: "Tasks"
    , HeaderThree: "Outcome"
    , ParagraphOne: "I wanted to stop and demonstrate the things I learned so far in my course."
    , ParagraphTwo: "I Will add features to this application as I learn new things the information I am working on will appere here."
    , ParagraphThree: "I Hope to learn enough to flesh out this web application I plan for this to be a SPA Learning Tracker."
  }
  return (
    <>
      <Header />
      <NavBar />
      <Body {...bodyData} />


    </>
  );
}

export default App;
