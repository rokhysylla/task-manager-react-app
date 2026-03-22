import { useEffect, useState } from "react"
import "../assets/style/priorityLevel.css"

/** cette composant reçoit deux props
 initial : booléen qui détermine si ce niveau de priorité est actif (true = activé)
 onClick : fonction à appeler lorsqu’on clique dessus
 */
const PriorityLevel = ({initial,onClick}) => {


    return(
    <div className="level" >    
        <div className= {initial? 'on' : 'off' } onClick={onClick}>
        {initial? 'on' : 'off' }
        </div>
    </div>

)

}
export default PriorityLevel;