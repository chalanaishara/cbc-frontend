import "./userCard.css"

export default function UserCard(props){
    return(
        <div className="card">
            <img 
                className="productImage" 
                src={props.picture}
               
            />

            <h1>{props.name}</h1>
            <p className="para">{props.description} </p>
            <h2 className="price">{props.price}</h2>

            <button className="btn1">Add to cart</button>
        </div>
    )
}