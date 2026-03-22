import { useState } from "react";

const Done = ({tacheFait}) => {
    // État pour savoir si les tâches sont masquées ou non (par défaut non masqué)
    const [masquer, setmasquer] = useState(false);

    //fonction pour inverser l'etat à chaque click
    const toggleCollapse = () => {
      setmasquer(!masquer);
    };

    return(
    <div className ="tasklist">
       <h2> Taches terminées</h2>
    
       <button onClick={toggleCollapse} className="doneButton">
       {masquer
       ? `🔽 Afficher les tâches (${tacheFait.length})`
          : '🔼 Replier les tâches'}
        
      </button>
      {!masquer && tacheFait.length > 0 && (
        tacheFait.map((task, index) => (
          <div key={index} className="task-done">
            <h4>Tâche {task.id}</h4>
            <p>Durée : {task.duration} minutes</p>
            <p>Priorité : {task.priority}</p>
            <p>{task.description}</p>
          </div>
        ))
      )}
      {!masquer && tacheFait.length === 0 && (
        <p>Aucune tâche terminée pour le moment.</p> 
      )}
    </div>
  ); 
}
export default Done;