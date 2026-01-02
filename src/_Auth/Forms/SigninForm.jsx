import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Form, Button } from "react-bootstrap";
import { IoEyeOutline } from "react-icons/io5";
import { IoEyeOffOutline } from "react-icons/io5";
import { useFormik } from "formik";
import { BiLogInCircle } from "react-icons/bi";

import { logo } from "../../assets/images";
import { signInAccount } from "../../lib/apiFunctions";
import { useUserContext } from "../../context/AuthContext";
import Loading from "../../components/shared/Loading";
import Toast from "../../components/shared/Toast";

const SigninForm = () => {
  const { checkAuthenticatedUser, isLoading } = useUserContext();
  const initialValues = {
    email: "",
    password: "",
  };
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isSigninHovered, setIsSigninHovered] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const onSubmit = async (values, { resetForm }) => {
    setShowToast(false);
    setIsSubmitting(true);
    const session = await signInAccount({
      email: values.email,
      password: values.password,
    });

    if (!session) {
      setShowToast(true);
      setIsSubmitting(false);
      return;
    }

    const isLoggedIn = await checkAuthenticatedUser();
    if (isLoggedIn) {
      resetForm();
      setIsSubmitting(false);
      navigate("/");
    } else {
      setShowToast(true);
      setIsSubmitting(false);
    }
  }; 

  const formik = useFormik({
    initialValues,
    onSubmit,
  });

  return (
    <div className="max-md:mt-14 md:mt-20 px-4">
      <div className="flex-center">
        <img
          src={logo}
          alt="visual story share logo"
          className="w-[34px] h-[34px] mb-4 mr-2 bg-cover rounded-full"
        />
        <h1 className="text-center text-[20px] text-white font-serif font-bold mb-4">
          Visual Story Share
        </h1>
      </div>

      <div className="mx-auto w-full max-w-md bg-transparent p-6 rounded-md">
        <h2 className="text-center text-2xl font-serif font-bold text-white mb-1">
          Welcome back
        </h2>
        <p className="text-center text-sm text-gray-400 mb-6">Log in to your account</p>

        <Form onSubmit={formik.handleSubmit} className="space-y-6">
          <Form.Group controlId="email">
            <label className="sr-only">Email address</label>
            <Form.Control
              type="email"
              ref={inputRef}
              className="input-style shadow-sm"
              placeholder="Email address"
              autoComplete="email"
              {...formik.getFieldProps("email")}
            />
          </Form.Group>

          <Form.Group controlId="password" className="relative">
            <label className="sr-only">Password</label>
            <Form.Control
              type={showPassword ? "text" : "password"}
              className="input-style shadow-sm pr-10"
              placeholder="Password"
              autoComplete="current-password"
              {...formik.getFieldProps("password")}
            />

            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-primary-500"
            >
              {showPassword ? (
                <IoEyeOffOutline className="text-[22px]" />
              ) : (
                <IoEyeOutline className="text-[22px]" />
              )}
            </button>
          </Form.Group>

          <div className="flex items-center justify-between">
            <div />
            <Link to="/forgot-password" className="text-sm text-primary-500 hover:text-primary-600">Forgot password?</Link>
          </div>

          <Button
            onMouseOver={() => setIsSigninHovered(true)}
            onMouseLeave={() => setIsSigninHovered(false)}
            variant="seconday"
            className="flex-center mx-auto w-full font-bold rounded-full bg-primary-500 hover:bg-primary-600 text-white border-none"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <Loading text="Signing in" isCreatingUser={true} />
            ) : (
              <>
                <BiLogInCircle className={`text-[22px] ml-3 ${isSigninHovered ? "text-white" : "text-primary-500"}  mt-1 max-sm:hidden`} />
                <div className=" text-[16px] font-bold flex-center flex-1 -ml-16 mx-sm:-ml-5 ">Sign in</div>
              </>
            )}
          </Button>

          <p className="text-center max-sm:text-sm">Don't have an account? <span><Link className="text-primary-500 hover:text-primary-600 font-bold" to="/sign-up">Sign up</Link></span></p>

          <div className="relative">
            {showToast && <Toast message="Sign in Failed, Please try again!" />}
          </div>
        </Form>
      </div>
    </div>
  );
};

export default SigninForm;
