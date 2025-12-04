import React, { useState, useRef, useEffect } from "react";
import "./OtpVerify.css";

const OtpVerify = ({
  onVerify,
  onResend,
  phoneNumber,
  onChangeNumber,
  loading,
}) => {
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const inputRefs = useRef([]);

  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  const handleChange = (element, index) => {
    if (isNaN(element.value)) return false;

    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);

    // Focus next input
    if (element.value !== "" && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      if (otp[index] === "" && index > 0) {
        inputRefs.current[index - 1].focus();
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onVerify(otp.join(""));
  };

  return (
    <div className="otp-container">
      <div className="text-center mb-4">
        <h3>Verify Phone Number</h3>
        <p className="text-muted">Enter the code sent to {phoneNumber}</p>
      </div>

      <form onSubmit={handleSubmit} className="w-100">
        <div className="otp-inputs mb-4">
          {otp.map((data, index) => (
            <input
              className="otp-input"
              type="tel"
              name="otp"
              maxLength="1"
              key={index}
              value={data}
              onChange={(e) => handleChange(e.target, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              ref={(el) => (inputRefs.current[index] = el)}
              onFocus={(e) => e.target.select()}
            />
          ))}
        </div>

        <button type="submit" className="verify-btn mb-3" disabled={loading}>
          {loading ? "VERIFYING..." : "VERIFY & PROCEED"}
        </button>
      </form>

      <div className="resend-text">
        Didn't receive code?{" "}
        <span
          className={`resend-link ${loading ? "disabled" : ""}`}
          onClick={loading ? null : onResend}
          style={{
            opacity: loading ? 0.5 : 1,
            cursor: loading ? "not-allowed" : "pointer",
          }}
        >
          {loading ? "Sending..." : "Resend"}
        </span>
      </div>

      <button className="change-number-btn" onClick={onChangeNumber}>
        Change Phone Number
      </button>
    </div>
  );
};

export default OtpVerify;
