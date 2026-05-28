export default function Header(props){
    return (
        <div className="header">
            <div className="image">
                <img src={props.img} alt="" />
            </div>
            <div className="save">Save</div>
        </div>
    );
}