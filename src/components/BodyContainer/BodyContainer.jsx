import "./bodyContainer.css";

function BodyContainer({children}){
    return (
        <div className="body-container">
            {children}
        </div>
    );
    
}
export default BodyContainer;