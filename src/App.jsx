
import "./App.css";
import LikeButton from "./LikeBUtton.jsx";
import ToDO from "./ToDO.jsx";
import Lottery from "./Lottery.jsx";
import Ticket from "./Ticket.jsx";
function App() {
    return (
        <>
            {/* <h1>Hey!!</h1> */}
            {/* <LikeButton /> */}
            {/* <ToDO/> */}
            {/* <Lottery/> */}
            {/* <Ticket ticket={[1,1,2]} /> */}
            <Lottery n={3} winningSum={15} />
        </>
    );
}

export default App;

