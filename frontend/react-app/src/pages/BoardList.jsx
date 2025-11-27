import { useEffect,useState } from "react";
import api from "../services/api";
import AddBoardModal from "../components/AddBoardModal";
import {useNavigate} from "react-router-dom";

function BoardList() {
    const [boards,setBoards] = useState([]);
    const navigate=useNavigate();

    useEffect(()=> {
        loadBoards();
    }, []);
    const loadBoards= async()=> {
          try {
            const res = await api.get("/boards");
            setBoards(res.data); // <-- update state
        } catch (error) {
            console.error("Error loading boards:", error);
         }
    };
    return (
    <div className="container mt-5">
      <h2 className="mb-4">Your Boards</h2>

      <button
        className="btn btn-primary mb-3"
        data-bs-toggle="modal"
        data-bs-target="#addBoardModal"
      >
        + Create New Board
      </button>

      <table className="table table-hover table-bordered">
        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Board Name</th>
            <th>Created On</th>
          </tr>
        </thead>
        <tbody>
          {boards.map((b, index) => (
            <tr key={b._id} onClick={() => navigate(`/board/${b._id}`)}
                style={{ cursor: "pointer" }}>
              <td>{index + 1}</td>
              <td>{b.name}</td>
              <td>{new Date(b.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <AddBoardModal refresh={loadBoards} />
    </div>
  );
}

export default BoardList;