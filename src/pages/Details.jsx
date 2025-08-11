// Details.jsx
import { useParams } from 'react-router-dom';

const Details = () => {
  const { id } = useParams();

  return (
    <div className="p-4">
      <h1></h1>
      <p>Selected Product ID: {id}</p>
    </div>
  );
};

export default Details;
