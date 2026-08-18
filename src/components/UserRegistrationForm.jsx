import React, { useState } from "react";

const UserRegistrationForm = () => {
  const [userObj, setUserObj] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    state: "",
    city: "",
    apartment: "",
    zipcode: "",
  });

  const handleInput = (e) => {
    setUserObj((value) => ({ ...value, [e.target.name]: e.target.value }));
  };

  const handleForm = (e) => {
    e.preventDefault();
    console.log("Form submitted: ", userObj);
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-lg border-0">
            <div className="card-header bg-primary text-white text-center py-3">
              <h3 className="mb-0">Create Account</h3>
              <small>Enter your details below</small>
            </div>

            <div className="card-body p-4">
              <form method="post" onSubmit={handleForm}>
                {/* Name */}
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">
                    Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    id="name"
                    className="form-control"
                    placeholder="Enter your name"
                    value={userObj.name}
                    onChange={handleInput}
                  />
                </div>

                {/* Email */}
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">
                    Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    id="email"
                    className="form-control"
                    placeholder="Enter your email"
                    value={userObj.email}
                    onChange={handleInput}
                  />
                </div>

                {/* Password */}
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="password" className="form-label">
                      Password
                    </label>

                    <input
                      type="password"
                      name="password"
                      id="password"
                      className="form-control"
                      placeholder="Enter password"
                      value={userObj.password}
                      onChange={handleInput}
                    />
                  </div>

                  {/* Confirm Password */}
                  <div className="col-md-6 mb-3">
                    <label htmlFor="confirmPassword" className="form-label">
                      Confirm Password
                    </label>

                    <input
                      type="password"
                      name="confirmPassword"
                      id="confirmPassword"
                      className="form-control"
                      placeholder="Confirm password"
                      value={userObj.confirmPassword}
                      onChange={handleInput}
                    />
                  </div>
                </div>

                {/* State and City */}
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="state" className="form-label">
                      State
                    </label>

                    <input
                      type="text"
                      name="state"
                      id="state"
                      className="form-control"
                      placeholder="Enter state"
                      value={userObj.state}
                      onChange={handleInput}
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label htmlFor="city" className="form-label">
                      City
                    </label>

                    <input
                      type="text"
                      name="city"
                      id="city"
                      className="form-control"
                      placeholder="Enter city"
                      value={userObj.city}
                      onChange={handleInput}
                    />
                  </div>
                </div>

                {/* Apartment */}
                <div className="mb-3">
                  <label htmlFor="apartment" className="form-label">
                    Apartment / Address
                  </label>

                  <input
                    type="text"
                    name="apartment"
                    id="apartment"
                    className="form-control"
                    placeholder="Enter apartment or address"
                    value={userObj.apartment}
                    onChange={handleInput}
                  />
                </div>

                {/* Zipcode */}
                <div className="mb-4">
                  <label htmlFor="zipcode" className="form-label">
                    Zipcode
                  </label>

                  <input
                    type="text"
                    name="zipcode"
                    id="zipcode"
                    className="form-control"
                    placeholder="Enter zipcode"
                    value={userObj.zipcode}
                    onChange={handleInput}
                  />
                </div>

                {/* Buttons */}
                <div className="d-grid">
                  <button type="submit" className="btn btn-primary btn-lg">
                    Register
                  </button>
                </div>
              </form>
            </div>

            <div className="card-footer text-center text-muted">
              Already have an account? <a href="#">Login</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserRegistrationForm;
