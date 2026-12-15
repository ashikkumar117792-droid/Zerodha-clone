import React from "react";

function Signup() {
  return (
    <div className="container">
      <div className="row p-5 mt-3 border-bottom text-center">
        <h1 className="fs-3 mb-3">
          Open a free demat and trading account online
        </h1>
        <h2 className="fs-4 fw-normal text-secondary">
          Start investing brokerage free and join a community of 1.8+ crore
          investors and traders
        </h2>
      </div>
      <div className="row" style={{ padding: "0 5rem 0 6rem" }}>
        <div className="col-6 p-5">
          <img src="/media/images/account_open.svg" />
        </div>
        <div className="col-6  mt-5 center">
          <h1 className="fs-4 mb-4 mt-5">Signup now</h1>
          <p className="lh-lg">Or track your existing application</p>
          <form>
            <input placeholder="Enter your mobile number"></input>
          </form>
        </div>
      </div>
      <div className="row p-5 mt-3 border-bottom text-center">
        <h1 className="fs-3 mb-3">
        Already have a demat account?
        </h1>
        <p className="fs-4 fw-normal text-secondary">
        Start investing brokerage free and join a community of 1.8+ crore
        investors and traders
        </p>
      </div>
    </div>
  );
}

export default Signup;
