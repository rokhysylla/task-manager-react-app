const DoneButton = ({ taskId, tacheFaire, setTacheFaire, tacheFait, setTacheFait }) => {
    const handleDone = () => {
    // Filtre la tâche qu'on vient de terminer
      const updatedTasks = tacheFaire.filter(task => task.id !== taskId);

      const doneTask = tacheFaire.find(task => task.id === taskId);
      // Met à jour les tâches à faire 
      setTacheFaire(updatedTasks);

      setTacheFait([...tacheFait, doneTask]);
    };
    return(
        <button onClick={handleDone} className="doneButton">
         Marquer comme faite
      </button>
    );
  };
  
  export default DoneButton;