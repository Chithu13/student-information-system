import React, { useState } from "react";

function ViewStudent() {

  const [ackNo, setAck] = useState("");
  const [phone, setPhone] = useState("");
  const [data, setData] = useState(null);

  // 🔍 SEARCH FUNCTION
  const search = async () => {
    try {
      const res = await fetch("http://localhost:5000/getStudent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ ackNo, phone })
      });

      if (!res.ok) {
        throw new Error("Not Found");
      }

      const result = await res.json();
      setData(result);

    } catch (err) {
      alert("Student Not Found or Server Error");
      setData(null);
    }
  };

  return (
    <div
  className="container-fluid min-vh-100 d-flex justify-content-center align-items-center"
  style={{ background: "#8ec08a" }}
>

      <div
  className="card p-4 shadow"
  style={{
    width: "550px",
    background: "#6e866c",
    color: "#fff",
    borderRadius: "12px"
  }}
>

        <h4 className="text-center mb-3">View Student</h4>

        {/* 🔍 SEARCH SECTION */}
        <div className="d-flex flex-column align-items-center">

          {/* ACK */}
          <div className="mb-2 text-center">
            <label className="form-label small fw-bold">
              Acknowledgement No
            </label>
            <input
              className="form-control form-control-sm text-center rounded-3"
              style={{ width: "220px" }}
              placeholder="Enter Ack No"
              value={ackNo}
              onChange={(e) => setAck(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && search()}
            />
          </div>

          {/* PHONE */}
          <div className="mb-2 text-center">
            <label className="form-label small fw-bold">
              Mobile Number
            </label>
            <input
              className="form-control form-control-sm text-center rounded-3"
              style={{ width: "220px" }}
              placeholder="Enter Phone"
              value={phone}
              onChange={(e) =>
                setPhone(e.target.value.replace(/\D/g, ""))
              }
              onKeyDown={(e) => e.key === "Enter" && search()}
            />
          </div>

          {/* BUTTON */}
          <button
            className="btn btn-success btn-sm mt-2 px-4 rounded-pill"
            onClick={search}
          >
            Search
          </button>

        </div>

        {/* 📄 RESULT DISPLAY */}
        {data && (
          <div className="mt-4">

            {/* NAME */}
            <h5 className="text-center">{data.name}</h5>

            {/* BASIC DETAILS */}
            <div className="card p-2 mb-2">
              <p className="small mb-1"><b>Ack No:</b> {data.ackNo}</p>
              <p className="small mb-1"><b>Mobile:</b> {data.phone}</p>
              <p className="small mb-1"><b>Email:</b> {data.email}</p>
              <p className="small mb-0"><b>Address:</b> {data.address}</p>
            </div>

            {/* LOCATION */}
            <div className="card p-2 mb-2">
              <p className="small mb-1"><b>District:</b> {data.district}</p>
              <p className="small mb-1"><b>Taluk:</b> {data.taluk}</p>
              <p className="small mb-0"><b>Village:</b> {data.village}</p>
            </div>

            {/* SUBJECT TABLE */}
            <table className="table table-bordered table-sm text-center">
              <thead className="table-dark">
                <tr>
                  <th>Subject</th>
                  <th>Marks</th>
                  <th>Remark</th>
                </tr>
              </thead>

              <tbody>
                {data.subjects.map((s, i) => (
                  <tr key={i}>
                    <td>{s.subject}</td>
                    <td>{s.marks}</td>
                    <td>{s.remark}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* TOTAL & AVG */}
            <div className="alert alert-primary text-center py-2 rounded-3">
              <b>Total:</b> {data.totalMarks} |
              <b> Avg:</b> {data.averageMarks}
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

export default ViewStudent;