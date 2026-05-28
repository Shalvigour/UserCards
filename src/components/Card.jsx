import Header from './Header.jsx'
import Content from './Content.jsx'
import Footer from './Footer.jsx'

export default function Card(props){


    return (
        <div className="card">
            <Header img={props.image}/>
            <Content name={props.name} role={props.role}/>
            <Footer income={props.income}/>
        </div>
    );

}