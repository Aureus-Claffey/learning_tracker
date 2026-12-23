import { Body } from "./Body";
export default function Home(){
    const bodyData = {
        HeaderOne: "Purpose"
        , HeaderTwo: "Practice"
        , HeaderThree: "Progress"
        , ParagraphOne: "This project is a living portfolio and a record of my journey through computer science. I measure my growth not by comparison with others, but by how far I have come from where I began. What I have learned up until now serves as the starting point for this project."
        , ParagraphTwo: "This application provides an environment for me to experiment with technologies as I encounter them. I need to do more than understand concepts in theory; I need to see them work in practice. Why React? Because React was what I was learning when I decided to create this application."
        , ParagraphThree: "This project will evolve alongside my understanding of computer science. It may undergo significant refactoring, incorporate entirely different technologies, or eventually bear little resemblance to its original implementation. While the application itself may change, its purpose remains the same: to apply, demonstrate and document what I learn."
      }
      return(
        <Body {...bodyData} />
    );

} 