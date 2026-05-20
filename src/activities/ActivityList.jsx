import { useAuth} from "../auth/AuthContext";
import (deleteActivity) from "../api/activities";
export default function ActivityList({ activities }) {
  const {token}= useAuth
  const [error, setError]= useState();
  const TryDelete=(id) => {
    
    setError(null);
    try{
      deleteActivity(token, id);
    }catch (e){
      setError(e/message);
    }
  };
  return (
    <ul>
      {activities.map((activity) => (
        <li key={activity.id}>
          {activity.name}
         {token && <button onClick={tryDelete(activity.id)}>button</button>} </li>
      ))}
    </ul>
  );
}
