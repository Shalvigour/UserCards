export default function Footer(props){

return (
    <div className="footer">
        <div className="income">${props.income}/hour</div>
        <button className="apply">Apply</button>
    </div>
);

}