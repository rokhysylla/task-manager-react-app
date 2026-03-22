import '../assets/style/addtask.css'
import { useState } from 'react';


const AddTask = ({onAddTask}) => {
    const [description, setDescription] = useState('');

    const [duration, setDuration] = useState('');
    //ajout d'un etat pour les messages d'erreurs
    const [error, setError] = useState('');


    const handleSubmit = (e) => {
        e.preventDefault();
        //Pour ne pas afficher des taches à durée negative ou sans description
        if (!description || !duration || duration <= 0) {
            setError('Veuillez remplir tous les champs avec une durée valide.');
            return; 
        
          }

          onAddTask({ description, duration: parseInt(duration, 10) });
            setDescription('');
            setDuration('');
            setError(''); //si une tâche valide est ajoutée on réinitialise l'erreur
        
    };

        return(
        <div className ="addtask">
           <h3> Ajouter une tâche</h3>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Description"
                    value={description} 
                    onChange={(e) => setDescription(e.target.value)}
                />
                <input
                    type="number"
                    placeholder="Durée (minutes)"
                    value={duration} 
                    onChange={(e) => setDuration(e.target.value)}
                />
                <button type="submit">Add</button>
            </form>
        </div>
)}

export default AddTask;