export default function Content(props){

return (
    <div className="details">
        <h2 className="name">{props.name}</h2>
        <h4 className="role">{props.role}</h4>
        <p className="desc">she is a good girl and she loves to dance. expertise in dancing and coding</p>
    </div>
);

}