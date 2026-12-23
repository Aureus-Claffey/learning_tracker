export function Body(props){
    return(
<div className="bodyContainer">
    <div>
        <h2>{props.HeaderOne}</h2>
        <p>{props.ParagraphOne}</p>
    </div>
    <div className="bodyDiv">
        <h2>{props.HeaderTwo}</h2>
        <p>{props.ParagraphTwo}</p>
    </div>
    <div>
        <h2>{props.HeaderThree}</h2>
        <p>{props.ParagraphThree}</p>
    </div>
</div>
    );
}