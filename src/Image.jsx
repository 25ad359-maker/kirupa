import "./style.css"
const Image = () => {
  return (
    <div>
        <img className="img" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfwngglFS8leCOGRaXGBoStwxDF0TkU0iNUXs_Adm1jK4--v9IQh1XKxvD&s=10" alt="photo" />
        <div className="content">
           <div className="text">
              <h1>Kirupa</h1>
           </div>
           <div className="button">
               <button className="btn">Click to launch</button>
           </div>
        </div>
        <div className="jpg">
          <img className="img2"src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgWU1HdDrtUEFoEtcQvp71HgiR-k22qR3QTpx7Kj0a_Q&s=10" alt="photo" />
        </div>
    </div>
  )
}

export default Image