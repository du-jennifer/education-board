const Resource = (props) => {
    return (
        <div className="ResourceCard"> 
            <div className="card-image">
                <img src={props.image} alt={props.title} />
            </div>
            <div className="card-body">
                <h3>{props.title}</h3> 
                <h4>{props.description}</h4>
                <a href={props.link} className="resource-button"> View Resource </a>
            </div>
        </div>
        
    )
}

export default Resource;