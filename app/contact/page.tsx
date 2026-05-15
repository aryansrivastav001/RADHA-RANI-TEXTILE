import React from 'react'

export default function contact() {
  return (
    <>
      <div className="container mt-5">
        <h3 className="fade-in-up">Get In Touch With Us </h3>
      </div>

      <div className="container mt-4 p-lg-5 p-3">
        <div className="container shadow-lg" style={{ padding: "50px" }}>
          <h4 className="fade-in-up">Send Us A Message</h4>
          <div className="my-3">
            <p className="mb-1 fade-in-up">Name</p>
            <input
              type="text"
              className="form-control"
              style={{ borderColor: 'rgb(216,27,42)', borderWidth: '1px', borderStyle: 'solid' }}
            />
          </div>
          <div className="mb-3">
            <p className="mb-1 fade-in-up">Email</p>
            <input
              type="email"
              className="form-control"
              style={{ borderColor: 'rgb(216,27,42)', borderWidth: '1px', borderStyle: 'solid' }}
            />
          </div>
          <div className="mb-3">
            <p className="mb-1 fade-in-up">Message</p>
            <textarea
              className="form-control"
              rows={5}
              style={{ borderColor: 'rgb(216,27,42)', borderWidth: '1px', borderStyle: 'solid' }}
            ></textarea>
          </div>
          <div className="container p-3 text-center">
            <button
              type="submit"
              className="btn btn-danger"
              style={{ backgroundColor: 'rgb(216, 27, 42)', borderColor: 'rgb(220, 53, 69)', width: "100%" }}
            >
              Submit
            </button>
          </div>
        </div>
      </div>

      {/* Contact Info Section */}
      <div className="container mb-5">
        <div className="row text-center g-4">   {/* g-4 gutter spacing added */}

          {/* Box 1: Call Information */}
          <div className="col-md-6 mb-3 mb-md-0">
            <div className="p-4 d-flex flex-column align-items-center" style={{ border: '2px solid rgb(216, 27, 42)', borderRadius: '20px', backgroundColor: 'white' }}>
              <div style={{ width: '60px', height: '60px', borderRadius: '50%', backgroundColor: 'rgb(216, 27, 42)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '10px' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="white" className="bi bi-telephone-fill" viewBox="0 0 16 16">
                  <path fillRule="evenodd" d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.745 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z"/>
                </svg>
              </div>
              <p className="mb-0 fw-bold fade-in-up" style={{ color: '#333' }}>79191915131</p>
            </div>
          </div>

          {/* Box 2: Email Information */}
          <div className="col-md-6">
            <div className="p-4 d-flex flex-column align-items-center" style={{ border: '2px solid rgb(216, 27, 42)', borderRadius: '20px', backgroundColor: 'white' }}>
              <div style={{ width: '60px', height: '60px', borderRadius: '50%', backgroundColor: 'rgb(216, 27, 42)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '10px' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="white" className="bi bi-envelope-fill" viewBox="0 0 16 16">
                  <path d="M.05 3.555A2 2 0 0 1 2 2h12a2 2 0 0 1 1.95 1.555L8 8.414zM0 4.697v7.104l5.803-3.558zM6.761 8.83l-6.57 4.027A2 2 0 0 0 2 14h12a2 2 0 0 0 1.808-1.144l-6.57-4.027L8 9.586zm5.936-1.883L16 11.801V4.697z"/>
                </svg>
              </div>
              <p className="mb-0 fw-bold fade-in-up" style={{ color: '#333' }}>aryansrivastav2121@gmail.com</p>
            </div>
          </div>

        </div>
      </div>
    </>
  )
}
