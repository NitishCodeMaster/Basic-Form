 import React, { useState } from "react";
import { Container, Row, Col, Table } from "react-bootstrap";
import { ToastContainer, toast } from "react-toastify";
import "bootstrap/dist/css/bootstrap.min.css";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [formData, setFormData] = useState({
    UserName: "",
    UserEmail: "",
    UserPhone: "",
    Usermessage: "",
    index: "",
  });

  const [userData, setUserData] = useState([]);

  // input change handler
  const getValue = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    // validation for required fields
    if (!formData.UserName || !formData.UserEmail || !formData.UserPhone) {
      toast.error("Please fill Name, Email & Phone!");
      return;
    }

    const newUser = {
      UserName: formData.UserName.trim(),
      UserEmail: formData.UserEmail.trim(),
      UserPhone: formData.UserPhone.trim(),
      Usermessage: formData.Usermessage.trim(),
    };

    // duplicate check (only for adding new)
    const isDuplicate =
      userData.some(
        (v) =>
          v.UserEmail.toLowerCase() === newUser.UserEmail.toLowerCase() ||
          v.UserPhone === newUser.UserPhone
      ) && formData.index === "";

    if (isDuplicate) {
      toast.warning("Email or phone already exists!");
      return;
    }

    if (formData.index !== "") {
      // update
      const updatedData = [...userData];
      updatedData[formData.index] = newUser;
      setUserData(updatedData);
      toast.success("User updated successfully!");
    } else {
      // add
      setUserData((prev) => [...prev, newUser]);
      toast.success("User added successfully!");
    }

    // reset form
    setFormData({
      UserName: "",
      UserEmail: "",
      UserPhone: "",
      Usermessage: "",
      index: "",
    });
  };

  // delete user (direct delete)
  const handleDelete = (i) => {
    const deletedUser = userData[i].UserName;
    setUserData(userData.filter((_, index) => index !== i));
    toast.info(`${deletedUser} deleted!`);
  };

  // edit user
  const handleEdit = (i) => {
    const userToEdit = userData[i];
    setFormData({ ...userToEdit, index: i });
    toast.info("Editing user...");
  };

  return (
    <Container fluid className="py-5">
      <Container>
        <Row>
          <Col className="text-center pb-3">
            <h1>Enquiry Now</h1>
          </Col>
        </Row>

        <Row className="justify-content-center">
          {/* Form */}
          <Col lg={5} md={8} sm={10}>
            <form onSubmit={handleSubmit}>
              <div className="pb-3">
                <label className="form-label">Name</label>
                <input
                  onChange={getValue}
                  value={formData.UserName}
                  type="text"
                  name="UserName"
                  className="form-control"
                />
              </div>
              <div className="pb-3">
                <label className="form-label">Email</label>
                <input
                  onChange={getValue}
                  value={formData.UserEmail}
                  type="email"
                  name="UserEmail"
                  className="form-control"
                />
              </div>
              <div className="pb-3">
                <label className="form-label">Phone</label>
                <input
                  onChange={getValue}
                  value={formData.UserPhone}
                  type="text"
                  name="UserPhone"
                  className="form-control"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea
                  onChange={getValue}
                  value={formData.Usermessage}
                  name="Usermessage"
                  className="form-control"
                  rows="3"
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary w-100">
                {formData.index !== "" ? "Update" : "Save"}
              </button>
            </form>
          </Col>

          {/* Table */}
          <Col lg={7} className="mt-4 mt-lg-0">
            <Table striped bordered hover>
              <thead>
                <tr>
                  <th>Id</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Message</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {userData.length > 0 ? (
                  userData.map((obj, i) => (
                    <tr key={i}>
                      <td>{i + 1}</td>
                      <td>{obj.UserName}</td>
                      <td>{obj.UserEmail}</td>
                      <td>{obj.UserPhone}</td>
                      <td>{obj.Usermessage}</td>
                      <td>
                        <button
                          className="btn btn-danger btn-sm me-2"
                          onClick={() => handleDelete(i)}
                        >
                          Delete
                        </button>
                        <button
                          className="btn btn-warning btn-sm"
                          onClick={() => handleEdit(i)}
                        >
                          Edit
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="text-center">
                      No Data Found
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          </Col>
        </Row>
      </Container>
      {/* Toast Container */}
      <ToastContainer position="top-right" autoClose={2000} />
    </Container>
  );
}

export default App;
