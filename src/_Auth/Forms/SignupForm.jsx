import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Form, Button } from "react-bootstrap";
import { LiaEyeSlashSolid } from "react-icons/lia";
import { LiaEyeSolid } from "react-icons/lia";
import { useFormik } from "formik";
import { logo } from "../../assets/images";
import { SiGnuprivacyguard } from "react-icons/si";

import { SignupValidationSchema } from "../../schemas/SignupValidationSchema";
import Loading from "../../components/shared/Loading";
import {
  useCreateAccount,
  useSignInAccount,
} from "../../lib/react-query/queriesAndMutations";
import { useUserContext } from "../../context/AuthContext";
import Toast from "../../components/shared/Toast";

const SignupForm = () => {
  const { mutateAsync: createUserAccount, isPending: isCreatingUser } =
    useCreateAccount();
  const { mutateAsync: signInAccount, isPending: isSigningIn } =
    useSignInAccount();
  const { checkAuthenticatedUser, isLoading: isUserLoading } = useUserContext();
  const initialValues = {
    name: "",
    username: "",
    email: "",
    password: "",
  };
  const navigate = useNavigate();

  const inputRef = useRef(null);
  const [isChecked, setIsChecked] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isSignupHovered, setIsSignupHovered] = useState(false);
  const [error, setError] = useState(false);

  // Handle State of checkbox
  const handleCheckboxChange = (e) => {
    setIsChecked(e.target.checked);
  };

  // Handle The Submit of The Form.
  const onSubmit = async (values, { resetForm }) => {
    const newUser = await createUserAccount(values);
    if (!newUser) {
      setError(true);
      return;
    }

    const session = await signInAccount({
      email: values.email,
      password: values.password,
    });

    const isLoggedIn = await checkAuthenticatedUser();
    if (isLoggedIn) {
      resetForm();
      navigate("/");
    } else {
      console.log("Sign up failed. Please try again.");
    }
  };

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const formik = useFormik({
    initialValues,
    validationSchema: SignupValidationSchema,
    onSubmit,
  });

  return (
    <div className="pt-4 px-4">
      <div className="flex-center flex-1 pb-3">
        <img
          src={logo}
          alt="visual story share logo"
          className="w-[34px] h-[34px] mr-2 bg-cover rounded-full"
        />
        <h1 className="text-center text-[20px] text-white font-serif font-bold ">
          Visual Story Share
        </h1>
      </div>

      <div className="mx-auto w-full max-w-md">
        <h2 className="text-center text-2xl font-serif font-bold text-white mb-1">Create your account</h2>
        <p className="mb-4 mt-2 text-center font-serif text-gray-400">To use Visual Story Share, create an account to start sharing stories!</p>

        <Form onSubmit={formik.handleSubmit} className="space-y-6">
          <Form.Group controlId="name">
            <label className="sr-only">Full name</label>
            <Form.Control
              type="text"
              ref={inputRef}
              className="input-style shadow-sm"
              placeholder="Full name"
              autoComplete="name"
              aria-label="Full name"
              {...formik.getFieldProps("name")}
              isInvalid={formik.touched.name && formik.errors.name}
            />
            <Form.Control.Feedback type="invalid" className="font-bold text-gray-500">{formik.errors.name}</Form.Control.Feedback>
          </Form.Group>

          <Form.Group controlId="username">
            <label className="sr-only">Username</label>
            <Form.Control
              type="text"
              className="input-style shadow-sm"
              autoComplete="username"
              placeholder="Username"
              aria-label="Username"
              {...formik.getFieldProps("username")}
              isInvalid={formik.touched.username && formik.errors.username}
            />
            <Form.Control.Feedback type="invalid" className="font-bold text-gray-500">{formik.errors.username}</Form.Control.Feedback>
          </Form.Group>

          <Form.Group controlId="email">
            <label className="sr-only">Email address</label>
            <Form.Control
              type="email"
              className="input-style shadow-sm"
              placeholder="Email address"
              autoComplete="email"
              aria-label="Email address"
              {...formik.getFieldProps("email")}
              isInvalid={formik.touched.email && formik.errors.email}
            />
            <Form.Control.Feedback type="invalid" className="font-bold text-gray-500">{formik.errors.email}</Form.Control.Feedback>
          </Form.Group>

          <Form.Group controlId="password" className="relative">
            <label className="sr-only">Password</label>
            <Form.Control
              type={showPassword ? "text" : "password"}
              className="input-style shadow-sm pr-10"
              placeholder="Password"
              aria-label="Password"
              {...formik.getFieldProps("password")}
              isInvalid={formik.touched.password && formik.errors.password}
            />

            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-primary-500"
            >
              {showPassword ? <LiaEyeSlashSolid className="text-[22px]" /> : <LiaEyeSolid className="text-[22px]" />}
            </button>

            <Form.Control.Feedback type="invalid" className="font-bold text-gray-500">{formik.errors.password}</Form.Control.Feedback>
          </Form.Group>

          <Form.Check
            type="checkbox"
            id="checkbox-terms"
            className="text-zinc-500 font-light"
            label=" I agree to the terms and privacy policy"
            checked={isChecked}
            onChange={handleCheckboxChange}
          />

          <Button
            onMouseOver={() => setIsSignupHovered(true)}
            onMouseLeave={() => setIsSignupHovered(false)}
            variant="seconday"
            disabled={!isChecked || isCreatingUser}
            className={`flex mx-auto w-full font-bold rounded-full bg-primary-500 hover:bg-primary-600 text-white border-none`}
            type="submit"
          >
            {isCreatingUser ? (
              <Loading text="Creating" isCreatingUser={isCreatingUser} />
            ) : (
              <>
                <SiGnuprivacyguard className={`text-[18px] ml-3 ${isSignupHovered ? "text-white" : "text-primary-500"} mt-1`} />
                <div className="flex-center flex-1 -ml-6">Sign up</div>
              </>
            )}
          </Button>

          <p className="text-center max-sm:pb-4 pb-1">Have an account? <span><Link className="text-[15px] text-primary-500 hover:text-primary-600 font-bold" to="/sign-in">Sign in</Link></span></p>
        </Form>
      </div>

      <div className="relative mt-4">
        {error && <Toast message="Account is not created, please try again." />}
      </div>
    </div>
  );
};

export default SignupForm;
