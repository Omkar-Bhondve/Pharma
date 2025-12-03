import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import OtpVerify from "../components/auth/OtpVerify";
import {
  requestOtp,
  verifyOtp,
  clearError,
  resetAuth,
  logout,
} from "../redux/slices/authSlice";

export default function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, error, otpSent, user, token, successMessage, receivedOtp } =
    useSelector((state) => state.auth);

  const [step, setStep] = useState("phone"); // 'phone' or 'otp'
  const [phoneNumber, setPhoneNumber] = useState("");

  useEffect(() => {
    const event = new Event("page-loaded");
    window.dispatchEvent(event);

    // Clear any previous auth state and token when mounting login page
    dispatch(logout());
  }, [dispatch]);

  // Handle step change based on otpSent state
  useEffect(() => {
    if (otpSent) {
      setStep("otp");
    }
  }, [otpSent]);

  // Handle navigation on successful login
  useEffect(() => {
    if (token) {
      navigate("/");
    }
  }, [token, navigate]);

  // Handle errors
  useEffect(() => {
    if (error) {
      toast.error(error);
      setStep("phone");
      // setPhoneNumber(""); // Clear phone number to force re-entry (Commented out to allow user to see/edit number)
      dispatch(resetAuth());
    }
  }, [error, dispatch]);

  // Handle success messages and OTP display
  useEffect(() => {
    if (successMessage) {
      toast.success(successMessage);
    }
    if (receivedOtp) {
      toast.info(`Your OTP is: ${receivedOtp}`, {
        autoClose: 10000, // Keep it visible longer
      });
      console.log("Received OTP:", receivedOtp);
    }
  }, [successMessage, receivedOtp]);

  const handlePhoneSubmit = (e) => {
    e.preventDefault();
    if (phoneNumber.length >= 10) {
      dispatch(requestOtp(phoneNumber));
    } else {
      toast.warning("Please enter a valid phone number");
    }
  };

  const handleVerifyOtp = (otp) => {
    dispatch(verifyOtp({ phone: phoneNumber, otp }));
  };

  const handleResendOtp = () => {
    dispatch(requestOtp(phoneNumber));
  };

  return (
    <>
      <div className="body-wrapper">
        {/* LOGIN AREA START */}
        <div className="ltn__login-area pb-65 pt-65">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="section-title-area text-center">
                  <h1 className="section-title">Welcome Back</h1>
                  <p>Login with your mobile number to continue</p>
                </div>
              </div>
            </div>
            <div className="row justify-content-center">
              <div className="col-lg-6 col-md-8">
                <div
                  className="account-login-inner"
                  style={{
                    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                    padding: "40px",
                    borderRadius: "15px",
                    backgroundColor: "#fff",
                  }}
                >
                  {step === "phone" ? (
                    <form
                      onSubmit={handlePhoneSubmit}
                      className="ltn__form-box contact-form-box"
                    >
                      <div className="input-item input-item-phone ltn__custom-icon">
                        <input
                          type="tel"
                          name="phone"
                          placeholder="Enter Mobile Number"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          style={{
                            borderRadius: "8px",
                            border: "1px solid #e5e5e5",
                            padding: "15px 20px",
                            fontSize: "16px",
                            width: "100%",
                            marginBottom: "20px",
                          }}
                          required
                        />
                      </div>
                      <div className="btn-wrapper mt-0">
                        <button
                          className="theme-btn-1 btn btn-block"
                          type="submit"
                          disabled={loading}
                          style={{
                            borderRadius: "8px",
                            padding: "15px",
                            fontSize: "16px",
                            fontWeight: "600",
                            opacity: loading ? 0.7 : 1,
                          }}
                        >
                          {loading ? "SENDING..." : "CONTINUE"}
                        </button>
                      </div>
                      <div className="text-center mt-3">
                        <p className="text-muted" style={{ fontSize: "12px" }}>
                          By continuing, you agree to our{" "}
                          <Link to="/terms">Terms of Service</Link> and{" "}
                          <Link to="/privacy">Privacy Policy</Link>.
                        </p>
                      </div>
                    </form>
                  ) : (
                    <OtpVerify
                      phoneNumber={phoneNumber}
                      onVerify={handleVerifyOtp}
                      onResend={handleResendOtp}
                      onChangeNumber={() => setStep("phone")}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* LOGIN AREA END */}
      </div>
    </>
  );
}
