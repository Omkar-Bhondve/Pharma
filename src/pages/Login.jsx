import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import OtpVerify from "../components/auth/OtpVerify";
import {
  requestOtp,
  verifyOtp,
  resendOtp,
  resetAuth,
  logout,
} from "../redux/slices/authSlice";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    loading,
    otpSent,
    token,
    user,
    error,
    errorType,
    successMessage,
    receivedOtp,
  } = useSelector((state) => state.auth);

  const [phoneNumber, setPhoneNumber] = useState("");
  const [step, setStep] = useState("phone"); // phone | otp

  // 🔥 When login page loads → clear any previous login session
  useEffect(() => {
    dispatch(logout());
    dispatch(resetAuth());
  }, [dispatch]);

  // 🔥 Change UI after OTP sent
  useEffect(() => {
    if (otpSent) {
      setStep("otp");
    }
  }, [otpSent]);

  // 🔥 Redirect after login success
  useEffect(() => {
    if (token) {
      toast.success("Login Successful!", { autoClose: 800 });
      navigate("/", { replace: true });
    }
  }, [token, navigate]);

  // 🔥 Show error message & conditionally reset UI
  useEffect(() => {
    if (error) {
      toast.error(error);

      // Only reset to phone step for critical errors (not resend errors)
      if (errorType === "requestOtp" || errorType === "verifyOtp") {
        dispatch(resetAuth());
        setStep("phone");
      } else if (errorType === "resendOtp") {
        // For resend errors, just clear the error without resetting the step
        dispatch(resetAuth());
      }
    }
  }, [error, errorType, dispatch]);

  // 🔥 Show success + OTP debug info
  useEffect(() => {
    if (successMessage) toast.success(successMessage);

    if (receivedOtp) {
      toast.info(`Your OTP is: ${receivedOtp}`, { autoClose: 8000 });
    }
  }, [successMessage, receivedOtp]);

  // ===========================
  // HANDLE PHONE SUBMIT
  // ===========================
  const handlePhoneSubmit = (e) => {
    e.preventDefault();
    if (phoneNumber.length < 10) {
      toast.warning("Enter a valid mobile number");
      return;
    }
    dispatch(requestOtp(phoneNumber));
  };

  // ===========================
  // HANDLE OTP VERIFY
  // ===========================
  const handleVerifyOtp = (otp) => {
    dispatch(verifyOtp({ phone: phoneNumber, otp }));
  };

  // ===========================
  // HANDLE RESEND OTP
  // ===========================
  const handleResendOtp = () => {
    dispatch(resendOtp(phoneNumber));
  };

  return (
    <div className="body-wrapper">
      <div className="ltn__login-area pb-65 pt-65">
        <div className="container">
          {/* TITLE */}
          <div className="row">
            <div className="col-lg-12 text-center">
              <h1 className="section-title">Welcome Back</h1>
              <p>Login using your mobile number</p>
            </div>
          </div>

          {/* LOGIN BOX */}
          <div className="row justify-content-center">
            <div className="col-lg-6 col-md-8">
              <div
                className="account-login-inner"
                style={{
                  boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                  padding: "40px",
                  borderRadius: "15px",
                  backgroundColor: "#fff",
                }}
              >
                {/* ========================
                    STEP 1 — ENTER PHONE
                ========================== */}
                {step === "phone" && (
                  <form onSubmit={handlePhoneSubmit}>
                    <input
                      type="tel"
                      placeholder="Enter Mobile Number"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      style={{
                        width: "100%",
                        padding: "15px",
                        fontSize: "16px",
                        borderRadius: "8px",
                        border: "1px solid #e5e5e5",
                        marginBottom: "20px",
                      }}
                      required
                    />

                    <button
                      type="submit"
                      disabled={loading}
                      className="theme-btn-1 btn btn-block"
                      style={{
                        padding: "15px",
                        fontSize: "16px",
                        borderRadius: "8px",
                        fontWeight: "600",
                        opacity: loading ? 0.7 : 1,
                      }}
                    >
                      {loading ? "Sending OTP..." : "Continue"}
                    </button>

                    <p
                      className="text-center mt-3 text-muted"
                      style={{ fontSize: "12px" }}
                    >
                      By continuing, you agree to our{" "}
                      <Link to="/terms">Terms</Link> and{" "}
                      <Link to="/privacy">Privacy Policy</Link>.
                    </p>
                  </form>
                )}

                {/* ========================
                    STEP 2 — ENTER OTP
                ========================== */}
                {step === "otp" && (
                  <OtpVerify
                    phoneNumber={phoneNumber}
                    onVerify={handleVerifyOtp}
                    onResend={handleResendOtp}
                    onChangeNumber={() => setStep("phone")}
                    loading={loading}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
