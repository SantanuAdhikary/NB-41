import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Students = () => {
  let [studentData, setStudentData] = useState([]);

  const navigate = useNavigate();

  let getData = async () => {
    try {
      let res = await axios.get("http://localhost:3000/students");
      console.log(res.data);
      setStudentData(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  let handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/students/${id}`);
         toast.success("student data deleted " ,{
                        autoClose : 500
                       })
      getData();
    } catch (err) {
      console.log(err);
    }
  };

  let handleClick = (id) => {
    console.log(id);

    navigate(`/students/${id}`);
  };

  let handleEdit = (id) => {
    navigate(`/edit/${id}`);
  };
  return (
    <div className="studentContainer">
      {studentData.map((ele) => {
        return (
          <div
            key={ele.id}
            className="stuCard"
            onClick={() => handleClick(ele.id)}
          >
            <p> {ele.sname}</p>
            <p> {ele.age} year</p>
            <p> {ele.phNo}</p>
            <p> {ele.gender}</p>
            <footer>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleEdit(ele.id);
                }}
              >
                edit
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete(ele.id);
                }}
              >
                delete
              </button>
            </footer>
          </div>
        );
      })}
    </div>
  );
};

export default Students;
