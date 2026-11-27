import { useContext } from "react";
import Parent from "./Parent";
import { NameContext } from "./GGrandParent";

const GrandParent = () => {
const name = useContext(NameContext);

    return ( 
        <div>
            <h1>GrandParent Component</h1>
            <p>Name: {name} from Parent</p>
            <Parent />

        </div>
     );
}
 
export default GrandParent;