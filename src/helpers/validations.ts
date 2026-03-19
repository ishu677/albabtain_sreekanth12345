import * as Yup from "yup";
import { useTranslation } from "react-i18next";
//const { t } = useTranslation();

const SignInEmailValidationSchema = Yup.object().shape({
  mobile_phone: Yup.string()
    .required("Please enter email address")
    .matches(
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
      "Please enter a valid email"
    ),
  password: Yup.string().required("Please enter password"),
});
const SignInPhoneValidationSchema = Yup.object().shape({
  mobile_phone: Yup.string().required("Please enter email or mobile no"),
  password: Yup.string().required("Please enter password"),
});
const ForgotValidationSchema = Yup.object().shape({
  mobile_phone: Yup.string().required("Please enter email or mobile no"),
  // .matches(
  //   /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
  //   "Please enter a valid email"
  // ),
});

const RegisterValidationSchema = Yup.object().shape({
  full_name: Yup.string().required("Please enter first name"),
  family_name: Yup.string().required("Please enter second name"),
  email: Yup.string().required("Please enter email id").matches(
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
      "Please enter a valid email"
    ),

    modelValue:Yup.string().required("Please enter a model name").matches(
      /^[a-zA-Z0-9]{10,15}$/,
      "Please enter a model name"
    ),
    plateValue:Yup.string().required("Please enter plate number"),
    ageValue:Yup.string().required("Please enter the date of birth"),
    vehicleBrandValue:Yup.string().required("Please enter vehicle brand"),
    selectGender:Yup.string().required("Please select gender"),
    stateName:Yup.string().required("Please select state name"),
    cityName:Yup.string().required("Please select city name"),

    mobile_phone: Yup.string().required("Please enter mobile number"),
    password: Yup.string().required("Please enter password").matches(
      /^(?=.{8,}$)(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[\W_]).*$/i,
      "Password atleast 8 characters containing one uppercase, number and special character"
    ),
  // region_code: Yup.string().required("Please select region code"),
});

const ForgotPassValidationSchema = Yup.object().shape({
  email: Yup.string()
    .required("Please enter email address")
    .matches(
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
      "Please enter a valid email"
    ),
});

const ForgotPassPhoneValidationSchema = Yup.object().shape({
  mobile_phone: Yup.string().required("Please enter mobile number"),
});

const SupportValidationSchema = Yup.object().shape({
  purpose: Yup.string().required("Please enter purpose"),
  description: Yup.string().required("Please enter description"),
});

const MyAccountValidationSchema = Yup.object().shape({
  full_name: Yup.string().required("Please enter full name"),
  email: Yup.string()
    .required("Please enter email address")
    .matches(
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
      "Please enter a valid email"
    ),
  mobile_phone: Yup.string().required("Please enter mobile number"),
});

const ContactUsValidationSchema = Yup.object().shape({
  full_name: Yup.string().required("Please enter full name"),
  mobile_phone: Yup.string().required("Please enter mobile number"),
  email: Yup.string()
    .required("Please enter email address")
    .matches(
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
      "Please enter a valid email"
    ),
  // message: Yup.string().required("Please enter message"),
  // contact_perferance: Yup.string().required("Please select contact preference"),
  // sevice_perferances: Yup.string().required("Please select service preference"),
});

const ChangePasswordValidationSchema = Yup.object().shape({
  password: Yup.string()
    .required("Required")
    .matches(
      /^(?=.{8,}$)(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[\W_]).*$/i,
      "Password atleast 8 characters containing one uppercase, number and special character"
    ),
  confirmPassword: Yup.string()
    .required("Required")
    .matches(
      /^(?=.{8,}$)(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[\W_]).*$/i,
      "Password atleast 8 characters containing one uppercase, number and special character"
    )
    .oneOf([Yup.ref("password"), null], "The passwords must be the same"),
});

const AddAddressValidationSchema = Yup.object().shape({
  title: Yup.string().required("Please enter title"),
});

const AddNewMapValidationSchema = Yup.object().shape({
  firstname: Yup.string().required("Please enter first name"),
  lastname: Yup.string().required("Please enter last name"),
  email: Yup.string()
    .required("Please enter email address")
    .matches(
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
      "Please enter a valid email"
    ),
  region_code: Yup.string().required("Please select country"),
  mobile_phone: Yup.string().required("Please enter mobile number"),
  role: Yup.string().required("Please enter role"),
  level: Yup.string().required("Please select priority"),
  releaseFormSigned: Yup.boolean()
    .nullable()
    .required("Please select release form"),
});

const CreateMarkerValidationSchema = Yup.object().shape({
  markername: Yup.string().required("Please enter name"),
  level: Yup.string().required("Please select priority"),
});

const CreateToDoValidationSchema = Yup.object().shape({
  title: Yup.string().required("Please enter title"),
  duedate: Yup.string().required("Please select due date"),
});

export {
  SignInPhoneValidationSchema,
  SignInEmailValidationSchema,
  RegisterValidationSchema,
  ForgotValidationSchema,
  ChangePasswordValidationSchema,
  ForgotPassValidationSchema,
  ForgotPassPhoneValidationSchema,
  SupportValidationSchema,
  MyAccountValidationSchema,
  AddAddressValidationSchema,
  AddNewMapValidationSchema,
  CreateMarkerValidationSchema,
  CreateToDoValidationSchema,
  ContactUsValidationSchema,
};
