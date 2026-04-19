import React, { useState, useEffect } from "react";
import data from "./tamilnaduData";
import { useNavigate } from "react-router-dom";

function AddStudent() {

  const navigate = useNavigate();

  // FORM
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    district: "",
    taluk: "",
    village: ""
  });

  // SUBJECTS
  const [subjects, setSubjects] = useState([
    { subject: "", marks: "", remark: "" }
  ]);

  // TOTAL & AVG
  const [total, setTotal] = useState(0);
  const [avg, setAvg] = useState(0);

  // CAPTCHA
  const [captcha, setCaptcha] = useState("");
  const [userCaptcha, setUserCaptcha] = useState("");

  // ACK POPUP
  const [ack, setAck] = useState("");
  const [showModal, setShowModal] = useState(false);

  // DROPDOWN
  const [taluks, setTaluks] = useState([]);
  const [villages, setVillages] = useState([]);

  // CAPTCHA GENERATE
  const generateCaptcha = () => {
    const chars = "ABCDEFGH123456789";
    let cap = "";
    for (let i = 0; i < 5; i++) {
      cap += chars[Math.floor(Math.random() * chars.length)];
    }
    setCaptcha(cap);
  };

  useEffect(() => {
    generateCaptcha();
    setTaluks([...new Set(data.map(d => d.taluk))]);
  }, []);

  // INPUT CHANGE
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // TALUK CHANGE
  const handleTaluk = (taluk) => {
    const selected = data.find(d => d.taluk === taluk);

    setForm({
      ...form,
      taluk,
      district: selected?.district || "",
      village: ""
    });

    setVillages(selected?.villages || []);
  };

  // SUBJECT CHANGE
  const handleSubjectChange = (i, field, value) => {
    const newSub = [...subjects];
    newSub[i][field] = value;

    if (field === "marks") {
      const m = Number(value);

      if (m <= 35) newSub[i].remark = "Fail";
      else if (m <= 50) newSub[i].remark = "Pass";
      else if (m <= 70) newSub[i].remark = "Good";
      else if (m <= 90) newSub[i].remark = "Very Good";
      else newSub[i].remark = "Excellent";
    }

    setSubjects(newSub);
  };

  // ADD ROW
  const addRow = () => {
    setSubjects([...subjects, { subject: "", marks: "", remark: "" }]);
  };

  // DELETE ROW
  const deleteRow = (index) => {
    const updated = subjects.filter((_, i) => i !== index);
    setSubjects(updated);
  };

  // CALCULATE TOTAL & AVG
  useEffect(() => {
    let t = 0;
    subjects.forEach(s => t += Number(s.marks || 0));
    setTotal(t);
    setAvg(subjects.length ? (t / subjects.length).toFixed(2) : 0);
  }, [subjects]);

  // SUBMIT
  const submit = async () => {

    if (!form.name || form.name.length > 300)
      return alert("Invalid Name");

    if (!/^[0-9]{10}$/.test(form.phone))
      return alert("Mobile must be 10 digits");

    if (!form.email.includes("@"))
      return alert("Email must include @");

    if (!form.address || form.address.length > 300)
      return alert("Address max 300 chars");

    if (userCaptcha !== captcha)
      return alert("Invalid Captcha");

    const res = await fetch("http://localhost:5000/addStudent", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ ...form, subjects })
    });

    const result = await res.json();

    // SHOW ACK
    setAck(result.ackNo);
    setShowModal(true);

    // RESET
    setForm({
      name: "",
      phone: "",
      email: "",
      address: "",
      district: "",
      taluk: "",
      village: ""
    });

    setSubjects([{ subject: "", marks: "", remark: "" }]);
    setUserCaptcha("");
    generateCaptcha();
  };

 return (
  <div className="container d-flex justify-content-center align-items-center vh-100" >

    <div className="card p-3 shadow rounded-4" style={{ width: "650px" }}>

      <h5 className="text-center mb-2">Student Registration</h5>

      {/* BASIC INFO */}
      <div className="row g-2">

        <div className="col-6">
          <label className="form-label small">Name</label>
          <input className="form-control form-control-sm rounded-3"
            name="name"
            value={form.name}
            onChange={handleChange}
          />
        </div>

        <div className="col-6">
          <label className="form-label small">Mobile</label>
          <input className="form-control form-control-sm rounded-3"
            name="phone"
            value={form.phone}
            onChange={handleChange}
          />
        </div>

        <div className="col-6">
          <label className="form-label small">Email</label>
          <input className="form-control form-control-sm rounded-3"
            name="email"
            value={form.email}
            onChange={handleChange}
          />
        </div>

        <div className="col-6">
          <label className="form-label small">Taluk</label>
          <select className="form-select form-select-sm rounded-3"
            value={form.taluk}
            onChange={(e) => handleTaluk(e.target.value)}
          >
            <option>Select</option>
            {taluks.map((t, i) => <option key={i}>{t}</option>)}
          </select>
        </div>

        <div className="col-6">
          <label className="form-label small">District</label>
          <input className="form-control form-control-sm rounded-3"
            value={form.district} readOnly />
        </div>

        <div className="col-6">
          <label className="form-label small">Village</label>
          <select className="form-select form-select-sm rounded-3"
            value={form.village}
            onChange={(e) =>
              setForm({ ...form, village: e.target.value })
            }
          >
            <option>Select</option>
            {villages.map((v, i) => <option key={i}>{v}</option>)}
          </select>
        </div>

        <div className="col-12">
          <label className="form-label small">Address</label>
          <textarea className="form-control form-control-sm rounded-3"
            rows="2"
            name="address"
            value={form.address}
            onChange={handleChange}
          />
        </div>

      </div>

      {/* SUBJECTS */}
      <div className="mt-2">

        <div className="row text-center fw-bold small">
          <div className="col">Subject</div>
          <div className="col">Marks</div>
          <div className="col">Remark</div>
          <div className="col"> </div>
        </div>

        {subjects.map((s, i) => (
          <div className="row g-1 mb-1" key={i}>

            <div className="col">
              <input className="form-control form-control-sm rounded-3"
                value={s.subject}
                onChange={(e) =>
                  handleSubjectChange(i, "subject", e.target.value)}
              />
            </div>

            <div className="col">
              <input className="form-control form-control-sm rounded-3"
                value={s.marks}
                onChange={(e) =>
                  handleSubjectChange(i, "marks", e.target.value)}
              />
            </div>

            <div className="col">
              <input className="form-control form-control-sm rounded-3"
                value={s.remark}
                readOnly
              />
            </div>

            <div className="col text-center">
              <button className="btn btn-danger btn-sm rounded-circle"
                style={{ width: "28px", height: "28px", padding: "0" }}
                onClick={() => deleteRow(i)}>
                ✖
              </button>
            </div>

          </div>
        ))}

       <button
  className="btn btn-secondary btn-sm rounded-pill mt-1 px-3"
  onClick={addRow}
>
  ➕ Add Subject
</button>

      </div>

      {/* TOTAL */}
      <div className="text-center small mt-1">
        <b>Total Marks:</b> {total} | <b>Avg Marks:</b> {avg}
      </div>

      {/* CAPTCHA */}
      <div className="mt-2 text-center">

       <div className="mx-auto text-center"
     style={{
       background: "#eef",
       width: "100px",
       padding: "6px",
       borderRadius: "8px",
       textAlign:"center",
       fontWeight: "bold"
     }}>
  {captcha}
</div>

        <input
  className="form-control form-control-sm mt-2 mx-auto text-center"
  style={{ width: "140px" }}
  placeholder="Enter Captcha"
  value={userCaptcha}
  onChange={(e) => setUserCaptcha(e.target.value)}
/>

      </div>

      {/* BUTTONS */}
      <div className="text-center mt-3">
        <button className="btn btn-primary btn-sm rounded-pill me-2"
          onClick={submit}>
          Submit
        </button>

        <button className="btn btn-success btn-sm rounded-pill"
          onClick={() => navigate("/view")}>
          View
        </button>
      </div>

    </div>

    {/* MODAL */}
    {showModal && (
      <div className="modal d-block" style={{ background: "#0005" }}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content p-3 text-center">
            <h6>Success</h6>
            <p>Ack No</p>
            <b>{ack}</b>
            <button className="btn btn-success btn-sm mt-2"
              onClick={() => setShowModal(false)}>
              OK
            </button>
          </div>
        </div>
      </div>
    )}

  </div>
);
}

export default AddStudent;